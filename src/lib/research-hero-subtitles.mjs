// Author-approved, evidence-led hero subtitles for the 18 main navigation destinations.
// Keep SEO descriptions, original detailed leads and source evidence independent.
import { influencerHeroSubtitles } from './influencer-hero-subtitles.mjs';
import { searchMetadata } from './search-metadata.mjs';

export const researchHeroSubtitles = Object.freeze({
  'seraphine-child-safeguarding': `MINORS. REAL, SENTIENT TEENAGERS. TBSkyen himself raised concerns about a “13-year-old kid” following Seraphine's marketing on 12 October 2020. Those young @seradotwav fans could subsequently become League players. The CTO's assessment: knowingly amplifying PARASOCIAL HATRED while recognising younger audiences' vulnerability is COMPLICITY, not safeguarding.`,
  'seraphine-player-abuse': `SEXUAL HARASSMENT. MISOGYNY. BULLYING. GAMEPLAY SABOTAGE. NickyBoi himself acknowledged a “CYCLE OF HATE” he felt he had helped encourage. Six years of reported harassment affecting REAL, SENTIENT PLAYERS. A fictional character cannot suffer harassment. Her players can.`,
  'seraphine-misogyny': `REAL FEMALES HARASSED FOR PLAYING A FICTIONAL CHAMPION. ~8,526,925 cumulative sampled YouTube views. Influencers acknowledged the hostility themselves. What exactly does a woman enjoying a feminine champion have to do with Riot's narrative QA failure?`,
  'seraphine-parasocial-hatred': `SIX YEARS OF PARASOCIAL HATRED TOWARDS A FICTIONAL TEENAGE GIRL. ~8.53M sampled YouTube views, horror imagery, renewed X controversy and a false lore accusation receiving 544 Instagram likes in December 2026. Influencers condemned parasocial marketing whilst generating engagement from the controversy themselves.`,
  'seraphine-attention-farming': `“I know that I have MILKED HER FOR EVERY SINGLE VIEW I can” — Skooch, 14 November 2020. ONE optional champion attracted 6.29× the sampled views of an ENTIRE standalone game's end of active development. To power whose career, exactly?`,
  'seraphine-youtube': `18 VIDEOS. SIX INFLUENCERS. ~8,526,925 CUMULATIVE VIEWS. 144 VIDEO–SOURCE CLASSIFICATIONS. EIGHT EVIDENCE PILLARS. From acknowledged Patreon incentives and attention farming to public admissions of contributing to hatred. COMPLICITY IN THE PROPAGATION OF MISINFORMATION.`,
  'seraphine-lore-misinformation-six-years-later': `2020–2026. SIX YEARS OF FAKE NEWS AND PARASOCIAL HATRED. An October 2026 self-described academic retrospective repeated the personal-gain narrative. Renewed X discussions attracted 414K and 263.3K views, horror imagery returned, and a false family-killing accusation received 544 Instagram likes beneath a fair lore retelling.`,
  'seraphine-vs-2xko': `ONE OPTIONAL, FEMININE CHAMPION — 0.658% OF THE LAUNCH-ERA ROSTER. 5,739,260 sampled views versus 912,333 for an ENTIRE standalone game reaching the end of active development. 6.29× the cumulative attention. “MILKED HER FOR EVERY SINGLE VIEW” — Skooch, 2020.`,
  'seraphine-it-that-sings-skarner-custom-skin': `PARASOCIAL HATRED TOWARDS A FICTIONAL TEENAGE GIRL. June 2021: 29.2K Reddit score and 915 comments. November 2026: the imagery inspires a custom skin, attracting 115,907 X views and 4,710 Instagram shares. Consider the young fans whose vulnerability influencers themselves recognised in 2020.`,
  'seraphine-fact-check': `SERAPHINE DID NOT KILL SKARNER'S FAMILY. Clan Ferros harvested Brackern crystals generations before her birth. Riot explicitly documented her empathy on 12 October 2020. Six years of misinformation cannot rewrite the original evidence.`,
  'seraphine-original-lore': `Seraphine helped Skarner's people by HEARING their suffering and SINGING their ELEGY. “Song is important to the brackern, and that song continues from their crystals.” — RIOT GAMES, 12 OCTOBER 2020. The original developer explanation establishes EMPATHY, SONG and HEALING. Influential lore accusations subsequently omitted this crucial context.`,
  'seraphine-controversy': `18 VIDEOS. ~8,526,925 CUMULATIVE VIEWS. Legitimate criticism of Riot's marketing and narrative execution became entangled with lore misinformation, attention farming and PARASOCIAL HATRED. NickyBoi subsequently acknowledged his contribution to the cycle of hatred.`,
  'seraphine-skarner': `“I sing for my dead kin, so they know what they stole.” — SKARNER, 2016. Four years later, Seraphine helped the Brackern by HEARING their suffering and SINGING their ELEGY. The tragic irony of #JusticeForSkarner: hostility towards the character who could hear his people's suffering.`,
  'clan-ferros-genocide': `THE ORIGINAL BRACKERN GENOCIDE PREDATES SERAPHINE'S BIRTH BY GENERATIONS. Clan Ferros was already wealthy when Camille was born in 916 AN. Seraphine was born 63 years later, in 979 AN. Why was the singer who could hear their suffering made the target of hatred?`,
  'seraphine': `THE STARRY-EYED SONGSTRESS. EMPATHY. MUSIC. HOPE. Originally designed as a mid-lane mage, released on 29 October 2020. Discover her original lore, SONGS, K/DA, abilities and the character behind six years of controversy.`,
  'seraphine-lore-misinformation-investigation': `Seraphine helped the Brackern through SONG. 18 VIDEOS. SIX INFLUENCERS. ~8,526,925 CUMULATIVE VIEWS. EIGHT EVIDENCE PILLARS. 144 VIDEO–SOURCE CLASSIFICATIONS. Six years of misinformation, PARASOCIAL HATRED, attention farming, real-player harassment and influencer admissions. TRUTH >>>>>> ENGAGEMENT.`,
  'research': `INTEGRITY. EVIDENCE. ACCOUNTABILITY. SEXUAL HARASSMENT, COMMUNITY MISOGYNY, MINORS SAFEGUARDING, PARASOCIAL HATRED and six years of misinformation. Original Riot publications, 18 video cross-examinations and dated evidence archives.`,
  'sources': `PRIMARY SOURCES >>>>>> POPULARITY. Riot's 12 October 2020 developer explanation, original 2016 Brackern lore, all six October 2020 biography revisions and timestamped influencer evidence. Wikipedia omitted the crucial developer article for six years.`,
});

const loreLeads = new Set(['seraphine-helped-brackern-skarner', 'seraphine-dreamsong', 'seraphine-elegy', 'seraphine-double-standards', 'seraphine-empathy', 'seraphine-hears-the-brackern', 'seraphine-brackern-souls']);

export function researchHeroSubtitle(pathname) {
  const slug = pathname.replace(/^\/+|\/+$/g, '');
  if (Object.hasOwn(researchHeroSubtitles, slug)) return researchHeroSubtitles[slug];
  if (loreLeads.has(slug)) return searchMetadata(pathname, '', '').description;
  return Object.hasOwn(influencerHeroSubtitles, slug) ? influencerHeroSubtitles[slug] : undefined;
}
