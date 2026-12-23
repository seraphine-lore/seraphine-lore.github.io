import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';

const read = slug => readFileSync(new URL('../src/pages/' + slug + '.md', import.meta.url), 'utf8');

test('priority gameplay guides retain canonical topic-first metadata, concrete recommendations and original historical archives', () => {
  const guides = {
    'seraphine-aram': ['Seraphine ARAM', 'Arcane Comet', 'Dark Harvest', "Rylai's Crystal Scepter", 'ARAM: Mayhem', 'Skill order'],
    'seraphine-counters': ['Seraphine Counters', 'Blitzcrank', 'Braum', 'Fizz', 'Seraphine APC counters', 'ranked matchup evidence'],
    'seraphine-support': ['Seraphine Support Build', 'Echoes of Helia', 'Dream Maker', 'Summon Aery', 'Moonstone Renewer', 'Skill order']
  };
  for (const [slug, markers] of Object.entries(guides)) {
    const source = read(slug);
    const title = JSON.parse(source.match(/^title: (.+)$/m)[1]);
    const description = JSON.parse(source.match(/^description: (.+)$/m)[1]);
    const meta = searchMetadata('/' + slug + '/', title, description);
    assert.equal(meta.title, title);
    assert.ok(meta.description.trim().length > 0, slug + ' description');
    assert.ok(meta.title.length <= 60, slug + ' title');
    assert.ok(meta.description.length <= 160, slug + ' description');
    for (const marker of markers) assert.ok(source.includes(marker), slug + ': ' + marker);
    assert.ok(source.includes('## First three months — 29 October 2020 to 29 January 2021'), slug);
    assert.ok(source.includes('/seraphine-guide/'), slug);
    assert.ok(source.includes('## Sources and further reading'), slug);
  }
});
