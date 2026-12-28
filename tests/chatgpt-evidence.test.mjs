import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = name => readFileSync(new URL('../src/pages/' + name + '.md', import.meta.url), 'utf8');
test('ChatGPT evidence hub retains dated cases and distinguishes evidence scope', () => {
  const article = read('seraphine-chatgpt');
  for (const text of ['6 December 2026', '7 December 2026', '1b3b3ac7f602cc58e070bc927922761003170daa', 'The repository lacks full transcripts, dedicated screenshots and model identifiers for both exchanges.', '6 December 2026 — evidence handling and accessibility']) assert.ok(article.includes(text), text);
  assert.ok(read('seraphine-ai-hallucinations').includes('That was poor execution on my part.'));
  assert.ok(article.includes('That was poor execution on my part.'));
});
test('ChatGPT evidence hub has reciprocal provider and correction links', () => {
  const article = read('seraphine-chatgpt');
  for (const name of ['seraphine-ai-hallucinations','seraphine-claude','seraphine-gemini','seraphine-corrections']) {
    assert.ok(read(name).includes('/seraphine-chatgpt/'), name);
    assert.ok(article.includes('/' + name + '/'), name);
  }
});
