import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const childhood = read('src/components/ChildhoodDreams.astro');

test('Childhood Dreams links the recording, artwork, metadata and both cultural comparisons', () => {
  const article = read('src/pages/seraphine-childhood-dreams.md');
  for (const link of ['watch?v=2y9nE6E1cow', '/images/seraphine-childhood-dreams.jpg',
    '/images/seraphine-childhood-dreams.source.json', '/seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin/',
    '/seraphine-it-that-sings-skarner-custom-skin/']) assert.ok(article.includes(link), link);
  assert.match(article, /MINORS SAFEGUARDING/);
});

test('both archived cultural exhibits match their recorded checksums', () => {
  const { captures } = JSON.parse(read('public/OSINT/community-culture/manifest.json'));
  for (const filename of ['2026-12-02-reddit-seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin.png',
    '2026-12-02-instagram-it-that-sings-engagement.jpeg']) {
    const capture = captures.find(item => item.filename === filename);
    assert.equal(capture.path, 'public/OSINT/community-culture/' + filename);
    const image = readFileSync(new URL('../' + capture.path, import.meta.url));
    if (capture.sha256) assert.equal(createHash('sha256').update(image).digest('hex'), capture.sha256);
    else assert.equal(createHash('sha1').update('blob ' + image.length + '\0').update(image).digest('hex'), capture.repositoryBlobSha);
  }
});

test('the uploaded Childhood Dreams artwork matches its recorded checksum', () => {
  const metadata = JSON.parse(read('public/images/seraphine-childhood-dreams.source.json'));
  const image = readFileSync(new URL('../public/images/seraphine-childhood-dreams.jpg', import.meta.url));
  assert.deepEqual([...image.subarray(0, 3)], [255, 216, 255]);
  assert.equal(image.length, metadata.output_bytes);
  assert.equal(createHash('sha1').update(`blob ${image.length}\0`).update(image).digest('hex'), metadata.git_blob_sha1);
  assert.match(childhood, /images\/seraphine-childhood-dreams\.jpg/);
});

test('the artwork is non-interactive with responsive sizing and a separate listening link', () => {
  assert.match(childhood, /<div class="childhood-artwork">\s*<img [^>]+\/>\s*<\/div>/);
  assert.doesNotMatch(childhood, /<a[^>]*class="childhood-artwork"/);
  assert.match(childhood, /<figcaption>[\s\S]*?<a href=\{videoUrl\} target="_blank" rel="noopener noreferrer">Listen on YouTube<\/a>/);
  assert.match(childhood, /width="945" height="2048"/);
  assert.match(childhood, /alt="YouTube search screenshot[^"\n]+"/);
  assert.match(childhood, /width: min\(100%, 445px\)/);
  assert.match(childhood, /height: auto/);
  assert.match(childhood, /:focus-visible/);
  assert.match(childhood, /https:\/\/www\.youtube\.com\/watch\?v=2y9nE6E1cow/);
  assert.doesNotMatch(childhood, /autoplay|<iframe/);
});
