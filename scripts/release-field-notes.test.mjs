import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { release } from './release-field-notes.mjs';

test('No early publication or second release; return to review mode after the series', () => {
  const cwd = process.cwd();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'series-'));
  try {
    process.chdir(tmp);
    fs.mkdirSync('.github');
    for (const time of ['2026-12-22T23:59Z','2026-12-24T00:00Z','2026-12-26T00:00Z','2026-12-27T00:00Z','2026-12-23T15:01Z']) {
      assert.equal(release(new Date(time)), 'skip');
    }
    fs.writeFileSync('.github/field-notes-progress.json', JSON.stringify({count:10,last:'2027-01-13'}));
    assert.equal(release(new Date('2027-01-13T03:00Z')), 'skip');
    assert.equal(release(new Date('2027-01-15T00:00Z')), 'draft');
  } finally {
    process.chdir(cwd);
    fs.rmSync(tmp,{recursive:true});
  }
});
