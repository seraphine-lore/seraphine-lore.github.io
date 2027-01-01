import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
test('TBSkyen controversy preserves the original Patreon correspondence and public admission', () => {
  const page = read('src/pages/tbskyen-controversy.md');
  const response = read('src/components/TBSkyenResponse.astro');
  const original = read('src/pages/seraphine-lore-misinformation-investigation.md');
  const profile = read('src/pages/tbskyen.md');
  const quote = "You seem like a parasocial weirdo, so I'm going to refund your pledge and block you.";
  assert.ok(original.includes(quote));
  assert.ok(response.includes(quote));
  assert.ok(response.includes('This account has blocked you.'));
  assert.ok(page.includes('I leverage a parasocial relationship with my audience to get people to subscribe to my Patreon.'));
  assert.ok(page.includes('4 November 2026'));
  assert.ok(page.includes('he called the investigator a “parasocial weirdo” and blocked him without answering the questions.'));
  assert.doesNotMatch(page, /I believe|In my view|looking for any reason to block/i);
  assert.doesNotMatch(page, /My judgement as CTO/);
  assert.ok(page.includes('share his side of the story'));
  assert.ok(original.includes('id="tbskyen-patreon-outreach"'));
  assert.ok(original.includes('](/tbskyen-controversy/)'));
  assert.ok(profile.includes('](/tbskyen-controversy/)'));
  const title = JSON.parse(page.match(/^title: (.+)$/m)[1]);
  const description = JSON.parse(page.match(/^description: (.+)$/m)[1]);
  assert.deepEqual(searchMetadata('/tbskyen-controversy/',title,description), {title, description});
  assert.ok(title.length <= 60 && description.length <= 160);
  assert.match(description, /Patreon subs.*Asked about Seraphine.*parasocial weirdo.*blocked him/);
  assert.equal(researchGroups.flatMap(g => g.entries).filter(e => e[0] === 'tbskyen-controversy').length,1);
});

test('Patreon and Wikitubia exhibits match the published register and the captured timestamps', () => {
  const register = JSON.parse(read('public/OSINT/image-register.json')).files;
  const article = read('src/pages/tbskyen-controversy.md');
  const response = read('src/components/TBSkyenResponse.astro');
  const patreon = 'public/OSINT/patreon/tbskyen/2026-11-04/';
  const fandom = 'public/OSINT/fandom/tbskyen/2026-12-27/';
  for (const [directory, page, count] of [[patreon, response, 2], [fandom, article, 3]]) {
    const manifest = JSON.parse(read(directory + 'manifest.json'));
    assert.equal(manifest.captures.length, count);
    for (const capture of manifest.captures) {
      const file = directory + capture.filename;
      const bytes = readFileSync(new URL('../' + file, import.meta.url));
      assert.equal(bytes.length, capture.bytes);
      assert.equal(createHash('sha256').update(bytes).digest('hex'), capture.sha256);
      assert.deepEqual(register.filter(x => x.path === file).map(x => x.sha256), [capture.sha256]);
      const displayed = directory !== patreon || capture.filename === '2026-11-04-patreon-tbskyen-message-timestamp.webp';
      assert.equal(page.includes(file.slice('public'.length)), displayed, file);
    }
  }
  assert.ok(response.includes('datetime="2026-11-04T08:33"'));
  assert.equal(response.match(/<time /g).length, 1);
  assert.ok(article.includes('id="wikitubia-comments"'));
  assert.ok(article.includes('T_B_Skyen?diff=2183806&oldid=2183804'));
  for (const line of ['Inclusivebrayden · 10 March 2023', 'ImStorm3r · 18 July 2025',
    'Fowa fowa man · 31 August 2026', 'RundasRework · 27 December 2026 · displayed as “15m”']) {
    assert.ok(article.includes(line), line);
  }
});

test('every translated TBSkyen profile keeps the original message and has localised captions', () => {
  const labels = JSON.parse(read('src/data/tbskyen-patreon.json'));
  for (const locale of ['de-de', 'es', 'fr-fr', 'ko-kr', 'pl-pl', 'pt-br', 'tr-tr', 'vi-vn', 'zh-cn', 'zh-tw']) {
    const file = read('src/pages/' + locale + '/tbskyen.md');
    const layout = file.match(/^layout: ['"]\.\.\/\.\.\/layouts\/([^'"]+)['"]/m)[1];
    const template = read('src/layouts/' + layout);
    assert.equal(template.match(/<TBSkyenResponse\b/g)?.length, 1, locale);
    assert.ok(template.includes("original === '/seraphine-tbskyen/' && <TBSkyenResponse />"), locale);
    assert.ok(template.indexOf('<slot />') < template.indexOf('<BrackernHistoricalContext'), locale);
    assert.ok(template.indexOf('<BrackernHistoricalContext') < template.indexOf('<TBSkyenResponse'), locale);
    assert.ok(template.indexOf('<TBSkyenResponse') < template.indexOf('</main>'), locale);
    assert.ok(labels[locale].stamp.includes('08:33'), locale);
    for (const key of Object.keys(labels.en)) assert.ok(labels[locale][key], locale + ' ' + key);
  }
});

test('the Patreon challenge follows the evidence, once, with only the timestamp photograph', () => {
  const layout = read('src/layouts/SiteLayout.astro');
  const response = read('src/components/TBSkyenResponse.astro');
  assert.equal(layout.match(/<TBSkyenResponse\b/g)?.length, 1);
  assert.ok(layout.indexOf('<slot />') < layout.indexOf('<BrackernHistoricalContext'));
  assert.ok(layout.indexOf('<BrackernHistoricalContext') < layout.indexOf('<TBSkyenResponse'));
  assert.ok(layout.indexOf('<TBSkyenResponse') < layout.indexOf('</main>'));
  for (const file of ['layouts/InfluencerLayout.astro', 'layouts/ReportLayout.astro',
    'layouts/CreatorProfileLayout.astro', 'pages/[slug].astro']) {
    assert.doesNotMatch(read('src/' + file), /<TBSkyenResponse\b/, file);
  }
  assert.equal(response.match(/<img /g)?.length, 1);
  assert.ok(response.includes('<img src={timestamp}'));
  assert.ok(response.includes('id="patreon-response"'));
  assert.ok(response.includes('id="tbskyen-patreon-outreach"'));
  assert.doesNotMatch(read('scripts/generate-influencer-pages.mjs'), /const tbskyenFollowUp/);
  for (const prefix of ['', 'pl-pl/']) {
    const article = read('src/pages/' + prefix + 'seraphine-lore-misinformation-investigation.md');
    assert.equal(article.match(/<img src="[^"]*2026-11-04-patreon-tbskyen-message-timestamp.webp"/g)?.length, 1);
    assert.doesNotMatch(article, /2026-11-04-patreon-tbskyen-personal-insult-and-block.webp/);
  }
});
