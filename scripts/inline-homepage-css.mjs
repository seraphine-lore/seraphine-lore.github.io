import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Match only plain Astro stylesheet links. Leave inline scripts and styles intact.
const headTags = /<(script|style)\b[^>]*>[\s\S]*?<\/\1>|<link rel="stylesheet" href="\/_astro\/([\w.-]+\.css)">/gi;

export function inlineHomepageCss(dist) {
  const page = join(dist, 'index.html');
  const html = readFileSync(page, 'utf8');
  const end = html.indexOf('</head>');
  if (end === -1) return;

  const head = html.slice(0, end);
  const updated = head.replace(headTags, (tag, rawText, filename) => {
    if (rawText) return tag;
    const css = readFileSync(join(dist, '_astro', filename), 'utf8');
    // Relative references resolve differently inside HTML. Keep those files external.
    if (/@import|@charset|(?:url|image-set)\s*\(|<\/style/i.test(css)) return tag;
    return `<style>${css}</style>`;
  });
  if (updated !== head) writeFileSync(page, updated + html.slice(end));
}

if (import.meta.main) inlineHomepageCss('dist');
