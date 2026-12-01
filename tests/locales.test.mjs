import test from 'node:test';
import assert from 'node:assert/strict';
import { preferredLocale, languageDestinations, translatedAlternates } from '../src/lib/locales.mjs';
test('British English is the fallback', () => {
  assert.equal(preferredLocale([]), 'en-GB');
  assert.equal(preferredLocale(['id-ID','fr-FR']), 'en-GB');
  assert.equal(preferredLocale(['en-US','es-MX']), 'en-GB');
});
test('browser language priority and regional variants', () => {
  assert.equal(preferredLocale(['es-MX','en-GB']), 'es');
  assert.equal(preferredLocale(['pt-PT']), 'pt-BR');
  assert.equal(preferredLocale(['fr-FR','es-AR']), 'es');
  assert.equal(preferredLocale(['PT-br']), 'pt-BR');
  assert.equal(preferredLocale(['zh-CN','en-GB']), 'zh-CN');
  assert.equal(preferredLocale(['zh-SG']), 'zh-CN');
  assert.equal(preferredLocale(['zh-TW']), 'zh-CN');
  assert.equal(preferredLocale(['ko-KR','en-GB']), 'ko-KR');
  assert.equal(preferredLocale(['ko']), 'ko-KR');
  assert.equal(preferredLocale(['KO-kr']), 'ko-KR');
  assert.equal(preferredLocale(['vi-VN','en-GB']), 'vi-VN');
  assert.equal(preferredLocale(['vi']), 'vi-VN');
  assert.equal(preferredLocale(['VI-vn']), 'vi-VN');
  assert.equal(preferredLocale(['tr-TR','en-GB']), 'tr-TR');
  assert.equal(preferredLocale(['tr']), 'tr-TR');
  assert.equal(preferredLocale(['TR-tr']), 'tr-TR');
});
test('mapped articles and fallback guides retain English originals', () => {
  assert.deepEqual(languageDestinations('/seraphine-tbskyen/').map(x=>x.href), ['/seraphine-tbskyen/','/pt-br/tbskyen/','/es/tbskyen/','/zh-cn/tbskyen/','/ko-kr/tbskyen/','/vi-vn/tbskyen/','/tr-tr/tbskyen/']);
  assert.deepEqual(languageDestinations('/seraphine-lore-changes/').map(x=>x.href), ['/seraphine-lore-changes/','/pt-br/seraphine-lore-changes/','/es/seraphine-lore-changes/','/zh-cn/seraphine-lore-changes/','/ko-kr/seraphine-lore-changes/','/vi-vn/seraphine-lore-changes/','/tr-tr/seraphine-lore-changes/']);
  assert.deepEqual(languageDestinations('/skarner-dreamsong/').map(x=>x.href), ['/skarner-dreamsong/','/pt-br/','/es/','/zh-cn/','/ko-kr/','/vi-vn/','/tr-tr/']);
  assert.equal(translatedAlternates('/skarner-dreamsong/').length, 0);
  assert.deepEqual(translatedAlternates('/seraphine-tbskyen/').map(x=>x.code), ['pt-BR','es','zh-CN','ko-KR','vi-VN','tr-TR']);
  assert.deepEqual(translatedAlternates('/').map(x=>x.code), ['pt-BR','es','zh-CN','ko-KR','vi-VN','tr-TR']);
});
