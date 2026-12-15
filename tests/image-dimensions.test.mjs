import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { publicImageDimensions } from '../src/lib/image-dimensions.mjs';

test('actual image metadata supplies intrinsic dimensions without editing the original', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'seraphine-image-dimensions-'));
  try {
    const path = join(dir, 'portrait.png');
    await sharp({ create: { width: 64, height: 96, channels: 3, background: '#ffffff' } }).png().toFile(path);
    const before = await readFile(path);
    assert.deepEqual(await publicImageDimensions('portrait.png', dir), { width: 64, height: 96 });
    assert.deepEqual(await readFile(path), before);
    assert.deepEqual(await publicImageDimensions('missing.png', dir), {});
    assert.deepEqual(await publicImageDimensions('../portrait.png', dir), {});
    assert.deepEqual(await publicImageDimensions('https://example.com/portrait.png', dir), {});
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('notice and featured evidence reserve space whilst retaining responsive CSS', async () => {
  const notice = await readFile(new URL('../src/components/InvestigationUpdate.astro', import.meta.url), 'utf8');
  const featured = await readFile(new URL('../src/components/FeaturedImage.astro', import.meta.url), 'utf8');
  assert.match(notice, /width=\{redditDimensions\.width\} height=\{redditDimensions\.height\}/);
  assert.match(notice, /width=\{instagramDimensions\.width\} height=\{instagramDimensions\.height\}/);
  assert.match(notice, /\.culture-exhibits img\s*\{[^}]*width:\s*100%;[^}]*height:\s*auto;/);
  assert.match(featured, /width=\{dimensions\.width\} height=\{dimensions\.height\}/);
  assert.match(featured, /\.featured-evidence img\s*\{[^}]*max-width:\s*100%;[^}]*height:\s*auto;/);
  assert.match(featured, /Image not available in the public archive/);
});

test('Astro retains styles in the HTML instead of separate render-blocking stylesheets', async () => {
  const config = await readFile(new URL('../astro.config.mjs', import.meta.url), 'utf8');
  assert.match(config, /inlineStylesheets:\s*'always'/);
});
