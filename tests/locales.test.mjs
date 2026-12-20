import test from 'node:test';
import assert from 'node:assert/strict';
import { preferredLocale, languageDestinations, translatedAlternates, hreflangAlternates, simplifiedChineseArticles, simplifiedChineseDestination } from '../src/lib/locales.mjs';
test('British English is the fallback', () => {
  assert.equal(preferredLocale([]), 'en-GB');
  assert.equal(preferredLocale(['id-ID','it-IT']), 'en-GB');
  assert.equal(preferredLocale(['en-US','es-MX']), 'en-GB');
});
test('browser language priority and regional variants', () => {
  assert.equal(preferredLocale(['es-MX','en-GB']), 'es');
  assert.equal(preferredLocale(['pt-PT']), 'pt-BR');
  assert.equal(preferredLocale(['it-IT','es-AR']), 'es');
  assert.equal(preferredLocale(['PT-br']), 'pt-BR');
  assert.equal(preferredLocale(['zh-CN','en-GB']), 'zh-CN');
  assert.equal(preferredLocale(['zh-SG']), 'zh-CN');
  assert.equal(preferredLocale(['zh-TW']), 'zh-TW');
  assert.equal(preferredLocale(['zh-HK']), 'zh-TW');
  assert.equal(preferredLocale(['zh-MO']), 'zh-TW');
  assert.equal(preferredLocale(['zh-Hant']), 'zh-TW');
  assert.equal(preferredLocale(['zh-Hant-HK']), 'zh-TW');
  assert.equal(preferredLocale(['zh-Hant-CN']), 'zh-TW');
  assert.equal(preferredLocale(['zh-Hans-TW']), 'zh-CN');
  assert.equal(preferredLocale(['zh']), 'zh-CN');
  assert.equal(preferredLocale(['ZH-hk','en-GB']), 'zh-TW');
  assert.equal(preferredLocale(['ko-KR','en-GB']), 'ko-KR');
  assert.equal(preferredLocale(['ko']), 'ko-KR');
  assert.equal(preferredLocale(['KO-kr']), 'ko-KR');
  assert.equal(preferredLocale(['vi-VN','en-GB']), 'vi-VN');
  assert.equal(preferredLocale(['vi']), 'vi-VN');
  assert.equal(preferredLocale(['VI-vn']), 'vi-VN');
  assert.equal(preferredLocale(['tr-TR','en-GB']), 'tr-TR');
  assert.equal(preferredLocale(['tr']), 'tr-TR');
  assert.equal(preferredLocale(['TR-tr']), 'tr-TR');
  assert.equal(preferredLocale(['fr-FR','en-GB']), 'fr-FR');
  assert.equal(preferredLocale(['fr-CA']), 'fr-FR');
  assert.equal(preferredLocale(['fr']), 'fr-FR');
  assert.equal(preferredLocale(['de-DE','en-GB']), 'de-DE');
  assert.equal(preferredLocale(['de-AT']), 'de-DE');
  assert.equal(preferredLocale(['de-CH']), 'de-DE');
  assert.equal(preferredLocale(['de']), 'de-DE');
  assert.equal(preferredLocale(['pl-PL','en-GB']), 'pl-PL');
  assert.equal(preferredLocale(['pl']), 'pl-PL');
  assert.equal(preferredLocale(['PL-pl']), 'pl-PL');
});
test('mapped articles and fallback guides retain English originals', () => {
  assert.deepEqual(languageDestinations('/seraphine-tbskyen/').map(x=>x.href), ['/seraphine-tbskyen/','/pt-br/tbskyen/','/es/tbskyen/','/zh-cn/tbskyen/','/ko-kr/tbskyen/','/vi-vn/tbskyen/','/tr-tr/tbskyen/','/fr-fr/tbskyen/','/de-de/tbskyen/','/pl-pl/tbskyen/','/zh-tw/tbskyen/']);
  assert.deepEqual(languageDestinations('/seraphine-lore-changes/').map(x=>x.href), ['/seraphine-lore-changes/','/pt-br/seraphine-lore-changes/','/es/seraphine-lore-changes/','/zh-cn/seraphine-lore-changes/','/ko-kr/seraphine-lore-changes/','/vi-vn/seraphine-lore-changes/','/tr-tr/seraphine-lore-changes/','/fr-fr/seraphine-lore-changes/','/de-de/seraphine-lore-changes/','/pl-pl/seraphine-lore-changes/','/zh-tw/seraphine-lore-changes/']);
  assert.deepEqual(languageDestinations('/seraphine-build/').map(x=>x.href), ['/seraphine-build/','/pt-br/','/es/','/zh-cn/','/ko-kr/','/vi-vn/','/tr-tr/','/fr-fr/','/de-de/','/pl-pl/','/zh-tw/']);
  assert.equal(translatedAlternates('/seraphine-build/').length, 0);
  assert.deepEqual(hreflangAlternates('/skarner-dreamsong/').map(x=>[x.code,x.href]), [['en-GB','/skarner-dreamsong/'],['zh-CN','/zh-cn/skarner-dreamsong/'],['x-default','/skarner-dreamsong/']]);
  assert.deepEqual(translatedAlternates('/seraphine-tbskyen/').map(x=>x.code), ['pt-BR','es','zh-CN','ko-KR','vi-VN','tr-TR','fr-FR','de-DE','pl-PL','zh-TW']);
  assert.deepEqual(translatedAlternates('/').map(x=>x.code), ['pt-BR','es','zh-CN','ko-KR','vi-VN','tr-TR','fr-FR','de-DE','pl-PL','zh-TW']);
});

test('new Simplified Chinese lore pages have only genuine reciprocal alternates', () => {
  assert.ok(simplifiedChineseArticles.length >= 5);
  for (const path of simplifiedChineseArticles) {
    assert.equal(simplifiedChineseDestination(path), '/zh-cn' + path);
    assert.equal(languageDestinations(path).find(x=>x.code==='zh-CN').href, '/zh-cn' + path);
    assert.deepEqual(hreflangAlternates(path).map(x=>[x.code,x.href]), [['en-GB',path],['zh-CN','/zh-cn'+path],['x-default',path]]);
    assert.equal(languageDestinations(path).find(x=>x.code==='zh-TW').href, '/zh-tw/');
  }
  assert.equal(simplifiedChineseDestination('/seraphine-gemini/'), null);
});

test('complete Polish investigation has a genuine reciprocal alternate', () => {
  const original = '/seraphine-lore-misinformation-investigation/';
  assert.equal(languageDestinations(original).find(x=>x.code==='pl-PL').href, '/pl-pl/seraphine-lore-misinformation-investigation/');
  assert.deepEqual(hreflangAlternates(original).map(x=>[x.code,x.href]), [['en-GB',original],['pl-PL','/pl-pl/seraphine-lore-misinformation-investigation/'],['x-default',original]]);
});
