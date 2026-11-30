import test from 'node:test';
import assert from 'node:assert/strict';
import { normalise, rankEntries, snippet } from '../src/lib/research-search.mjs';
const records = [
  { title: 'Dreamsong', section: 'May 2016', kind: 'Primary source', url: '/sources/#source-dreamsong', body: 'Skarner sings for his dead kin.' },
  { title: 'Seraphine player harassment', section: '', kind: 'Research article', url: '/seraphine-player-harassment/', body: 'Bullying and sexist abuse of players.' },
  { title: 'TBSkyen review', section: 'Biography changes', kind: 'Video audit', url: '/tbskyen/', body: 'Brackern elegy and omitted revisions.' },
  { title: 'AI misinformation', section: '', kind: 'Research article', url: '/seraphine-misinformation/', body: 'Search results and Wikipedia.' },
];
test('exact primary-source titles rank first', () => assert.equal(rankEntries(records, 'Dreamsong')[0].url, records[0].url));
test('multiword searches find body text', () => assert.equal(rankEntries(records, 'sexist bullying')[0].url, records[1].url));
test('case and punctuation are normalised', () => assert.equal(normalise('SKARNER’s'), 'skarners'));
test('short terms match whole words', () => assert.deepEqual(rankEntries(records, 'AI').map(r => r.url), [records[3].url]));
test('no results and empty query', () => { assert.deepEqual(rankEntries(records, 'nonexistent'), []); assert.deepEqual(rankEntries(records, ''), []); });
test('snippet returns nearby text', () => assert.match(snippet('x '.repeat(100) + 'Brackern elegy ' + 'y '.repeat(100), 'elegy'), /Brackern elegy/));
