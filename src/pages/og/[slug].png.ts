import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { pages } from '../../data/research';
import { standaloneCards, uniqueCards, renderCardSvg } from '../../lib/social-cards.mjs';

const reports = import.meta.glob('../*.md', { eager: true }) as Record<string, { frontmatter: { title: string; h1?: string; name?: string; evidenceKind?: string } }>;
const entries = uniqueCards([
  ...standaloneCards,
  ...pages.map(page => ({ slug: page.slug, title: page.title, category: page.eyebrow })),
  ...Object.entries(reports).map(([path, { frontmatter }]) => ({
    slug: path.split('/').pop()!.replace(/\.md$/, ''),
    title: frontmatter.h1 ?? frontmatter.title.replace(/\s*\|\s*(?:HUNTtheTRUTH|SERAPHINE[- ]LORE)$/, ''),
    category: frontmatter.evidenceKind === 'video-index' ? 'YOUTUBE EVIDENCE REGISTER' : frontmatter.evidenceKind === 'video' ? 'VIDEO EVIDENCE' : frontmatter.name ? 'INFLUENCER CROSS-EXAMINATION' : path.endsWith('/seraphine-lore-misinformation-investigation.md') ? 'FULL INVESTIGATION' : 'RESEARCH ARTICLE',
  })),
]);
export function getStaticPaths() {
  return entries.map(entry => ({ params: { slug: entry.slug }, props: entry }));
}
export const GET: APIRoute = async ({ props }) => {
  const svg = renderCardSvg({ title: String(props.title), category: String(props.category) });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
