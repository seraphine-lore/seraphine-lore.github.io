// Source-level audit. Generate the same evidence pages as the build, in isolation.
import { readFileSync, readdirSync, existsSync, mkdtempSync, mkdirSync, copyFileSync, rmSync, statSync } from 'node:fs';
import { resolve, relative, join, extname } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { prioritySlugs, researchGroups } from '../src/lib/research-navigation.mjs';
import { languages, languageDestinations } from '../src/lib/locales.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = p => readFileSync(p, 'utf8');
function files(dir) { return readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(join(dir,e.name)) : [join(dir,e.name)]); }
const routeOf = path => '/' + path.replace(/\.(astro|md|mdx)$/, '').replace(/(^|\/)index$/, '').replace(/^\/+|\/+$/g, '') + (/(^|\/)index\.(astro|md|mdx)$/.test(path) && !path.includes('/') ? '' : '/');
const normal = path => path.replace(/\/+$/, '') + '/';
const origin = 'https://seraphine-lore.github.io';
function literalTargets(source) {
  const text = source.replaceAll('\\"', '"');
  const hits = [];
  // Markdown links/images, literal HTML attributes and common Astro URL helpers.
  for (const match of text.matchAll(/(?:\]\(\s*<?|\b(?:href|src)\s*=\s*["']|\bhref\(\s*["']|\bhref\s*=\s*\{\s*root\s*\+\s*["'])([^\s"'<>)}]+)/g)) {
    const value = match[1];
    const helper = match[0].startsWith('href(') || /\{\s*root/.test(match[0]);
    if (!helper && !/^(?:\/[^/]|https?:\/\/seraphine-lore\.github\.io(?:\/|$))/.test(value)) continue;
    if (helper && /[$`]/.test(value)) continue;
    try { const url = new URL(helper ? '/' + value.replace(/^\//, '') : value, origin); if(url.origin === origin) hits.push(decodeURIComponent(url.pathname)); } catch { /* malformed or computed values require rendered audit */ }
  }
  return hits;
}
export function auditInternalLinks() {
  const temp = mkdtempSync(join(tmpdir(), 'seraphine-link-audit-'));
  try {
    const tikTokArchive = 'public/OSINT/tiktok/tbskyen/2026-12-25';
    for (const path of [
      'scripts/generate-influencer-pages.mjs',
      'scripts/tbskyen-tiktok.mjs',
      'src/data/videos.json',
      'src/data/tbskyen-tiktok.md',
      'src/pages/seraphine-lore-misinformation-investigation.md',
      `${tikTokArchive}/manifest.json`,
      `${tikTokArchive}/comment.txt`,
    ]) {
      mkdirSync(resolve(temp,path,'..'), { recursive: true }); copyFileSync(resolve(root,path), resolve(temp,path));
    }
    execFileSync(process.execPath,[join(temp,'scripts/generate-influencer-pages.mjs')],{cwd:temp});
    const pageDir=join(root,'src/pages'); const generatedDir=join(temp,'src/pages');
    const pages = new Map(); const endpoints = new Set(['/404.html','/sitemap-index.xml','/sitemap-0.xml']);
    for(const f of [...files(pageDir),...files(generatedDir)]) {
      const path=relative(f.startsWith(generatedDir) ? generatedDir : pageDir,f);
      if(path.includes('[')) continue;
      if(/\.(md|astro|mdx)$/.test(path)) pages.set(routeOf(path),f);
      else if(path.endsWith('.ts')) endpoints.add('/'+path.slice(0,-3));
    }
    pages.delete('/404/');
    const research=read(join(root,'src/data/research.ts'));
    const dynamic=[...research.matchAll(/(?:"slug"|\bslug)\s*:\s*["']([^"']+)["']/g)].map(m=>m[1]);
    for(const slug of dynamic) pages.set('/'+slug+'/',null);
    const redirectPairs = [...read(join(root,'astro.config.mjs')).matchAll(/['"](\/[^'"]+)['"]\s*:\s*['"](\/[^'"]+)['"]/g)].map(m=>[normal(m[1]),normal(m[2])]);
    const redirects = new Set(redirectPairs.map(([from])=>from));
    const sourceFiles=[...new Set([...files(join(root,'src')).filter(f=>/\.(md|astro|ts|mjs)$/.test(f)),...pages.values()].filter(Boolean))];
    const unresolved=[]; let checked=0; const publicDir=join(root,'public');
    const targetExists=path=>pages.has(normal(path))||redirects.has(normal(path))||endpoints.has(path)||(/^\/og\/.+\.png$/.test(path) && (path==='/og/home.png'||pages.has(normal(path.slice(3,-4)))))||(existsSync(join(publicDir,path)) && statSync(join(publicDir,path)).isFile());
    for(const f of sourceFiles) for(const path of literalTargets(read(f))) {checked++;if(!targetExists(path))unresolved.push({source:f.startsWith(temp)?'generated/'+relative(temp,f):relative(root,f),path});}
    // Shared navigation is reachable from home; directory and language destinations
    // are explicit computed links, and the generated YouTube hub has real markdown links.
    const graph=new Map([...pages].map(([path,f])=>[path,new Set(f?literalTargets(read(f)).map(normal):[])]));
    const home=graph.get('/');
    for(const f of ['src/layouts/SiteLayout.astro','src/components/ResearchQuickLinks.astro','src/components/InvestigationUpdate.astro']) for(const path of literalTargets(read(join(root,f)))) home.add(normal(path));
    const computed = [];
    const addComputed = (from, target) => { computed.push({source:from,path:target}); graph.get(from)?.add(target); };
    for(const slug of prioritySlugs) addComputed('/', '/'+slug+'/');
    for(const language of languages) addComputed('/', language.home);
    for(const group of researchGroups) for(const [slug] of group.entries) addComputed('/research/', '/'+slug+'/');
    for(const original of ['/seraphine-tbskyen/','/seraphine-lore-changes/']) for(const item of languageDestinations(original)) addComputed(original, item.href);
    // The global footer iterates the actual video registry.
    for(const v of JSON.parse(read(join(root,'src/data/videos.json')))) addComputed('/', '/'+v.slug+'/');
    for(const [from,to] of redirectPairs) computed.push({source:from,path:to});
    for(const match of research.matchAll(/(?:"related"|\brelated)\s*:\s*\[([^\]]*)\]/g))for(const item of match[1].matchAll(/["']([^"']+)["']/g))computed.push({source:'src/data/research.ts related',path:'/'+item[1]+'/'});
    for(const ref of computed)if(!targetExists(ref.path))unresolved.push(ref);
    const distance=new Map([['/',0]]); const queue=['/'];
    for(let i=0;i<queue.length;i++)for(const target of graph.get(queue[i])??[])if(pages.has(target)&&!distance.has(target)){distance.set(target,distance.get(queue[i])+1);queue.push(target);}
    const missingImages=[];
    for(const m of research.matchAll(/(?:["']?src["']?\s*:\s*["'])(\/[^"'<>\n]+)/g))if(!targetExists(m[1]))missingImages.push(m[1]);
    const unavailableCaptures=[];
    const captureManifests = [
      ['reddit-moderation', 'manifest.json'],
      ['misogyny-player-abuse', 'misogyny-manifest.json'],
    ];
    for (const [dir, manifest] of captureManifests) {
      for (const item of JSON.parse(read(join(publicDir, 'OSINT', dir, manifest))).captures ?? []) {
        if (!item.filename) continue;
        const path = '/OSINT/' + dir + '/' + item.filename;
        if (!targetExists(path)) unavailableCaptures.push({ path, recordedStatus: item.uploadStatus });
      }
    }
    return {contentRoutes:pages.size,reachable:distance.size,orphans:[...pages.keys()].filter(p=>!distance.has(p)).sort(),maxSourceLinkDepth:Math.max(...distance.values()),literalReferencesChecked:checked,computedReferencesChecked:computed.length,unresolved,missingImages:[...new Set(missingImages)].sort(),unavailableCaptures,redirects:redirects.size};
  } finally { rmSync(temp,{recursive:true,force:true}); }
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){const report=auditInternalLinks();console.log(JSON.stringify(report,null,2));if(report.unresolved.length||report.orphans.length)process.exitCode=1;}
