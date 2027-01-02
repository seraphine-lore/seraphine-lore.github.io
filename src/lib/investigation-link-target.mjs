// Evidence cross-references open separately from the consolidated investigation.
const investigation = '/seraphine-lore-misinformation-investigation';
const creatorRoute = /^\/(?:seraphine-(?:nickyboi|tbskyen|necrit|skooch|proguides|spideraxe30|deicideares|wiki-corrections)|(?:nickyboi|tbskyen|necrit|skooch|proguides|craisze)-[^/]+)$/;
export function investigationLinkTarget(destination, origin, sourcePath, insideReport) {
  if (destination.origin !== origin) return '_blank';
  const path = sourcePath.replace(/\/+$/, '');
  const target = destination.pathname.replace(/\/+$/, '');
  if ((path === '/seraphine-player-harassment' || path === '/seraphine-player-abuse') &&
      /^\/OSINT\/misogyny-player-abuse\/[^/]+\.(?:png|webp)$/i.test(target)) return '_blank';
  if (insideReport && (path === '/tbskyen-tiktok' || path === '/seraphine-tbskyen') && target.startsWith('/OSINT/tiktok/tbskyen/')) return '_blank';
  return (path === investigation || path === '/pl-pl' + investigation) && insideReport && creatorRoute.test(target) ? '_blank' : '_self';
}
