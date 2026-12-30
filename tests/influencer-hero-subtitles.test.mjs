import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { influencerHeroSubtitles } from '../src/lib/influencer-hero-subtitles.mjs';
import { researchHeroSubtitle, researchHeroSubtitles } from '../src/lib/research-hero-subtitles.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const videos = JSON.parse(read('src/data/videos.json'));
const creators = [...new Set(videos.flatMap(video => video.creatorSlugs))];
const individual = videos.map(video => video.slug);
const consolidated = creators.map(creator => 'seraphine-' + creator);
const expected = [...individual, ...consolidated].sort();

test('every registered influencer video and consolidated creator has exactly one dedicated hero subtitle', () => {
  assert.equal(individual.length, 18);
  assert.equal(consolidated.length, 5);
  assert.equal(new Set(expected).size, 23);
  assert.deepEqual(Object.keys(influencerHeroSubtitles).sort(), expected);
  assert.equal(Object.keys(researchHeroSubtitles).length, 18);
  for (const slug of expected) {
    assert.ok(!Object.hasOwn(researchHeroSubtitles, slug), slug);
    assert.ok(influencerHeroSubtitles[slug].length > 100, slug);
    for (const route of ['/' + slug + '/', '/' + slug]) {
      assert.equal(researchHeroSubtitle(route), influencerHeroSubtitles[slug], route);
    }
  }
  assert.equal(researchHeroSubtitle('/seraphine-youtube/'), researchHeroSubtitles['seraphine-youtube']);
  assert.equal(researchHeroSubtitle('/seraphine-guide/'), undefined);
});

test('subtitles foreground the distinct source findings, quotations and direct findings', () => {
  for (const [slug, phrases] of Object.entries({
    'seraphine-skooch': ['MILKED HER FOR EVERY SINGLE VIEW', '14 November 2020', 'FOUR VIDEOS'],
    'skooch-how-seraphine-got-worse': ['06:41–06:58', '12 October', 'EMPATHY, SONG'],
    'skooch-my-final-thoughts-on-seraphine': ['13:38–14:00', 'EIGHT DAYS', 'ZERO of the SIX', 'SONG'],
    'skooch-can-we-talk-about-this-seraphine': ['09:58–10:13', 'Sixteen days', 'ELEGY'],
    'seraphine-necrit': ['NO REAL MOTIVATION', 'TWO of SIX'],
    'necrit-rift-news-seraphine-backlash-ranked-rewards-and-new-skins': ['14:07–14:36', 'NO REAL MOTIVATION'],
    'necrit-was-seraphine-forced-into-runeterra': ['11:32', '14:26–15:24', '15:44–16:34'],
    'necrit-they-changed-seraphines-lore-is-it-better': ['TWO OF SIX', '33%', 'ELEGY', 'HEARING', 'EVERYONE DESERVES TO BE HEARD', 'SONG'],
    'seraphine-tbskyen': ['13-year-old kid', 'THREE of SIX', "Repeating misleading lore", 'COMPLICITY'],
    'tbskyen-lets-think-out-loud-about-seraphine-and-what-shes-selling-for-28-minutes': ['07:53–07:58', '24:20–24:28', '25:55–26:40', 'SUBSCRIBE TO MY PATREON'],
    'tbskyen-seraphines-stage-is-canonically-powered-by-the-souls-of-the-innocent': ['11:45–12:55', '16:04–16:40', 'INABILITY TO SAVE', 'INDIFFERENCE'],
    'tbskyen-ok-but-now-lets-try-to-be-constructive-about-seraphine': ['00:42–01:05', '03:54–04:54', '07:28–08:13'],
    'tbskyen-whats-the-deal-with-seraphine-character-review-league-of-legends': ['107 DAYS', '90 DAYS', 'THREE of SIX', 'ELEGY', 'HEARING', 'EVERYONE DESERVES TO BE HEARD'],
    'tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1': ['80 PERCENT CHANCE', 'SLUR OR VIOLENT INSULT', '00:35–00:39', 'COMPLICITY'],
    'tbskyen-seraphines-lore-makes-her-toothless-part-2': ['HOPING TO HEAL THE CITY SHE LOVES', '00:26–00:31', 'SAME DAY'],
    'tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3': ['00:27', 'SAME-DAY TRILOGY'],
    'seraphine-nickyboi': ['CYCLE OF HATE', 'I HELPED ENCOURAGED', '6 January 2022'],
    'nickyboi-why-seraphine-is-everything-wrong-with-modern-league-of-legends': ['10:07', 'NARCISSISTIC, SELFISH SOCIOPATH', 'empathy as her defining trait', 'Audience manipulation through cherry-picking'],
    'seraphine-proguides': ['challenged the Sona-copy bandwagon', 'SAME article', 'constructive criticism'],
    'proguides-why-so-many-league-players-hate-seraphine-design-kit-lore-league-of-legends': ['08:01–08:17', '10:04–10:36', '12:41–13:14', 'inability-to-save explanation'],
    'craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong': ['15:29–15:35', '20:17–20:26', 'I DESPISE THE HATRED', 'deficient primary-source verification'],
  })) for (const phrase of phrases) assert.ok(influencerHeroSubtitles[slug].includes(phrase), slug + ': ' + phrase);
});

test('both generated and authored influencer routes use the shared hero while preserving metadata and detailed leads', () => {
  const influencerLayout = read('src/layouts/InfluencerLayout.astro');
  assert.ok(influencerLayout.includes('<p>{researchHeroSubtitle(Astro.url.pathname) ?? frontmatter.description}</p>'));
  assert.ok(influencerLayout.includes('description={frontmatter.description}'));
  assert.ok(influencerLayout.includes('<slot />'));
  const dynamic = read('src/pages/[slug].astro');
  assert.ok(dynamic.includes('const heroSubtitle = researchHeroSubtitle(Astro.url.pathname)'));
  assert.ok(dynamic.includes('{heroSubtitle ? <p>{heroSubtitle}</p> : <p set:html={page.lead} />}'));
  assert.ok(dynamic.includes('{heroSubtitle && <p set:html={page.lead} />}'));
  assert.ok(dynamic.includes('description={page.description}'));
  const authored = read('src/data/research.ts');
  for (const video of videos.filter(video => video.existing)) assert.ok(authored.includes('"slug": "' + video.slug + '"'), video.slug);
  for (const slug of [...videos.filter(video => !video.existing).map(video => video.slug), ...consolidated]) {
    const path = new URL('../src/pages/' + slug + '.md', import.meta.url);
    if (existsSync(path)) assert.match(readFileSync(path, 'utf8'), /^layout: "\.\.\/layouts\/InfluencerLayout\.astro"$/m, slug);
  }
});

test('individual video H1s preserve the original title, including punctuation and Shorts tags', () => {
  const dynamic = read('src/pages/[slug].astro');
  assert.ok(dynamic.includes('<h1>{video ? `${video.creator} — ${video.title}` : page.title}</h1>'));
  assert.ok(read('src/layouts/InfluencerLayout.astro').includes('<h1>{frontmatter.h1}</h1>'));
  for (const video of videos.filter(v => !v.existing)) {
    const page = read('src/pages/' + video.slug + '.md');
    assert.equal(JSON.parse(page.match(/^h1: (.+)$/m)[1]), `${video.creator} — ${video.title}`, video.slug);
  }
});
