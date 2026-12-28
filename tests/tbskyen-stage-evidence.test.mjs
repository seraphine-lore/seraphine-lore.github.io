import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const bytes = path => readFileSync(new URL('../' + path, import.meta.url));
const read = path => bytes(path).toString('utf8');
const record = JSON.parse(read('public/OSINT/reddit/seraphinemains/jb5pmu/manifest.json'));
const video = JSON.parse(read('src/data/videos.json')).find(v => v.youtubeId === record.videoId);

test('the supplied thumbnail and signed-out Reddit capture match the evidence register', async () => {
  const register = JSON.parse(read('public/OSINT/image-register.json')).files;
  assert.equal(record.title, video.title);
  assert.equal(record.article, '/' + video.slug + '/');
  assert.equal(record.sourceUrl, video.redditEvidence.url);
  assert.equal(record.authorAsDisplayed, '[deleted]');
  assert.ok(record.captures[0].originalFilename.endsWith('16_58_49.webp'));
  assert.equal(record.captures.length, 1);
  const additions = video.redditEvidence.images.filter(image => image.captureDate === '2026-12-27');
  assert.equal(additions.length, 1);
  assert.equal('public' + additions[0].src, record.captures[0].path);
  assert.equal(video.redditEvidence.images.length, 3);
  assert.equal(video.redditEvidence.images.at(-1), additions[0]);
  const thumbnail = register.find(x => x.path === 'public' + video.thumbnailEvidence.src);
  assert.ok(thumbnail);
  for (const [i, item] of [record.captures[0], thumbnail].entries()) {
    const buffer = bytes(item.path);
    assert.equal(buffer.length, item.bytes);
    assert.equal(createHash('sha256').update(buffer).digest('hex'), item.sha256);
    const image = i === 0 ? video.redditEvidence.images.find(x => 'public' + x.src === item.path) : video.thumbnailEvidence;
    assert.equal(item.path, 'public' + image.src);
    assert.equal(item.sha256, image.sha256);
    const { width, height } = await sharp(buffer).metadata();
    assert.deepEqual([width, height], [item.width, item.height]);
    assert.deepEqual(register.filter(x => x.path === item.path).map(x => x.sha256), [item.sha256]);
  }
});

test('stage evidence opens the article and keeps the Reddit discussion with its source', () => {
  const layout = read('src/layouts/InfluencerLayout.astro');
  assert.match(layout, /<h1>\{frontmatter.h1\}<\/h1>\s*\{video\?\.thumbnailEvidence && <TBSkyenStageEvidence/);
  const lead = read('src/components/TBSkyenStageEvidence.astro');
  for (const line of ['STOP EATING OUR SOULS!', 'NO!', 'HEAR their SONG', 'SING THEIR ELEGY', 'EMPATHY for the Brackern', '18:08–18:29', '12 October 2020', '/skarner-dreamsong/', '/seraphine-voice-lines/']) assert.ok(lead.includes(line), line);
  for (const slug of [video.slug, 'seraphine-tbskyen']) {
    const page = read('src/pages/' + slug + '.md');
    assert.ok(page.includes(record.sourceUrl));
    assert.ok(page.includes('I think it likely'));
    assert.ok(page.includes('[deleted]'));
    for (const image of video.redditEvidence.images) {
      assert.equal(page.split('![' + image.alt + '](' + image.src + ')').length, 2);
    }
  }
});
