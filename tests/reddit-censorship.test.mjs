import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { researchGroups } from '../src/lib/research-navigation.mjs';
const read = p => readFileSync(new URL('../' + p, import.meta.url));
const slug = 'seraphine-reddit-censorship';
const article = read('src/pages/'+slug+'.md').toString('utf8');
const manifest = JSON.parse(read('public/OSINT/reddit-censorship/manifest.json'));
test('censorship case records deletion separately from filter removal', () => {
  assert.equal(manifest.deviceTime,'18:17');
  assert.equal(manifest.observations.reply.displayedScore,5);
  assert.equal(manifest.observations.authorResponse.displayedScore,1);
  assert.match(article,/Unlike the documented project showcase filter removal/);
  assert.match(article,/does not identify a moderation decision/);
});
test('public exhibit matches its SHA-256 register', () => {
  for (const e of manifest.publicExhibits) {
    assert.equal(createHash('sha256').update(read('public/OSINT/reddit-censorship/'+e.filename)).digest('hex'),e.sha256);
    assert.ok(article.includes('/OSINT/reddit-censorship/'+e.filename));
  }
});
test('censorship research is linked in the directory and related articles', () => {
  assert.equal(researchGroups.flatMap(g=>g.entries).filter(([s])=>s===slug).length,1);
  for (const s of ['seraphine-reddit-project-showcase','seraphine-seo']) {
    assert.ok(article.includes('(/'+s+'/)'));
    assert.ok(read('src/pages/'+s+'.md').toString('utf8').includes('(/'+slug+'/)'));
  }
});

test('subreddit moderator removal retains the exact reason and source link', () => {
  const c=manifest.additionalModerationCase;
  assert.equal(c.subreddit,'r/moistcr1tikal');
  assert.deepEqual(c.deviceTimes,['18:25','18:26']);
  assert.equal(c.post.removalNotice,'Removed by r/moistcr1tikal mods');
  assert.equal(c.post.displayedViews,'1.6k');
  assert.equal(c.post.displayedComments,7);
  assert.equal(c.post.displayedAge,'12d');
  assert.equal(c.moderation.statement,'Spam is against the rules, see rules for more info');
  assert.ok(article.includes(c.sourceUrl));
  assert.ok(article.includes(c.moderation.statement));
  assert.ok(article.includes(c.post.title));
  assert.equal(manifest.publicExhibits.length,3);
});
