import { languages } from './locales.mjs';

// First publication of each investigation on Pages, independent of video and screenshot dates.
const articleDates = new Map([
  ['/seraphine-tbskyen/', { datePublished: '2026-11-28', dateModified: '2026-12-29' }],
  ['/tbskyen/', { datePublished: '2026-12-18', dateModified: '2026-12-28' }],
  ['/tbskyen-controversy/', { datePublished: '2026-12-20', dateModified: '2026-12-28' }],
  ['/tbskyen-tiktok/', { datePublished: '2026-12-25', dateModified: '2026-12-29' }],
  ['/tbskyen-lets-think-out-loud-about-seraphine-and-what-shes-selling-for-28-minutes/', { datePublished: '2026-11-29' }],
  ['/tbskyen-seraphines-stage-is-canonically-powered-by-the-souls-of-the-innocent/', { datePublished: '2026-11-29', dateModified: '2026-12-29' }],
  ['/tbskyen-ok-but-now-lets-try-to-be-constructive-about-seraphine/', { datePublished: '2026-11-29' }],
  ['/tbskyen-whats-the-deal-with-seraphine-character-review-league-of-legends/', { datePublished: '2026-11-29' }],
  ['/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/', { datePublished: '2026-11-29', dateModified: '2026-12-29' }],
  ['/tbskyen-seraphines-lore-makes-her-toothless-part-2/', { datePublished: '2026-11-29', dateModified: '2026-12-29' }],
  ['/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/', { datePublished: '2026-11-29', dateModified: '2026-12-29' }],
  ['/mrtalkingtree/', { datePublished: '2026-12-29', dateModified: '2026-12-29' }],
  ['/seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin/', { datePublished: '2026-12-13', dateModified: '2026-12-29' }],
]);

/** One canonical entity graph for all document layouts. Only supply content-backed fields. */
export function buildStructuredData({ homeUrl, canonical, title, description, language = 'en-GB', pageType = 'article', breadcrumbs = [], image, citations = [], isNotFound = false, gameplay }) {
  if (isNotFound) return null;
  const publisherId = `${homeUrl}#publisher`;
  const websiteId = `${homeUrl}#website`;
  const pageId = `${canonical}#webpage`;
  const breadcrumbId = `${canonical}#breadcrumb`;
  const articleId = `${canonical}#article`;
  const publisher = { '@type': 'Organization', '@id': publisherId, name: 'SERAPHINE LORE', url: homeUrl, sameAs: ['https://github.com/seraphine-lore'] };
  const website = { '@type': 'WebSite', '@id': websiteId, name: 'SERAPHINE LORE', alternateName: ['Seraphine Lore', 'seraphine-lore.github.io'], url: homeUrl, inLanguage: languages.map(({ code }) => code), publisher: { '@id': publisherId } };
  const page = { '@type': pageType === 'collection' ? 'CollectionPage' : 'WebPage', '@id': pageId, name: title, description, url: canonical, inLanguage: language, isPartOf: { '@id': websiteId }, publisher: { '@id': publisherId } };
  const graph = [publisher, website, page];
  if (breadcrumbs.length >= 2) {
    page.breadcrumb = { '@id': breadcrumbId };
    graph.push({ '@type': 'BreadcrumbList', '@id': breadcrumbId, itemListElement: breadcrumbs.map(({name, url}, index) => ({ '@type': 'ListItem', position: index + 1, name, item: url })) });
  }
  if (pageType === 'article') {
    page.mainEntity = { '@id': articleId };
    const urls = [...new Set(citations.filter(value => typeof value === 'string' && /^https?:\/\//i.test(value)))];
    const articleImage = image || gameplay?.image;
    const article = { '@type': 'Article', '@id': articleId, headline: title, description, url: canonical, inLanguage: language, mainEntityOfPage: { '@id': pageId }, isPartOf: { '@id': websiteId }, publisher: { '@id': publisherId }, ...(articleImage ? { image: articleImage } : {}), ...(urls.length ? { citation: urls } : {}) };
    if (gameplay) {
      const mobile = gameplay.platform === 'mobile';
      const gameId = new URL(mobile ? '#wild-rift' : '#league-of-legends', homeUrl).href;
      const characterId = new URL(mobile ? 'seraphine-wild-rift/#character' : 'seraphine/#character', homeUrl).href;
      article.about = [{ '@id': characterId }, { '@id': gameId }];
      graph.push({ '@type':'VideoGame', '@id':gameId, name:mobile ? 'League of Legends: Wild Rift' : 'League of Legends', gamePlatform:mobile ? ['Android','iOS'] : 'PC', url:mobile ? 'https://wildrift.leagueoflegends.com/' : 'https://www.leagueoflegends.com/' });
      graph.push({ '@type':'Thing', '@id':characterId, name:'Seraphine', description:mobile ? 'The Starry-Eyed Songstress, a playable Wild Rift champion.' : 'The Starry-Eyed Songstress, a playable League of Legends champion.', url:mobile ? 'https://wildrift.leagueoflegends.com/en-us/champions/seraphine/' : 'https://www.leagueoflegends.com/en-us/champions/seraphine/' });
      if (gameplay.videos?.length) {
        const videoNodes = gameplay.videos.map(v => ({ '@type':'VideoObject', '@id':canonical + '#video-' + v.id, name:v.name, description:v.description, uploadDate:v.uploadDate, thumbnailUrl:v.thumbnailUrl, embedUrl:v.embedUrl, url:v.watchUrl }));
        article.video = videoNodes.map(v => ({ '@id':v['@id'] }));
        graph.push(...videoNodes);
      }
    }
    Object.assign(article, articleDates.get(new URL(canonical, homeUrl).pathname));
    graph.push(article);
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function serializeStructuredData(graph) {
  return graph ? JSON.stringify(graph).replace(/</g, '\\u003c') : null;
}
