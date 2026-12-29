// Pages with a substantive reference in the article, excluding shared menus and related links.
// Five existing placements use their original featured image or section image.
const articles = new Set([
  'nickyboi', 'skooch', 'seraphine-skooch', 'seraphine-tbskyen', 'seraphine-youtube',
  'skooch-can-we-talk-about-this-seraphine', 'skooch-my-final-thoughts-on-seraphine',
  'skooch-the-most-cringe-thing-riot-has-done', 'seraphine-sociopath', 'seraphine-selfish',
  'seraphine-narcissist', 'seraphine-character-assassination', 'seraphine-bandwagon-effect',
  'seraphine-harassment', 'seraphine-child-safeguarding', 'seraphine-player-abuse',
  'pl-pl/seraphine-lore-misinformation-investigation', 'zh-cn/seraphine-personality',
  'zh-cn/seraphine-original-lore', 'zh-cn/seraphine-champion-insights', 'zh-cn/seraphine-champion-theme-song',
]);

export function includeNickyBoiFrame(path) {
  return articles.has(path.replace(/^\/+|\/+$/g, ''));
}

export function nickyBoiSection(page, src) {
  if (page.sections.some(section => section.image?.src === src)) return -1;
  const mentions = text => /\bNickyBoi\b/i.test(text.replace(/<[^>]*>/g, ''));
  const index = page.sections.findIndex(section => mentions([
    section.heading, ...(section.paragraphs ?? []), ...(section.points ?? []), ...(section.table?.rows.flat() ?? [])
  ].join(' ')) && !/^Related influencer cross-examinations/i.test(section.heading));
  return index >= 0 ? index : mentions(page.lead ?? '') ? 0 : -1;
}
