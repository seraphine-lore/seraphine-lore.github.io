import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { CHAMPION_PORTRAIT } from '../src/lib/performance-assets.mjs';
import { inlineHomepageCss } from './inline-homepage-css.mjs';
import { investigationLinkTarget } from '../src/lib/investigation-link-target.mjs';

const origin = 'https://seraphine-lore.github.io';
// Process Astro's HTML output only. Never interpret markup in a script or a comment.
const tags = /<!--[\s\S]*?-->|<(script|style|textarea|title)\b[^>]*>[\s\S]*?<\/\1\s*>|<[a-z][\w:-]*(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
const portraitSrc = ' src="/' + CHAMPION_PORTRAIT + '"';
const soundtrack = /^<script type="module" src="\/_astro\/(HomeSoundtrack\.astro_[\w.-]+\.js)"><\/script>$/;

function inlineController(tag, dist) {
  const match = soundtrack.exec(tag);
  if (!match) return tag;
  const js = readFileSync(join(dist, '_astro', match[1]), 'utf8');
  // Only standalone, already minified modules can move without changing URL resolution.
  if (/\b(?:import|export)\b|<\/script|<!--|sourceMappingURL/i.test(js)) return tag;
  return '<script type="module">' + js + '</script>';
}

function prepareLink(tag) {
  const attributes = new Map();
  for (const m of tag.matchAll(/\s+([^\s=/>]+)(?:=("([^"]*)"|'[^']*'|[^\s>]+))?/g)) {
    if (m[2] && m[3] === undefined) return null;
    attributes.set(m[1], { value: m[3], start: m.index, end: m.index + m[0].length });
  }
  const raw = attributes.get('href')?.value;
  if (!raw) return tag;
  // Fall back to browser parsing for character references other than escaped ampersands.
  if (/&(?:#|[a-z][\w]+;)/i.test(raw.replaceAll('&amp;', ''))) return null;
  let destination;
  try { destination = new URL(raw.replaceAll('&amp;', '&'), origin); }
  catch { return null; }
  if (!['http:', 'https:'].includes(destination.protocol)) return tag;
  const target = investigationLinkTarget(destination, origin, '/', false);
  const edits = [];
  function set(name, value) {
    const attr = attributes.get(name);
    if (attr?.value === value) return;
    const end = tag.endsWith('/>') ? tag.length - 2 : tag.length - 1;
    edits.push({ start: attr?.start ?? end, end: attr?.end ?? end, text: ' ' + name + '="' + value + '"' });
  }
  if (target === '_blank' || attributes.has('target')) set('target', target);
  if (target === '_blank') {
    const rel = new Set((attributes.get('rel')?.value || '').split(/\s+/).filter(Boolean));
    set('rel', [...rel.add('noopener').add('noreferrer')].join(' '));
  }
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    tag = tag.slice(0, edit.start) + edit.text + tag.slice(edit.end);
  }
  return tag;
}

export function optimiseHomepage(dist) {
  inlineHomepageCss(dist);
  const file = join(dist, 'index.html');
  const html = readFileSync(file, 'utf8');
  let ready = true;
  let bodyEnd = -1;
  const updated = html.replace(tags, (tag, rawElement, offset) => {
    if (bodyEnd >= 0 && tag.startsWith('<img ') &&
        tag.includes(' class="wordmark-icon"') && tag.includes(portraitSrc)) {
      const portrait = readFileSync(join(dist, CHAMPION_PORTRAIT));
      if (import.meta.main) console.log('Homepage header portrait inlined (' + portrait.length + ' bytes)');
      return tag.replace(portraitSrc, ' src="data:image/webp;base64,' + portrait.toString('base64') + '"');
    }
    if (bodyEnd >= 0 && tag.startsWith('<script ')) return inlineController(tag, dist);
    if (/^<base\b/i.test(tag)) ready = false;
    if (tag.startsWith('<body ')) {
      if (tag.includes('data-static-link-targets')) ready = false;
      bodyEnd = offset + tag.length - 1;
    }
    if (!ready || bodyEnd < 0 || !/^<(?:a|area)\s/.test(tag)) return tag;
    const link = prepareLink(tag);
    if (link === null) ready = false;
    return link ?? tag;
  });
  const output = ready && bodyEnd >= 0
    ? updated.slice(0, bodyEnd) + ' data-static-link-targets' + updated.slice(bodyEnd)
    : updated;
  if (output !== html) writeFileSync(file, output);
}

// Pin the deployed inline loaders and their order ahead of the first UI module.
const loaders = [
  ['Google Analytics', 'ba3070fc2f7eddbb908061b8ba576026bc1e6ba8bd8a2b06f08a449400a9a29a'],
  ['Clarity', '236c51474c50c3bfbc3d58eef1ee06454b693e44d37e708d5dc6af45e64a5122'],
  ['Mixpanel', '6c4030d8c015d5632640b41cc7f456c599d8061337e9e46e34efd0d77892cce0']
];

export function verifyAnalytics(html) {
  const head = html.slice(0, html.indexOf('</head>'));
  const scripts = [...head.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  for (const [index, [name, expected]] of loaders.entries()) {
    const script = scripts[index];
    if (!script || script[1] || createHash('sha256').update(script[2]).digest('hex') !== expected ||
        html.indexOf(script[0]) !== html.lastIndexOf(script[0])) {
      throw new Error(name + ' loader changed, moved, missing or duplicated');
    }
  }
}

if (import.meta.main) {
  optimiseHomepage('dist');
  verifyAnalytics(readFileSync('dist/index.html', 'utf8'));
}
