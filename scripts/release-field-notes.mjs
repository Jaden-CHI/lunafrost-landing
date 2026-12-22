import fs from 'node:fs';
import path from 'node:path';
import { createDecipheriv, createHash } from 'node:crypto';
import matter from 'gray-matter';
import { kstToday } from './blog-dates.mjs';
import { parsePost, assertNewPost, existingPosts } from './blog-content.mjs';

const progress = '.github/field-notes-progress.json';
const posts = 'content/blog';
const total = 10;
const hash = data => createHash('sha256').update(data).digest('hex');

function queue() {
  const bytes = fs.readFileSync('.github/field-notes.bin');
  const key = Buffer.from(process.env.FIELD_NOTES_KEY || '', 'hex');
  const decipher = createDecipheriv('aes-256-gcm', key, bytes.subarray(0,12));
  decipher.setAuthTag(bytes.subarray(-16));
  const items = JSON.parse(Buffer.concat([decipher.update(bytes.subarray(12,-16)), decipher.final()]));
  if (items.length !== total) throw Error('Unexpected queue length');
  return items;
}

function publish({ id, data, target, before, body, assets }, day) {
  if (!/^[a-z0-9-]+$/.test(id) || (target && path.basename(target) !== target)) throw Error('Invalid path');
  const file = path.join(posts, target || day+'-'+id+'.md');
  if (target) {
    if (hash(fs.readFileSync(file)) !== before) throw Error('Article edited since approval: '+file);
    data.updated = day;
  } else {
    assertNewPost(data, existingPosts(posts));
    data.date = day;
  }
  data.fieldNoteDate = day;
  const source = matter.stringify(body+'\n', data);
  parsePost(source);
  const folder = path.join('public/images/posts',id);
  fs.mkdirSync(folder, { recursive:true });
  for (const [name, encoded] of Object.entries(assets)) {
    if (!/^[a-z0-9-]+\.png$/.test(name)) throw Error('Unexpected asset name');
    fs.writeFileSync(path.join(folder,name), Buffer.from(encoded,'base64'), { flag:'wx' });
  }
  fs.writeFileSync(file,source,{flag:target?'w':'wx'});
}

export function release(now = new Date()) {
  const day = kstToday(now);
  const state = fs.existsSync(progress) ? JSON.parse(fs.readFileSync(progress)) : {count:0,last:''};
  if (!Number.isInteger(state.count) || state.count<0 || state.count>total) throw Error('Invalid progress');
  if (![1,3,5].includes(now.getUTCDay()) || now.getUTCHours()>=15 || day<=state.last) return 'skip';
  if (state.count===total) return 'draft';
  const item = queue()[state.count];
  if (day<item.due) return 'skip';
  publish(item,day);
  fs.writeFileSync(progress,JSON.stringify({count:state.count+1,last:day})+'\n');
  return 'release';
}

if (process.env.FIELD_NOTES_ACTION === 'true') {
  // Manual topic/backfill runs are never permission to publish.
  const mode = process.env.GITHUB_EVENT_NAME === 'schedule' ? release() : 'draft';
  fs.appendFileSync(process.env.GITHUB_OUTPUT,'mode='+mode+'\n');
}
