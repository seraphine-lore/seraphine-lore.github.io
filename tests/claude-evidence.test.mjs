import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root));
const article = read('src/pages/seraphine-claude.md').toString();
const dir = 'public/OSINT/LLM/claude-complicity/';
const manifest = JSON.parse(read(dir+'manifest.json'));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
test('Claude index retains November exhibit and all nine December archive hashes', () => {
  assert.equal(hash(read('public/OSINT/LLM/2026-11-29-claude-seraphine-youtube-video-contamination.png')), '16a0981b6157b7e6bd4ea493bd4f33d5a7002ff3ba684a11ff8acb194cebc37e');
  assert.equal(manifest.exhibits.length, 9);
  for (const e of manifest.exhibits) {
    const bytes = read(dir+e.filename);
    assert.equal(bytes.length, e.bytes);
    assert.equal(hash(bytes), e.sha256);
    assert.ok(article.includes('/OSINT/LLM/claude-complicity/'+e.filename));
  }
});
test('Claude and Gemini evidence indices cross-link with shared AI research', () => {
  assert.ok(article.includes('/seraphine-gemini/'));
  for (const path of ['src/pages/seraphine-gemini.md', 'src/pages/seraphine-ai-hallucinations.md', 'src/data/research.ts', 'src/pages/seraphine-lore-misinformation-investigation.md']) {
    assert.ok(read(path).toString().includes('/seraphine-claude/'), path);
  }
});
