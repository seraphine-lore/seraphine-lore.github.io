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
  const image = readFileSync(new URL('../public/images/seraphine-childhood-dreams.webp', import.meta.url));
  assert.equal(image.subarray(0, 4).toString(), 'RIFF');
  assert.equal(image.subarray(8, 12).toString(), 'WEBP');
  assert.equal(image.length, metadata.output_bytes);
  assert.equal(createHash('sha256').update(image).digest('hex'), metadata.output_sha256);
  assert.match(childhood, /images\/seraphine-childhood-dreams\.webp/);
});

test('the artwork has responsive sizing, accessible text and an intentional listening link', () => {
  assert.match(childhood, /width="399" height="399"/);
  assert.match(childhood, /alt="Childhood Dreams cover artwork[^"\n]+"/);
  assert.match(childhood, /width: min\(100%, 399px\)/);
  assert.match(childhood, /height: auto/);
  assert.match(childhood, /:focus-visible/);
  assert.match(childhood, /https:\/\/www\.youtube\.com\/watch\?v=2y9nE6E1cow/);
  assert.doesNotMatch(childhood, /autoplay|<iframe/);
});
