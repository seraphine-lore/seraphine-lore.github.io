import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const notice = read('src/components/InvestigationUpdate.astro');
const childhood = read('src/components/ChildhoodDreams.astro');

test('Childhood Dreams appears directly after MGS2 and before the cultural comparison', () => {
  assert.match(notice, /import ChildhoodDreams from '\.\/ChildhoodDreams\.astro';/);
  const mgs = notice.indexOf('id="prerequisite-player"');
  const childhoodPosition = notice.indexOf('<ChildhoodDreams />');
  const comparison = notice.indexOf('<section class="culture-comparison"');
  assert.ok(mgs >= 0 && mgs < childhoodPosition && childhoodPosition < comparison);
  assert.match(notice, /<\/section>\s*<ChildhoodDreams \/>\s*<section class="culture-comparison"/);
});

test('the existing warning, closed disclosure and both archived exhibits remain', () => {
  const comparison = notice.match(/<section class="culture-comparison"[\s\S]*?<\/section>/)?.[0];
  assert.ok(comparison);
  assert.match(comparison, /Five years and five months later/);
  assert.match(comparison, /<details>\s*<summary>View the two archived exhibits \(disturbing fictional body-horror imagery involving a teenage character\)<\/summary>/);
  assert.match(comparison, /seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin\.png/);
  assert.match(comparison, /2026-it-that-sings-instagram-engagement\.jpeg/);
  assert.equal((comparison.match(/<img /g) ?? []).length, 2);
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
