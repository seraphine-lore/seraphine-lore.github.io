// Generate delivery assets without modifying the archived source recording.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';
import { ORIGINAL_AUDIO, OPTIMISED_AUDIO, CHAMPION_SOURCE, CHAMPION_PORTRAIT, CHAMPION_FAVICON, LEGACY_CHAMPION_FAVICON } from '../src/lib/performance-assets.mjs';

const asset = path => resolve('public', path);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
function probe(path) {
  return JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration,size,bit_rate:stream=codec_name,channels', '-of', 'json', path], { encoding: 'utf8' }));
}
function optimiseSoundtrack() {
  const source = asset(ORIGINAL_AUDIO);
  const output = asset(OPTIMISED_AUDIO);
  const temporary = output + '.tmp.mp3';
  const originalHash = sha256(readFileSync(source));
  const before = probe(source);
  try {
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-nostdin', '-y', '-i', source, '-map', '0:a:0', '-vn', '-map_metadata', '-1', '-map_chapters', '-1', '-ar', '44100', '-ac', '2', '-c:a', 'libmp3lame', '-b:a', '96k', '-write_xing', '1', temporary], { stdio: 'inherit' });
    const after = probe(temporary);
    const duration = Number(before.format.duration);
    const encodedDuration = Number(after.format.duration);
    const size = statSync(temporary).size;
    const sourceSize = statSync(source).size;
    if (!Number.isFinite(duration) || !Number.isFinite(encodedDuration) || Math.abs(duration - encodedDuration) > 0.35 ||
        after.streams?.[0]?.codec_name !== 'mp3' || after.streams?.[0]?.channels !== 2 ||
        size <= 0 || size >= sourceSize * 0.4 || sha256(readFileSync(source)) !== originalHash) {
      throw new Error('Soundtrack duration, encoding, size or source integrity check failed');
    }
    renameSync(temporary, output);
    console.log('Soundtrack delivery: ' + sourceSize + ' -> ' + size + ' bytes; ' + encodedDuration + ' seconds; 96 kbps stereo.');
    console.log('Original soundtrack SHA-256: ' + originalHash);
    console.log('Optimised soundtrack SHA-256: ' + sha256(readFileSync(output)));
  } finally {
    rmSync(temporary, { force: true });
  }
}

async function optimiseChampionPortrait() {
  // Retain the existing official CDN fallback if local optimisation fails.
  const targets = [asset(CHAMPION_PORTRAIT), asset(CHAMPION_FAVICON), asset(LEGACY_CHAMPION_FAVICON)];
  try {
    // The legacy root SVG embeds the exact pinned Riot portrait, so every build
    // produces the same favicon and portrait without depending on CDN availability.
    const svg = readFileSync(asset('favicon.svg'), 'utf8');
    const embedded = svg.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)"/);
    if (!embedded) throw new Error('Missing embedded Seraphine portrait');
    const bytes = Buffer.from(embedded[1], 'base64');
    if (sha256(bytes) !== '87bfe49f6595aa4b3b002f9768487d5d410badf25dfbb0f7bb54de11b0d50254') throw new Error('Pinned Riot portrait integrity check failed');
    if (bytes.length > 1_000_000) throw new Error('Unexpected portrait size');
    const metadata = await sharp(bytes).metadata();
    if (metadata.format !== 'png' || metadata.width !== 128 || metadata.height !== 128) throw new Error('Unexpected Riot portrait format or dimensions');
    const portrait = await sharp(bytes).resize(80, 80).webp({ quality: 80 }).toBuffer();
    // Preserve the original 128×128 PNG byte-for-byte for search crawlers.
    const favicon = bytes;
    const legacyFavicon = await sharp(bytes).resize(48, 48).png({ compressionLevel: 9, palette: true }).toBuffer();
    if (portrait.length + legacyFavicon.length >= bytes.length) throw new Error('Optimised delivery images did not reduce the original payload');
    mkdirSync(dirname(targets[0]), { recursive: true });
    writeFileSync(targets[0], portrait);
    writeFileSync(targets[1], favicon);
    writeFileSync(targets[2], legacyFavicon);
    console.log('Riot champion portrait: ' + bytes.length + ' bytes -> WebP ' + portrait.length + ' bytes; original 128x128 PNG favicon ' + favicon.length + ' bytes.');
    console.log('Official portrait source: ' + CHAMPION_SOURCE + '; SHA-256: ' + sha256(bytes));
  } catch (error) {
    for (const target of targets) rmSync(target, { force: true });
    console.warn('Portrait optimisation unavailable; existing Riot CDN URLs retained. ' + error.message);
  }
}

optimiseSoundtrack();
await optimiseChampionPortrait();
