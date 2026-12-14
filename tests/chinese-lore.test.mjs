import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { simplifiedChineseArticles, hreflangAlternates } from '../src/lib/locales.mjs';
test('each Chinese lore alternate is a published article with Chinese metadata and source mapping', () => {
  const home = readFileSync(new URL('../src/pages/zh-cn/index.astro', import.meta.url), 'utf8');
  for(const original of simplifiedChineseArticles){
    const href = '/zh-cn'+original;
    const path = new URL('../src/pages'+href.slice(0,-1)+'.md', import.meta.url);
    assert.ok(existsSync(path), href);
    const source = readFileSync(path, 'utf8');
    assert.ok(source.includes('original: '+JSON.stringify(original)), href);
    assert.match(source, /title: ".*[\u3400-\u9fff]/);
    assert.match(source, /description: ".*[\u3400-\u9fff]/);
    const frontmatter = source.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);
    assert.ok(frontmatter, href + ' frontmatter');
    assert.ok(source.slice(frontmatter[0].length).trim().length > 1000, href);
    assert.ok(home.includes('href="'+href+'"'), href);
    assert.deepEqual(hreflangAlternates(original).map(x=>x.code), ['en-GB','zh-CN','x-default']);
  }
});
