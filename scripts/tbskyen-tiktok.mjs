import { readFileSync } from 'node:fs';

const archive = '/OSINT/tiktok/tbskyen/2026-12-25/';
const read = file => readFileSync(new URL('../public' + archive + file, import.meta.url), 'utf8');
const { posts, comment_display_name: author, comment_file } = JSON.parse(read('manifest.json'));
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const comment = escape(read(comment_file)).replaceAll('\n', '&#10;')
  .replace(/https:\/\/seraphine-lore\.github\.io\/seraphine-tbskyen\/$/, '<a href="$&">$&</a>');
const date = value => value.length === 5 ? value : new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
}).format(new Date(value));

function capture(shot) {
  const url = archive + escape(shot.path);
  const label = shot.path.endsWith('/comment.webp') ? 'Comment' :
    shot.path.endsWith('/video-secondary.webp') ? 'Video · subtitles' : 'Video';
  return `<figure><a href="${url}" target="_blank" rel="noopener noreferrer"><img src="${url}" alt="${escape(shot.alt)}" width="709" height="1536" loading="lazy" decoding="async"></a><figcaption>${label} · ${escape(shot.clock_time)}</figcaption></figure>`;
}

function postGroup(post) {
  return `<section class="tiktok-post" id="tiktok-${escape(post.folder)}">
<header>${escape(post.display_name)} · ${escape(date(post.date_as_displayed))}</header>
<h3>${escape(post.visible_caption)}</h3>
<div class="tiktok-frames">${post.screenshots.map(capture).join('')}</div>
</section>`;
}

export const tikTokLink = '[TBSkyen TikTok — What His Seraphine Shorts Left Out](/tbskyen-tiktok/)';
export const tikTokEvidence = [
  '## TikTok screenshots and full comment',
  '**25 December 2026 · 19:13–19:17**',
  'All six TikTok comment panels show the opening of the comment by **' + author + '**. TikTok collapses the rest behind “more” or “see all”.',
  `<div class="tiktok-archive">
<blockquote id="tiktok-comment" class="tiktok-comment" cite="${archive}${comment_file}">${comment}</blockquote>
${posts.map(postGroup).join('\n')}
</div>`,
  `[Full comment in plain text](${archive}${comment_file}) · [Screenshot register and SHA-256 hashes](${archive}manifest.json)`
].join('\n\n');
