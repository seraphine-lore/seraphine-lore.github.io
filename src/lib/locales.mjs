export const languages = [
  { code: 'en-GB', label: 'English (UK)', short: 'EN', home: '/' },
  { code: 'pt-BR', label: 'Português (Brasil)', short: 'PT', home: '/pt-br/' },
  { code: 'es', label: 'Español', short: 'ES', home: '/es/' },
];

export function preferredLocale(locales = []) {
  for (const tag of locales) {
    const language = String(tag).toLowerCase().split('-')[0];
    if (language === 'en') return 'en-GB';
    if (language === 'pt') return 'pt-BR';
    if (language === 'es') return 'es';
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
  ];
}

export function translatedAlternates(originalPath) {
  const supported = ['/', '/seraphine-tbskyen/', '/seraphine-lore-changes/'];
  return supported.includes(originalPath)
    ? languageDestinations(originalPath).filter(item => item.code !== 'en-GB')
    : [];
}
