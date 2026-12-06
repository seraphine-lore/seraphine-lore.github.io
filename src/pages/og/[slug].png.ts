import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { pages } from '../../data/research';

const reports = import.meta.glob('../*.md', { eager: true }) as Record<string, { frontmatter: { title: string; h1?: string; name?: string; evidenceKind?: string } }>;
const entries = [
  { slug: 'home', title: 'Seraphine Lore Explained: Skarner, Controversy and Misinformation', category: 'INDEPENDENT INVESTIGATION' },
  { slug: 'primary-source-archive', title: 'Historical Primary-Source Archive: Seraphine and Skarner Lore', category: 'HISTORICAL EVIDENCE' },
  ...pages.map(page => ({ slug: page.slug, title: page.title, category: page.eyebrow })),
  ...Object.entries(reports).map(([path, { frontmatter }]) => ({
    slug: path.split('/').pop()!.replace(/\.md$/, ''),
    title: frontmatter.h1 ?? frontmatter.title.replace(/\s*\|\s*(?:HUNTtheTRUTH|SERAPHINE-LORE)$/, ''),
    category: frontmatter.evidenceKind === 'video-index' ? 'YOUTUBE EVIDENCE REGISTER' : frontmatter.evidenceKind === 'video' ? 'VIDEO EVIDENCE' : frontmatter.name ? 'INFLUENCER CROSS-EXAMINATION' : 'FULL INVESTIGATION',
  })),
];
export function getStaticPaths() {
  return entries.map(entry => ({ params: { slug: entry.slug }, props: entry }));
}
const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]!));
function wrap(value: string, limit: number) {
  const lines: string[] = [];
  for (const word of value.split(/\s+/)) {
    const last = lines[lines.length - 1];
    if (last && last.length + word.length + 1 <= limit) lines[lines.length - 1] += ' ' + word;
    else lines.push(word);
  }
  return lines;
}
export const GET: APIRoute = async ({ props }) => {
  const title = String(props.title);
  let size = 56;
  let lines = wrap(title, 33);
  if (lines.length > 5) { size = 42; lines = wrap(title, 44); }
  const leading = size * 1.2;
  const top = 327 - (lines.length - 1) * leading / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#080e19"/>
    <rect x="26" y="26" width="1148" height="578" rx="8" fill="none" stroke="#806d49" stroke-width="2"/>
    <path d="M74 125H1126 M74 523H1126" stroke="#806d49"/>
    <text x="78" y="93" font-family="DejaVu Sans, sans-serif" font-size="30" font-weight="bold" fill="#d4b678">SERAPHINE-LORE</text>
    <text x="78" y="168" font-family="DejaVu Sans, sans-serif" font-size="19" fill="#d4b678">${escape(String(props.category))}</text>
    ${lines.map((line, i) => `<text x="78" y="${top+i*leading}" font-family="DejaVu Sans, sans-serif" font-size="${size}" font-weight="bold" fill="#f5f2ec">${escape(line)}</text>`).join('')}
    <text x="78" y="568" font-family="DejaVu Sans, sans-serif" font-size="20" fill="#d4b678">seraphine-lore.github.io</text>
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
