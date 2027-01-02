import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { investigationLinkTarget } from '../src/lib/investigation-link-target.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const archive = 'public/OSINT/misogyny-player-abuse/';
const register = JSON.parse(read(archive + '2027-01-02-player-accounts.json'));
const rows = register.discussions;
const readme = read('README.md').split('## REAL PLAYER ABUSE — FIRST-HAND ACCOUNTS\n')[1].split('\n## ')[0];
const article = read('src/pages/seraphine-player-abuse.md');
const timelines = [
  readme.split('### Player accounts — newest first')[1],
  article.split('## 1. Player accounts — newest first')[1].split('\n## ')[0],
];

test('Player timeline keeps each source once, in reverse date order, in both documents', () => {
  const ids = new Set(rows.map(row => row.id));
  assert.equal(ids.size, rows.length);
  const dates = rows.map(row => row.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
  for (const section of timelines) {
    const urls = [...section.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map(match => match[1]);
    assert.deepEqual(urls, rows.map(row => row.url));
  }
});

test('The register separates player discussions from posts by teammates describing bans', () => {
  const old = new Set(register.historical_registers.flatMap(file =>
    JSON.parse(read(archive + file)).discussions.map(row => row.thread_id)));
  const players = rows.filter(row => row.category === 'player discussion');
  const existing = players.filter(row => old.has(row.id));
  assert.equal(players.length, register.counts.player_discussions);
  assert.equal(existing.length, register.counts.existing_player_discussions);
  assert.equal(players.length - existing.length, register.counts.additional_player_discussions);
  assert.equal(rows.filter(row => row.category === 'ban described by teammate').length, register.counts.separate_ban_accounts);
  for (const row of rows.filter(entry => entry.url.includes('reddit.com/'))) {
    assert.ok(row.url.includes('/comments/' + row.id + '/'), row.id);
  }
});

test('Player screenshots match the register, source dates and links', () => {
  const images = rows.flatMap(row => row.images || []);
  assert.equal(new Set(images.map(image => image.file)).size, register.counts.screenshots_added);
  const index = read(archive + 'README.md');
  for (const row of rows) {
    for (const image of row.images || []) {
      assert.ok(image.file.startsWith(row.date + '-'), image.file);
      const file = readFileSync(new URL('../' + archive + image.file, import.meta.url));
      assert.equal(createHash('sha256').update(file).digest('hex'), image.sha256);
      assert.ok(image.alt.trim().length && image.width && image.height);
      for (const text of [index, readme, article]) assert.ok(text.includes(image.file), image.file);
    }
  }
});

test('The harassment register and timeline keep large captures and graphic replies behind links', () => {
  const illustrated = rows.filter(row => row.images);
  const origin = 'https://seraphine-lore.github.io';
  const folder = '/OSINT/misogyny-player-abuse/';
  assert.ok(read('src/data/research.ts').includes('"playerScreenshots": true'));
  assert.match(read('src/pages/[slug].astro'), /section\.playerScreenshots && <PlayerAccountScreenshots/);
  const component = read('src/components/PlayerAccountScreenshots.astro');
  assert.ok(component.includes('2027-01-02-player-accounts.json'));
  assert.match(component, /image\.link_label \?/);
  for (const row of illustrated) {
    assert.ok(row.image_heading);
    for (const image of row.images) {
      const path = folder + image.file;
      const linkOnly = /-(full-thread\.webp|reply\.png)$/.test(image.file);
      assert.equal(Boolean(image.link_label), linkOnly);
      if (image.file.endsWith('-reply.png')) assert.ok(image.warning);
      assert.equal(article.includes('src="' + path + '"'), !linkOnly);
      assert.ok(article.includes('href="' + path + '" target="_blank" rel="noopener noreferrer"'));
      const destination = new URL(path, origin);
      assert.equal(investigationLinkTarget(destination, origin, '/seraphine-player-abuse/', true), '_blank');
      assert.equal(investigationLinkTarget(destination, origin, '/seraphine-player-harassment/', false), '_blank');
      assert.equal(investigationLinkTarget(destination, origin, '/', false), '_self');
    }
  }
  assert.equal(investigationLinkTarget(new URL(folder + '2027-01-02-player-accounts.json', origin), origin, '/seraphine-player-abuse/', true), '_self');
});
