import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const root = new URL('../../../articles/', import.meta.url);

test('each reading shelf entry has a kit edition and credits its publisher', async () => {
  const entries = JSON.parse(await readFile(new URL('catalog.json', root), 'utf8'));
  const index = await readFile(new URL('publications.md', root), 'utf8');
  assert.ok(entries.length > 0);
  assert.equal(new Set(entries.map(({ file }) => file)).size, entries.length);
  assert.equal(new Set(entries.map(({ url }) => url)).size, entries.length);
  for (const { file, url, title } of entries) {
    const article = await readFile(new URL(file, root), 'utf8');
    assert.ok(article.includes(url), file + ' is missing its publisher link');
    assert.ok(index.includes('[' + title + '](' + file + ')'), file + ' is missing from the index');
  }
});
