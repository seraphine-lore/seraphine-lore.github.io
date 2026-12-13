import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = name => readFileSync(new URL('../src/pages/' + name + '.md', import.meta.url), 'utf8');
const article = read('seraphine-ai-comparison');

test('AI comparison preserves source quotations and case-specific evidence scope', () => {
  for (const [slug, quote] of [
    ['seraphine-claude', 'My training data is full of the 2020 framing, and it showed in this conversation.'],
    ['seraphine-gemini', 'Yes—the training data and web search results used to generate my first answer reflected that exact secondary narrative.'],
    ['seraphine-chatgpt', 'I also repeatedly acknowledged receiving your evidence without resolving the outstanding repository update. That was poor execution on my part.']
  ]) {
    assert.ok(read(slug).includes(quote), slug);
    assert.ok(article.includes(quote), slug);
  }
  for (const text of ['not a controlled benchmark', 'Not established by the two archived ChatGPT cases.', 'not direct audits of training data', 'HEAR the SONG. LISTEN to the ELEGY.']) assert.ok(article.includes(text), text);
});

test('AI comparison has reciprocal links with all provider hubs and correction registers', () => {
  for (const slug of ['seraphine-chatgpt', 'seraphine-claude', 'seraphine-gemini', 'seraphine-ai-hallucinations', 'seraphine-corrections']) {
    assert.ok(read(slug).includes('/seraphine-ai-comparison/'), slug);
    assert.ok(article.includes('/' + slug + '/'), slug);
  }
});
