import fs from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';
import { parseDocument, DomUtils } from 'htmlparser2';
import { parsePost } from './blog-content.mjs';

const origin = 'https://moonyth.app';
const { data } = parsePost(fs.readFileSync(process.argv[2], 'utf8'));
const route = '/blog/' + data.slug;
const summary = process.env.GITHUB_STEP_SUMMARY;
const log = message => {
  console.log(message);
  if (summary) fs.appendFileSync(summary, message + '\n\n');
};

function article(html) {
  const [node] = DomUtils.getElementsByTagName('article', parseDocument(html));
  if (!node) throw Error('Missing article');
  const [heading] = DomUtils.getElementsByTagName('h1', node);
  const body = DomUtils.getElementsByTagName('div', node)
    .find(el => el.attribs.class?.split(' ').includes('prose'));
  if (!heading || DomUtils.textContent(heading).trim() !== data.title || !body)
    throw Error('Missing or outdated title or body');
  const text = DomUtils.textContent(body).replace(/\s+/g, ' ').trim();
  const images = DomUtils.getElementsByTagName('img', node).map(el => {
    const url = new URL(el.attribs.src, origin);
    return url.pathname === '/_next/image' ? url.searchParams.get('url') : el.attribs.src;
  });
  if (!text || !images.includes(data.cover)) throw Error('Missing text or cover');
  return { text, images };
}

async function get(path) {
  const url = new URL(path, origin);
  if (url.origin !== origin) throw Error('Unexpected asset origin');
  const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'error' });
  if (!response.ok) throw Error(path + ': HTTP ' + response.status);
  return response;
}

// Compare against this build, not just the URL: an older revision can return HTTP 200.
const expected = article(fs.readFileSync('.next/server/app' + route + '.html', 'utf8'));
async function verify() {
  const live = article(await (await get(route)).text());
  if (live.text !== expected.text || JSON.stringify(live.images) !== JSON.stringify(expected.images))
    throw Error('Published body or images differ from the build');
  const list = parseDocument(await (await get('/blog')).text());
  const found = DomUtils.getElementsByTagName('a', list).some(el =>
    el.attribs.href === route && DomUtils.textContent(el).includes(data.title));
  if (!found) throw Error('Missing or stale blog listing');
  await Promise.all(live.images.map(async src => {
    const res = await get(src);
    if (!res.headers.get('content-type')?.startsWith('image/') || !(await res.arrayBuffer()).byteLength)
      throw Error('Missing image: ' + src);
  }));
}

const start = Date.now();
const minutes = process.env.GITHUB_ACTIONS === 'true' ? [0, 1, 5, 10, 15, 20, 25, 30] : [0];
log('[' + data.title + '](' + origin + route + ')');
for (const minute of minutes) {
  await wait(Math.max(0, start + minute * 60000 - Date.now()));
  try {
    await verify();
    log('Verified title, body, listing and ' + expected.images.length + ' images at ' + new Date().toISOString());
    break;
  } catch (error) {
    log('+' + minute + ' min: ' + error.message);
    if (minute === minutes.at(-1)) throw error;
  }
}
