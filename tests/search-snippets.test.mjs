import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const quote = 'Seraphine heard their anguish, and instead of helping them, she is using it to unite the people of Zaun and Piltover and to build her own fame and success.';
const files = ['src/pages/index.astro', 'src/pages/seraphine-lore-misinformation-investigation.md', 'src/data/research.ts'];
test('all three reproduced accusations retain their wording inside a valid data-nosnippet span', () => {
  for (const file of files) {
    const source = read(file).replaceAll('\\"', '"');
    const match = source.match(/<span data-nosnippet="">([^<]+)<\/span>/gi) ?? [];
    assert.ok(match.some(value => value.toLowerCase() === `<span data-nosnippet="">${quote.toLowerCase()}</span>`), file);
    assert.equal(source.toLowerCase().split(quote.toLowerCase()).length, 2, file);
  }
});
test('homepage retains corrective evidence and indexable description outside the excluded quotation', () => {
  const source = read(files[0]);
  assert.match(source, /description="Investigating sexual harassment and player abuse, community misogyny/);
  assert.match(source, /<blockquote><p>because to her, EVERYONE MATTERS—ESPECIALLY THOSE WHO ARE STRUGGLING\.<\/p><\/blockquote>/);
  assert.equal((source.match(/data-nosnippet/g) ?? []).length, 7);
});

test('fact-check assertions are excluded individually, leaving rebuttals and search questions visible', () => {
  const source = read('src/pages/seraphine-fact-check.md');
  assert.match(source, /\| <span data-nosnippet="">Seraphine killed Skarner's family\.<\/span> \| Contradicted by/);
  assert.match(source, /Did Seraphine kill Skarner's family\? No:/);
  assert.match(source, /\| Seraphine uses Brackern souls\. \| Requires context:/);
  const faq = read('src/pages/seraphine-faq.md');
  assert.doesNotMatch(faq, /data-nosnippet/);
});

test('abbreviated hostile quotations and dynamic table excerpts receive valid snippet controls', () => {
  const source = read('src/data/research.ts').replaceAll('\\"', '"');
  assert.doesNotMatch(source, /<q>to build her own fame and success<\/q>/i);
  assert.match(source, /<q><span data-nosnippet="">to build her own fame and success<\/span><\/q>/);
  assert.match(read('src/pages/[slug].astro'), /<span data-nosnippet="">\{value\}<\/span> : value/);
  assert.match(source, /<q>because to her, everyone matters—especially those who are struggling\.<\/q>/);
});

test('homepage additional hostile excerpts remain visible but excluded from Google snippets', () => {
  const source = read(files[0]);
  const excerpts = [
    "her lore is also a bit of a mess ACCIDENTALLY IMPLYING that she's ABUSING THE SOUL of one of skarner's people TO POWER HER CAREER which had to be fixed with a HASTY RETCON",
    'TO POWER HER CAREER',
    "“ACCIDENTALLY IMPLYING that she's ABUSING THE SOUL of one of skarner's people TO POWER HER CAREER”",
    'a sociopath'
  ];
  for (const excerpt of excerpts) assert.ok(source.includes('<span data-nosnippet="">' + excerpt + '</span>'), excerpt);
  assert.match(source, /career-exploitation accusation at 15:29–15:35, contradicted by Riot's original biography and developer explanation/);
  assert.doesNotMatch(source, /<meta[^>]+content="(?:nosnippet|noindex)/i);
});

test('Skarner family fact-check uses a direct negative answer and protects every reproduced false assertion', () => {
  const source = read('src/pages/seraphine-killed-skarners-family.md');
  assert.match(source, /title: "Did Seraphine Kill Skarner's Family\? — No:/);
  assert.match(source, /description: "No\. Clan Ferros harvested Brackern crystals generations before Seraphine's birth in 979 AN\. Skarner's original biography identifies human thieves as the attackers\./);
  const claims = [
    "Seraphine killed Skarner's family.",
    "Seraphine killed the entire Brackern species.",
    "Seraphine personally extracted the crystal from a living Brackern.",
    "Seraphine could simply free the Brackern but chose not to.",
    "Seraphine has no concern for Skarner's people.",
    "when Seraphine killed Skarner's family"
  ];
  for (const claim of claims) assert.ok(source.includes('<span data-nosnippet="">' + claim + '</span>'), claim);
  assert.equal((source.match(/data-nosnippet/g) ?? []).length, 6);
  assert.match(source, /## No\. The original lore identifies the perpetrators\./);
});


test('Seraphine hate fact finding has distinct search intent and source-linked rebuttals', () => {
  const source = read('src/pages/seraphine-hate.md');
  assert.match(source, /^h1: "Why Is Seraphine Hated\? — Seraphine Hate Fact Check"$/m);
  assert.match(source, /## Seraphine hate — fact-finding matrix/);
  assert.ok(source.includes("<span data-nosnippet=\"\">She killed Skarner's family</span> | FALSE."));
  assert.match(source, /## Why was Seraphine removed from KDA\?/);
  for (const slug of ['seraphine-hate-train', 'seraphine-controversy']) assert.ok(source.includes('](/' + slug + '/)'), slug);
  assert.ok(read('src/pages/seraphine-hate-train.md').includes('](/seraphine-hate/)'));
  const research = read('src/data/research.ts');
  const start = research.indexOf("slug: 'seraphine-controversy'");
  const end = research.indexOf("slug: 'seraphine-misinformation'", start);
  assert.ok(start >= 0 && end > start);
  assert.ok(research.slice(start, end).includes('href="/seraphine-hate/"'));
  assert.ok(research.slice(start, end).includes('href="/seraphine-hate-train/"'));
});

test('Seraphine hate introduction keeps the accusations out of snippets and the correction available', () => {
  const source = read('src/pages/seraphine-hate.md');
  const intro = source.split('## Seraphine hate')[0];
  const eligible = intro.replace(/<span data-nosnippet="">[^<]*<\/span>/g, '');
  assert.match(intro, /Since her October 2020 release, Seraphine has been accused of genocide/);
  assert.doesNotMatch(eligible, /accused of genocide|exploiting Skarner's family|copying another playable champion/);
  assert.match(eligible, /Why do people hate Seraphine in League of Legends/);
  const { description } = searchMetadata('/seraphine-hate/', '', '');
  assert.match(eligible, /Human crystal thieves.*Skarner.*generations before Seraphine’s birth.*HEAR.*SING their ELEGY/);
  assert.equal(description, source.match(/^description: "(.+)"$/m)[1]);
  assert.match(description, /^Brackern died.*Clan Ferros.*generations before Seraphine’s birth.*Lore misinformation & misogyny fuelled the hate bandwagon/);
  assert.ok(description.length <= 160);
});
