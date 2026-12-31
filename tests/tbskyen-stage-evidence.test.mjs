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
  assert.equal(record.captures.length, 2);
  assert.equal(record.captures[1].variantOf, record.captures[0].path);
  assert.equal(record.captures[1].sourceUrl, record.sourceUrl);
  const additions = video.redditEvidence.images.filter(image => image.captureDate === '2026-12-27');
  assert.equal(additions.length, 1);
  assert.equal('public' + additions[0].src, record.captures[1].path);
  assert.equal(video.redditEvidence.images.length, 3);
  assert.equal(video.redditEvidence.images.at(-1), additions[0]);
  const thumbnail = register.find(x => x.path === 'public' + video.thumbnailEvidence.src);
  assert.ok(thumbnail);
  assert.equal(additions[0].sha256, record.captures[1].sha256);
  assert.equal(thumbnail.sha256, video.thumbnailEvidence.sha256);
  for (const item of [...record.captures, thumbnail]) {
    const buffer = bytes(item.path);
    assert.equal(buffer.length, item.bytes);
    assert.equal(createHash('sha256').update(buffer).digest('hex'), item.sha256);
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
    for (const capture of record.captures) assert.ok(page.includes(capture.path.slice(6)));
    if (slug === video.slug) {
      assert.match(page, /^## Reddit — identical video title and historical lore correction$/m);
      assert.ok(page.indexOf('## Reddit —') < page.indexOf('## Related sources'));
    }
    assert.ok(page.includes("the identical title of [TBSkyen's 13 October 2020 video]"));
    assert.doesNotMatch(page, /TBSkyen posted the thread himself|Given the exact title match, I am confident/);
    assert.ok(!page.includes('Reddit displays the author as'));
    for (const image of video.redditEvidence.images) {
      assert.equal(page.split('![' + image.alt + '](' + image.src + ')').length, 2);
    }
  }
});

test('the original artwork and the later Reddit discussion remain separate, verifiable exhibits', async () => {
  const culture = JSON.parse(read('public/OSINT/community-culture/manifest.json'));
  const post = culture.sources.find(entry => entry.url.includes('/nwb3gd/'));
  const capture = culture.captures.find(entry => entry.sourceUrl === post.url && entry.captureDate === '2026-12-29');
  const file = bytes(capture.path);
  const { width, height } = await sharp(file).metadata();
  assert.deepEqual([width, height, file.length], [capture.width, capture.height, capture.bytes]);
  assert.equal(createHash('sha256').update(file).digest('hex'), capture.sha256);
  assert.equal(capture.sha256, capture.sourceSha256);
  const registered = JSON.parse(read('public/OSINT/image-register.json')).files.find(item => item.path === capture.path);
  assert.equal(registered.sha256, capture.sha256);
  assert.equal(registered.sourceUrl, post.url);
  const article = read('src/pages/seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin.md');
  assert.ok(article.includes('h1: "Seraphine is so pretty, which inspired me to design a new skin."'));
  assert.ok(read('astro.config.mjs').includes("'/seraphine-is-so-pretty': '/seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin/'"));
  assert.ok(article.includes(post.url));
  assert.equal(article.split('src="' + capture.path.slice(6) + '"').length, 2);
  assert.ok(article.includes(culture.captures.find(item => item.type === 'original-artwork-and-engagement').path.slice(6)));
});
