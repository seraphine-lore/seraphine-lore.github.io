import { pages } from '../data/research';
import { provenance, displayExcerpts } from '../data/provenance';
import archive from '../data/archives/primary-sources-v1.json';
import videos from '../data/videos.json';
import type { MarkdownInstance } from 'astro';
import registeredAnchors from '../data/finding-anchors.json';
import { resolveFindingAnchors } from '../lib/finding-anchors.mjs';

export const prerender = true;

type Entry = { title: string; section: string; kind: string; url: string; body: string };
const markdown = import.meta.glob<string>('./*.md', { query: '?raw', import: 'default', eager: true });
const markdownModules = import.meta.glob<MarkdownInstance<Record<string, unknown>>>('./*.md', { eager: true });
const registry = registeredAnchors as Record<string, { heading: string; occurrence: number; id: string; legacy: number }[]>;
const videoSlugs = new Set(videos.map(v => v.slug));
const influencerProfiles = new Set(['necrit','tbskyen','skooch','nickyboi','proguides','craisze','deicideares']);

function plain(value: string) {
  return value.replace(/<[^>]+>/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/[^\s<>)]+/g, ' ')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/[*_#|`]/g, ' ').replace(/\s+/g, ' ').trim();
}
function field(frontmatter: string, key: string) {
  const value = frontmatter.split(/\r?\n/).find(line => line.startsWith(key + ':'))?.slice(key.length + 1).trim() ?? '';
  try { const parsed = JSON.parse(value); return typeof parsed === 'string' ? parsed : value; }
  catch { return value.replace(/^['"]|['"]$/g, ''); }
}

export async function GET() {
  const entries: Entry[] = [];
  const add = (title: string, section: string, kind: string, url: string, body: string) =>
    entries.push({ title: plain(title), section: plain(section), kind, url, body: plain(body) });

  for (const page of pages) {
    const kind = videoSlugs.has(page.slug) ? 'Video audit' : 'Research article';
    const url = '/' + page.slug + '/';
    add(page.title, '', kind, url, page.description + ' ' + page.lead);
    const anchors = resolveFindingAnchors(page.sections, registry[page.slug] ?? []);
    page.sections.forEach((section, i) => {
      const table = section.table ? [...section.table.headers, ...section.table.rows.flat()].join(' ') : '';
      add(page.title, section.heading, kind, url + '#' + anchors[i].id,
        [...(section.paragraphs ?? []), ...(section.points ?? []), table, section.image?.caption ?? ''].join(' '));
    });
  }

  for (const [path, raw] of Object.entries(markdown)) {
    const slug = path.replace(/^\.\//, '').replace(/\.md$/, '');
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
    const frontmatter = match?.[1] ?? '';
    const title = field(frontmatter, 'headline') || field(frontmatter, 'h1') || field(frontmatter, 'title') || slug.replace(/-/g, ' ');
    const kind = videoSlugs.has(slug) ? 'Video audit' : slug === 'seraphine-youtube' ? 'Video index' : influencerProfiles.has(slug) ? 'Influencer profile' : 'Research article';
    const body = match ? raw.slice(match[0].length) : raw;
    add(title, '', kind, '/' + slug + '/', field(frontmatter, 'description') + ' ' + body);
    const module = markdownModules[path];
    if (!module) continue;
    for (const heading of await module.getHeadings()) {
      if (heading.depth < 2 || heading.depth > 6 || !heading.slug) continue;
      add(title, heading.text, kind, '/' + slug + '/#' + heading.slug, heading.text);
    }
  }

  for (const source of provenance) {
    add(source.title, source.date, 'Primary source', '/sources/#source-' + source.id,
      [source.author, source.publisher, source.kind, source.quote ?? '', source.significance].join(' '));
  }
  add(archive.title, '', 'Historical archive', '/primary-source-archive/', archive.scope);
  for (const source of archive.sources) {
    add(source.title, source.date, 'Archived source', '/primary-source-archive/#archive-' + source.id,
      [source.author, source.publisher, source.kind, ...displayExcerpts(source), source.significance].join(' '));
  }
  for (const change of archive.biographyComparison.changes) {
    add('Archived biography revision ' + change.id, change.label, 'Historical archive',
      '/primary-source-archive/#archive-revision-' + change.id, [change.before ?? '', change.after].join(' '));
  }
  const revisions = pages.find(p => p.slug === 'seraphine-lore-changes')?.sections.find(s => s.heading === 'Six identified changes')?.table?.rows;
  if (!revisions || revisions.length !== 6) throw new Error('Search index requires six biography revisions');
  revisions.forEach((row, i) => add('Seraphine biography revision ' + (i + 1), row[0], 'Biography revision',
    '/seraphine-lore-changes/#revision-' + (i + 1), row.slice(1).join(' ')));

  add('SERAPHINE LORE — Seraphine lore misinformation investigation', '', 'Homepage', '/',
    'Riot Games Skarner Brackern player harassment YouTube influencers original lore biography changes AI misinformation Dreamsong');
  add('Interactive influencer evidence matrix', '18 videos and eight evidence pillars', 'Evidence tool',
    '/seraphine-youtube/#influencer-evidence-matrix', 'Necrit TBSkyen NickyBoi Skooch ProGuides Craisze omissions selective presentation evidence comparison');
  if (new Set(entries.map(entry => entry.url)).size !== entries.length) throw new Error('Duplicate search entry URLs');
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
