import { languages } from './locales.mjs';

/** One canonical entity graph for all document layouts. Only supply content-backed fields. */
export function buildStructuredData({ homeUrl, canonical, title, description, language = 'en-GB', pageType = 'article', breadcrumbs = [], image, citations = [], isNotFound = false }) {
  if (isNotFound) return null;
  const publisherId = `${homeUrl}#publisher`;
  const websiteId = `${homeUrl}#website`;
  const pageId = `${canonical}#webpage`;
  const breadcrumbId = `${canonical}#breadcrumb`;
  const articleId = `${canonical}#article`;
  const publisher = { '@type': 'Organization', '@id': publisherId, name: 'SERAPHINE-LORE', url: homeUrl, sameAs: ['https://github.com/seraphine-lore'] };
  const website = { '@type': 'WebSite', '@id': websiteId, name: 'SERAPHINE-LORE', alternateName: ['Seraphine Lore', 'seraphine-lore.github.io'], url: homeUrl, inLanguage: languages.map(({ code }) => code), publisher: { '@id': publisherId } };
  const page = { '@type': pageType === 'collection' ? 'CollectionPage' : 'WebPage', '@id': pageId, name: title, description, url: canonical, inLanguage: language, isPartOf: { '@id': websiteId }, publisher: { '@id': publisherId } };
  const graph = [publisher, website, page];
  if (breadcrumbs.length >= 2) {
    page.breadcrumb = { '@id': breadcrumbId };
    graph.push({ '@type': 'BreadcrumbList', '@id': breadcrumbId, itemListElement: breadcrumbs.map(({name, url}, index) => ({ '@type': 'ListItem', position: index + 1, name, item: url })) });
  }
  if (pageType === 'article') {
    page.mainEntity = { '@id': articleId };
    const urls = [...new Set(citations.filter(value => typeof value === 'string' && /^https?:\/\//i.test(value)))];
    graph.push({ '@type': 'Article', '@id': articleId, headline: title, description, url: canonical, inLanguage: language, mainEntityOfPage: { '@id': pageId }, isPartOf: { '@id': websiteId }, publisher: { '@id': publisherId }, ...(image ? { image } : {}), ...(urls.length ? { citation: urls } : {}) });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function serializeStructuredData(graph) {
  return graph ? JSON.stringify(graph).replace(/</g, '\\u003c') : null;
}
