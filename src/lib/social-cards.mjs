// Shared route and image contract for Open Graph and X cards.
export const cardWidth = 1200;
export const cardHeight = 630;
export const homeCardTitle = 'Seraphine Lore Misinformation Investigation';
export const standaloneCards = [
  { slug: 'home', title: homeCardTitle, category: 'INDEPENDENT INVESTIGATION' },
  { slug: 'achievements', title: 'Seraphine Lore — Project Achievements', category: 'PROJECT MILESTONES' },
  { slug: 'achievement-lighthouse-2026-12-15', title: 'Lighthouse: 100 / 100 / 100 / 100', category: 'ENGINEERING MILESTONE' },
  { slug: 'primary-source-archive', title: 'Historical Primary-Source Archive: Seraphine and Skarner Lore', category: 'HISTORICAL EVIDENCE' },
  { slug: 'seraphine-skarner-champion-biography', title: 'Seraphine & Skarner — Two Champion Biographies, One Story', category: 'ORIGINAL LORE' },
  { slug: 'research', title: 'Seraphine Research Directory', category: 'RESEARCH DIRECTORY' },
  { slug: 'october-2026-source-provenance', title: 'October 2026 Esports Commentary — Seraphine Lore and Correction Visibility', category: 'SOURCE PROVENANCE' },
  { slug: 'cto-legal-statement', title: 'CTO — Freedom of Expression', category: 'PERSONAL STATEMENT' },
];

export function cardSlug(path = '/') {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return !clean || /^404(?:\.html)?$/.test(clean) ? 'home' : clean;
}

export function socialCard({ path, site, headline, translated = false }) {
  const slug = cardSlug(path);
  const standalone = standaloneCards.find(card => card.slug === slug);
  const alt = standalone ? `SERAPHINE LORE — ${standalone.title}` : translated ? 'SERAPHINE LORE — English-language research title card' : `SERAPHINE LORE — ${headline}`;
  return { url: new URL(`/og/${slug}.png`, site).href, alt, width: cardWidth, height: cardHeight, type: 'image/png' };
}

export function uniqueCards(entries) {
  const cards = new Map();
  for (const entry of entries) {
    if (!entry.slug || !entry.title || !entry.category) throw new Error(`Invalid social card: ${JSON.stringify(entry)}`);
    if (cards.has(entry.slug)) throw new Error(`Duplicate social card: ${entry.slug}`);
    cards.set(entry.slug, entry);
  }
  return [...cards.values()];
}

// Fit within the existing gold frame, conservatively estimating glyph widths.
const units = text => [...text].reduce((sum, char) => sum + (/\s/u.test(char) ? .35 : /[MW@%]/u.test(char) ? 1.1 : /[ilI.,'’!|:;]/u.test(char) ? .42 : /[A-Z]/u.test(char) ? .85 : .75), 0);
function wrap(text, maxUnits) {
  const lines = [];
  let line = '';
  for (const word of text.trim().split(/\s+/u)) {
    if (line && units(`${line} ${word}`) > maxUnits) { lines.push(line); line = ''; }
    if (units(word) > maxUnits) {
      if (line) { lines.push(line); line = ''; }
      for (const char of word) {
        if (line && units(line + char) > maxUnits) { lines.push(line); line = ''; }
        line += char;
      }
    } else { line = line ? `${line} ${word}` : word; }
  }
  if (line) lines.push(line);
  return lines;
}
export function fitCardTitle(title) {
  for (let size = 56; size >= 24; size -= 2) {
    const lines = wrap(title, 1040 / size);
    const leading = size * 1.2;
    const top = 342 - (lines.length - 1) * leading / 2;
    if (top - size >= 185 && top + (lines.length - 1) * leading + size * .25 <= 505) return { lines, size, leading, top };
  }
  throw new Error(`Social card title too long: ${title}`);
}
export const escapeXml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]);
export function renderCardSvg({ title, category }) {
  const { lines, size, leading, top } = fitCardTitle(title);
  const categorySize = Math.min(19, Math.floor(1040 / Math.max(1, units(category))));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${cardWidth}" height="${cardHeight}" viewBox="0 0 ${cardWidth} ${cardHeight}">
    <rect width="1200" height="630" fill="#080e19"/>
    <rect x="26" y="26" width="1148" height="578" rx="8" fill="none" stroke="#806d49" stroke-width="2"/>
    <path d="M74 125H1126 M74 523H1126" stroke="#806d49"/>
    <text x="78" y="93" font-family="DejaVu Sans, sans-serif" font-size="30" font-weight="bold" fill="#d4b678">SERAPHINE LORE</text>
    <text x="78" y="168" font-family="DejaVu Sans, sans-serif" font-size="${categorySize}" fill="#d4b678">${escapeXml(category)}</text>
    ${lines.map((line, i) => `<text x="78" y="${top+i*leading}" font-family="DejaVu Sans, sans-serif" font-size="${size}" font-weight="bold" fill="#f5f2ec">${escapeXml(line)}</text>`).join('')}
    <text x="78" y="568" font-family="DejaVu Sans, sans-serif" font-size="20" fill="#d4b678">seraphine-lore.github.io</text>
  </svg>`;
}
