import { pages } from '../data/research';
import { provenance } from '../data/provenance';
import archive from '../data/archives/primary-sources-v1.json';
import videos from '../data/videos.json';

export const prerender = true;

type Entry = { title: string; section: string; kind: string; url: string; body: string };
const markdown = import.meta.glob<string>('./*.md', { query: '?raw', import: 'default', eager: true });
const videoSlugs = new Set(videos.map(v => v.slug));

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

export function GET() {
  const entries: Entry[] = [];
  const add = (title: string, section: string, kind: string, url: string, body: string) =>
    entries.push({ title: plain(title), section: plain(section), kind, url, body: plain(body) });

  for (const page of pages) {
    const kind = videoSlugs.has(page.slug) ? 'Video audit' : 'Research article';
    const url = '/' + page.slug + '/';
    add(page.title, '', kind, url, page.description + ' ' + page.lead);
    page.sections.forEach((section, i) => {
      const table = section.table ? [...section.table.headers, ...section.table.rows.flat()].join(' ') : '';
      add(page.title, section.heading, kind, url + '#section-' + (i + 1),
        [...(section.paragraphs ?? []), ...(section.points ?? []), table, section.image?.caption ?? ''].join(' '));
    });
  }

  for (const [path, raw] of Object.entries(markdown)) {
    const slug = path.replace(/^\.\//, '').replace(/\.md$/, '');
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
    const frontmatter = match?.[1] ?? '';
    const title = field(frontmatter, 'h1') || field(frontmatter, 'title') || slug.replace(/-/g, ' ');
    const kind = videoSlugs.has(slug) ? 'Video audit' : slug === 'seraphine-youtube' ? 'Video index' : 'Research article';
    const body = match ? raw.slice(match[0].length) : raw;
    add(title, '', kind, '/' + slug + '/', field(frontmatter, 'description') + ' ' + body);
  }

  for (const source of provenance) {
    add(source.title, source.date, 'Primary source', '/sources/#source-' + source.id,
      [source.author, source.publisher, source.kind, source.quote ?? '', source.significance].join(' '));
  }
  add(archive.title, '', 'Historical archive', '/primary-source-archive/', archive.scope);
  for (const source of archive.sources) {
    add(source.title, source.date, 'Archived source', '/primary-source-archive/#archive-' + source.id,
      [source.author, source.publisher, source.kind, ...source.excerpts, source.significance].join(' '));
  }
  for (const change of archive.biographyComparison.changes) {
    add('Archived biography revision ' + change.id, change.label, 'Historical archive',
      '/primary-source-archive/#archive-revision-' + change.id, [change.before ?? '', change.after].join(' '));
  }
  const revisions = pages.find(p => p.slug === 'seraphine-lore-changes')?.sections.find(s => s.heading === 'Six identified changes')?.table?.rows;
  if (!revisions || revisions.length !== 6) throw new Error('Search index requires six biography revisions');
  revisions.forEach((row, i) => add('Seraphine biography revision ' + (i + 1), row[0], 'Biography revision',
    '/seraphine-lore-changes/#revision-' + (i + 1), row.slice(1).join(' ')));

  add('HUNTtheTRUTH — Seraphine lore misinformation investigation', '', 'Homepage', '/',
    'Riot Games Skarner Brackern player harassment YouTube influencers original lore biography changes AI misinformation Dreamsong');
  add('Interactive influencer evidence matrix', '17 videos and seven evidence pillars', 'Evidence tool',
    '/seraphine-youtube/#influencer-evidence-matrix', 'Necrit TBSkyen NickyBoi Skooch ProGuides Craisze omissions selective presentation evidence comparison');
  if (new Set(entries.map(entry => entry.url)).size !== entries.length) throw new Error('Duplicate search entry URLs');
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
