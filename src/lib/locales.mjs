export const languages = [
  { code: 'en-GB', label: 'English (UK)', short: 'EN', home: '/' },
  { code: 'pt-BR', label: 'Português (Brasil)', short: 'PT', home: '/pt-br/' },
  { code: 'es', label: 'Español', short: 'ES', home: '/es/' },
  { code: 'zh-CN', label: '简体中文', short: '简中', home: '/zh-cn/' },
  { code: 'ko-KR', label: '한국어', short: 'KO', home: '/ko-kr/' },
  { code: 'vi-VN', label: 'Tiếng Việt', short: 'VI', home: '/vi-vn/' },
  { code: 'tr-TR', label: 'Türkçe', short: 'TR', home: '/tr-tr/' },
  { code: 'fr-FR', label: 'Français', short: 'FR', home: '/fr-fr/' },
  { code: 'de-DE', label: 'Deutsch', short: 'DE', home: '/de-de/' },
  { code: 'pl-PL', label: 'Polski', short: 'PL', home: '/pl-pl/' },
  { code: 'zh-TW', label: '繁體中文', short: '繁中', home: '/zh-tw/' },
];

export function preferredLocale(locales = []) {
  for (const tag of locales) {
    const language = String(tag).toLowerCase().split('-')[0];
    if (language === 'en') return 'en-GB';
    if (language === 'pt') return 'pt-BR';
    if (language === 'es') return 'es';
    if (language === 'zh') {
      const subtags = String(tag).toLowerCase().split('-');
      if (subtags.includes('hant')) return 'zh-TW';
      if (subtags.includes('hans')) return 'zh-CN';
      return subtags.some(part => ['tw', 'hk', 'mo'].includes(part)) ? 'zh-TW' : 'zh-CN';
    }
    if (language === 'ko') return 'ko-KR';
    if (language === 'vi') return 'vi-VN';
    if (language === 'tr') return 'tr-TR';
    if (language === 'fr') return 'fr-FR';
    if (language === 'de') return 'de-DE';
    if (language === 'pl') return 'pl-PL';
  }
  return 'en-GB';
}

// Translated guides are not identical to the consolidated English reports.
export function languageDestinations(originalPath = '/') {
  const original = originalPath.replace(/\/?$/, '/');
  const suffix = original === '/seraphine-tbskyen/' ? 'tbskyen/' :
    original === '/seraphine-lore-changes/' ? 'seraphine-lore-changes/' : '';
  return [
    { ...languages[0], href: original },
    { ...languages[1], href: '/pt-br/' + suffix },
    { ...languages[2], href: '/es/' + suffix },
    { ...languages[3], href: '/zh-cn/' + suffix },
    { ...languages[4], href: '/ko-kr/' + suffix },
    { ...languages[5], href: '/vi-vn/' + suffix },
    { ...languages[6], href: '/tr-tr/' + suffix },
    { ...languages[7], href: '/fr-fr/' + suffix },
    { ...languages[8], href: '/de-de/' + suffix },
    { ...languages[9], href: '/pl-pl/' + suffix },
    { ...languages[10], href: '/zh-tw/' + suffix },
  ];
}

export function translatedAlternates(originalPath) {
  const supported = ['/', '/seraphine-tbskyen/', '/seraphine-lore-changes/'];
  return supported.includes(originalPath)
    ? languageDestinations(originalPath).filter(item => item.code !== 'en-GB')
    : [];
}

// Only genuine mapped reading destinations form alternate-language clusters.
export function hreflangAlternates(originalPath) {
  const path = originalPath.replace(/\/?$/, '/');
  if (!translatedAlternates(path).length) return [];
  return [...languageDestinations(path), { code: 'x-default', href: path }];
}
