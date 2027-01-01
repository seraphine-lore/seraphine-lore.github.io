import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { tikTokEvidence, tikTokLink } from './tbskyen-tiktok.mjs';
const root = new URL('../src/pages/', import.meta.url);
const source = readFileSync(new URL('seraphine-lore-misinformation-investigation.md', root), 'utf8');
const videos = JSON.parse(readFileSync(new URL('../src/data/videos.json', import.meta.url), 'utf8'));
const config = [
  [
    "necrit",
    "Necrit",
    "Necrit’s Seraphine Lore Misinformation",
    "Necrit’s Seraphine Lore Misinformation: A Primary-Source Cross-Examination",
    "Necrit manipulated Seraphine lore, reducing it to “she likes music”. Seraphine HEARD the Brackern’s SONG, SANG THEIR ELEGY & offered to let Skarner HEAR them.",
    "At 14:26–15:24 on 18 October 2020, Necrit said “all the story mentioned is that she likes music”. [Skarner SANG for his dead kin](/skarner-dreamsong/). Seraphine HEARD the Brackern’s SONG, SANG THEIR ELEGY & asked Skarner, [“Would you like to HEAR their SONG?”](/seraphine-voice-lines/)",
    [
      [
        "Necrit — 14 October",
        "Rift News: Seraphine Backlash, Ranked Rewards & New Skins"
      ],
      [
        "Necrit — 18 October",
        "Was Seraphine Forced Into Runeterra?"
      ],
      [
        "Necrit — 4 November",
        "They Changed Seraphine's Lore - Is it Better?"
      ],
      ["Necrit — 22 December 2022", "How Riot Fixed Seraphine"]
    ]
  ],
  [
    "tbskyen",
    "TBSkyen",
    "TBSkyen’s Seraphine Lore Misinformation",
    "TBSkyen’s Seraphine Lore Misinformation: Brackern Claims and Omitted Evidence",
    "Cross-examining TBSkyen’s Seraphine character reviews, Brackern exploitation accusations and omitted Riot lore evidence through dated primary sources.",
    "SEVEN VIDEOS. On 27 January 2021, 107 days after Champion Insights, TBSkyen questioned Riot’s plausible deniability. He compared THREE of SIX biography revisions. He joked about an en-suite bathroom & a pool for the crystal, then skipped the next sentence about Seraphine hoping to HEAR its VOICE again. On 18 June, he called the hatred disproportionate in Part 1 whilst describing the lore as “accidentally implying” Seraphine abused a soul to power her career. In Parts 2 & 3 he acknowledged her love for Piltover & Zaun.",
    [
      [
        "T B Skyen — 12 October",
        "Let's think out loud about Seraphine and what she's selling for 28 minutes"
      ],
      [
        "T B Skyen — 13 October",
        "seraphine's stage is canonically powered by the souls of the innocent"
      ],
      [
        "T B Skyen — 14 October",
        "ok but now let's try to be CONSTRUCTIVE about seraphine"
      ],
      [
        "TBSkyen — 27 January",
        "What's the deal with Seraphine? || character review (League of Legends)"
      ],
      [
        "TBSkyen — 18 June 2021: The Seraphine hate is wildly disproportionate",
        "The Seraphine hate is wildly disproportionate (Part 1) || design hot take #shorts"
      ],
      [
        "TBSkyen — 18 June 2021: Seraphine's lore makes her toothless",
        "Seraphine's lore makes her toothless (Part 2) || design hot take #shorts"
      ],
      [
        "TBSkyen — 18 June 2021: Seraphine looks out of place in Piltover and Zaun (Part 3)",
        "Seraphine looks out of place in Piltover and Zaun (Part 3) || #shorts"
      ]
    ]
  ],
  [
    "nickyboi",
    "NickyBoi",
    "NickyBoi’s 2020 Video, Skooch Appearance & 2022 Response",
    "NickyBoi’s Seraphine Lore Misinformation — Cherry-Picking, Skooch & the CYCLE OF HATE",
    "NickyBoi manipulated his audience. He showed only Champion Insights art, called Seraphine selfish & omitted “She wants to connect with others and elevate them”.",
    "**~2,920,000 cumulative sampled views across one original upload & one guest appearance.** [NickyBoi’s channel & public statements](/nickyboi/)\n\n| Date | What happened |\n| --- | --- |\n| 12 October 2020 | Riot Games publishes [Seraphine’s original lore](https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/), including her empathy & the Brackern’s SONG. |\n| 13 October 2020 | Riot publishes [Seraphine’s original biography](/seraphine-original-lore/). |\n| 24 October 2020 | [NickyBoi’s upload](/nickyboi-why-seraphine-is-everything-wrong-with-modern-league-of-legends/) · ~2,000,000 views. |\n| 29 October 2020 | [Six biography revisions](/seraphine-lore-changes/) & developer clarification. |\n| 6 November 2020 | [Skooch recommends NickyBoi at 13:38–14:00](/skooch-my-final-thoughts-on-seraphine/). |\n| 14 November 2020 | NickyBoi appears as a guest on [Skooch’s channel](/skooch-can-we-talk-about-this-seraphine/) · ~920,000 views. |\n| 6 January 2022 | [NickyBoi asks people to leave Seraphine players alone](#nickyboi-public-thread). |",
    [
      [
        "NickyBoi — 24 October",
        "Why Seraphine is Everything Wrong with Modern League of Legends"
      ],
      [
        "Skooch and NickyBoi — 14 November",
        "Skooch featuring NickyBoi — Can We Talk About This? Seraphine"
      ],
      [
        "NickyBoi — 6 January",
        "6 January 2022 — NickyBoi on the CYCLE OF HATE"
      ]
    ]
  ],
  [
    "skooch",
    "Skooch",
    "Skooch — Seraphine Lore Misinformation & Audience Manipulation",
    "Skooch — Seraphine Lore Misinformation & Audience Manipulation",
    "Skooch manipulated his audience by omitting Champion Insights. He criticised milking Seraphine for every penny. EIGHT DAYS later he admitted farming views.",
    "Skooch manipulated his audience by counting K/DA’s artwork whilst omitting Riot’s Runeterra designs. He then promoted NickyBoi’s pre-revision account without explaining a single one of Riot’s SIX changes. Their 14 November collaboration repeated Seraphine lore misinformation & drew ~920,000 views.",
    [
      [
        "Skooch — 12 October",
        "The Most CRINGE Thing Riot Has Done"
      ],
      [
        "Skooch — 16 October",
        "How Seraphine got WORSE"
      ],
      [
        "6 November follow-up — Skooch",
        "My Final Thoughts On Seraphine"
      ],
      [
        "Skooch and NickyBoi — 14 November",
        "Can We Talk About This? Seraphine"
      ]
    ]
  ],
  [
    "proguides",
    "ProGuides",
    "ProGuides’ Seraphine Lore Claims Examined",
    "ProGuides’ Seraphine Lore Analysis: Sona-copy Allegation and Omitted Evidence",
    "Examining ProGuides’ Seraphine controversy video, its challenges to the community bandwagon and its omission of Riot’s Brackern rescue explanation.",
    "ProGuides challenged the Sona-copy bandwagon and recognised Riot’s design rationale. Its omission of the Brackern rescue explanation is a documented source-completeness gap, not an equivalent finding of deliberate mischaracterisation.",
    [
      [
        "ProGuides — 24 October 2020: primary-source",
        "Why SO MANY League Players HATE Seraphine (Design, Kit, Lore) - League of Legends"
      ]
    ]
  ]
];
const lines = source.split(/\r?\n/);
function extract(prefix) {
  const matches = lines.map((line,index)=>({line,index})).filter(({line})=>/^#{3,4} /.test(line)&&line.replace(/^#+ /,'').startsWith(prefix));
  if(matches.length!==1) throw new Error('Expected one evidence section: '+prefix);
  const {line,index}=matches[0];
  const depth=line.match(/^#+/)[0].length;
  let end=index+1;
  while(end<lines.length && !new RegExp('^#{1,'+depth+'} ').test(lines[end])) end++;
  // The outreach anchors start a separate passage after the third Short.
  const outreach = lines.indexOf('<span id="tbskyen-patreon-outreach"></span>', index + 1);
  if (outreach !== -1 && outreach < end) end = outreach;
  return lines.slice(index+1,end).map(line=>line.replace(/^#{3,6}(?= )/, hashes=>'#'.repeat(Math.max(3,hashes.length-depth+2)))).join('\n').trim();
}
function redditExhibits(video) {
  const images = (video?.redditEvidence?.images ?? []).filter(image =>
    existsSync(new URL('../public' + image.src, import.meta.url)));
  if (!images.length) return '';
  return images.map(image =>
    '[![' + image.alt + '](' + image.src + ')](' + image.src + ')\n\n*' + image.caption + '*'
  ).join('\n\n');
}
function creatorEvidence(prefix, video) {
  // The dedicated Reddit gallery already contains the full discussion.
  const evidence = redditExhibits(video)
    ? extract(prefix).replace(/<figure class="reddit-thread-preview">[\s\S]*?<\/figure>\n\n/, '')
    : extract(prefix);
  if (video?.slug === 'skooch-my-final-thoughts-on-seraphine') {
    return evidence.replace(/^\*\*Champion theme — transcript-confirmed omission:\*\* [^\n]+\n\n/, '');
  }
  // The creator page and the individual video layout already display theme coverage.
  return video?.slug === 'necrit-they-changed-seraphines-lore-is-it-better'
    ? evidence.replace(/\n\n\*\*The missing champion SONG\.\*\* [^\n]+$/, '')
    : evidence;
}
const skoochLinks = {
  'skooch-the-most-cringe-thing-riot-has-done': '12 October · Parasocial marketing',
  'skooch-how-seraphine-got-worse': '16 October · Selective evidence & Champion Insights',
  'skooch-my-final-thoughts-on-seraphine': '6 November · The ELEGY revision',
  'skooch-can-we-talk-about-this-seraphine': '14 November · Brackern misinformation & negative bandwagon attention farming',
};
for(const [slug,name,title,h1,description,lead,sections] of config){
 const featuredImage=videos.find(v=>v.creatorSlugs.includes(slug)&&v.featuredImage)?.featuredImage;
 const frontmatter = {layout:'../layouts/InfluencerLayout.astro',title, h1,description,name,...(featuredImage?{featuredImage}:{})};
 const related=config.filter(x=>x[0]!==slug).map(x=>'- ['+x[1]+'](/seraphine-'+x[0]+'/)').join('\n')+'\n- [Ares (@deicideares) — October 2026 false narrative](/seraphine-deicideares/)';
 const body=sections.map(([prefix,heading])=>{ const video=videos.find(v=>v.section===prefix); return '## '+heading+'\n\n'+(video?'['+(slug === 'skooch' ? skoochLinks[video.slug] : 'Read the individual video examination')+'](/'+video.slug+'/).\n\n**Champion theme coverage:** '+video.championThemeCoverage.detail+' [Official theme evidence](/seraphine-champion-theme-song/).\n\n':'')+[creatorEvidence(prefix, video), redditExhibits(video)].filter(Boolean).join('\n\n'); }).join('\n\n');
 const content='---\n'+Object.entries(frontmatter).map(([k,v])=>k+': '+JSON.stringify(v)).join('\n')+'\n---\n\n'+lead+(slug === 'skooch' ? '\n\n[Original lore](/seraphine-original-lore/) · [Six biography revisions](/seraphine-lore-changes/) · [Brackern evidence](/seraphine-helped-brackern-skarner/)\n\n' : '\n\n## Primary-source baseline\n\nRiot published [Champion Insights: Seraphine](https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/) on 12 October 2020, establishing empathy, Brackern song and the distinction between inability to rescue trapped souls and indifference. Compare the [original lore](/seraphine-original-lore/), [six biography revisions](/seraphine-lore-changes/) and [Brackern evidence](/seraphine-helped-brackern-skarner/).\n\n')+body+'\n\n[Complete YouTube evidence index](/seraphine-youtube/)\n\n## Related influencer examinations\n\n'+related+'\n\n[Source register](/sources/) · [Full investigation](/seraphine-lore-misinformation-investigation/)\n';
 const page = slug === 'nickyboi'
   ? content.replaceAll('[NickyBoi](/seraphine-nickyboi/)', 'NickyBoi')
       .replaceAll('[Their earlier recommendations](/seraphine-nickyboi/)', 'Their earlier recommendations')
       .replace(/### 14 November 2020 — A guest on Skooch’s channel[\s\S]*?(?=\n## Skooch featuring NickyBoi)/, '')
   : slug === 'skooch'
   ? content.replace(lead, lead + "\n\n## Google AI cites the Skooch investigation\n\n**31 December 2026 · Google page 1 · #1 organic result for `skooch seraphine`**\n\nThe [Skooch profile](/skooch/) ranked above Wikitubia. Under “Source omissions”, Google’s AI Overview linked both the profile & [How Seraphine Got WORSE](/skooch-how-seraphine-got-worse/).\n\nAt **05:39–05:50** Skooch counted K/DA drawings as evidence. At **06:41–06:58** he compared that material with a single Runeterra biography. Riot had published the Runeterra stage designs in [Champion Insights](https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/) **FOUR DAYS earlier**. Skooch left them out.\n\n[See all five screenshots, both citations & the source card](/seraphine-gemini/#google-ai-cites-our-skooch-investigation)")
   : slug === 'tbskyen'
   ? content.replace(lead, lead + '\n\n' + tikTokLink + ' · [Screenshots and full comment](#tiktok-screenshots-and-full-comment)' + "\n\n## Google AI cites the TBSkyen cross-examination\n\n**18 December 2026 · Google page 1 · #1 & #2**\n\nThe [January character-review investigation](/tbskyen-whats-the-deal-with-seraphine-character-review-league-of-legends/) ranked **#1** for [`seraphine tbskyen`](/OSINT/seo/2026-12-18-google-seraphine-tbskyen-ranking-1.png), above Google’s AI Overview. For [`tbskyen Seraphine`](/OSINT/seo/2026-12-18-google-tbskyen-seraphine-rankings-1-and-2.png), it ranked **#1** & [Part 1](/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/) ranked **#2**.\n\n**28 December 2026** — Google AI Mode linked this investigation under “Pushback & Lore Context” & described Seraphine’s response as “empathy and limitation rather than indifference”.\n\nTBSkyen said she “doesn’t seem to give a shit” at [11:45–12:55 on 13 October 2020](/tbskyen-seraphines-stage-is-canonically-powered-by-the-souls-of-the-innocent/). Riot had explicitly said she cared [the day before](https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/). On [18 June 2021 at 00:27](/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/) he showed the artwork from that SAME ARTICLE & left out the passage that contradicted him.\n\n[See all three searches, nine screenshots & the source cards](/seraphine-gemini/#google-ai-cites-our-tbskyen-investigation)")
     + '\n' + tikTokEvidence + '\n'
   : content;
 writeFileSync(new URL('seraphine-'+slug+'.md',root),page);
}

const tikTokArticle = readFileSync(new URL('../src/data/tbskyen-tiktok.md', import.meta.url), 'utf8');
writeFileSync(new URL('tbskyen-tiktok.md', root), tikTokArticle.trimEnd() + '\n\n' + tikTokEvidence + '\n');

const indexSlug = 'seraphine-youtube';
const dateLabel = value => new Intl.DateTimeFormat('en-GB', { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' }).format(new Date(value+'T00:00:00Z'));
const viewsLabel = video => video.views === null ? 'Not recorded in the audience sample' : '~'+video.views.toLocaleString('en-GB');
const tableText = value => String(value).replaceAll('|', '\\|');
const videoLink = video => '['+tableText(video.title)+'](/'+video.slug+'/)';
const writeMarkdown = (slug, frontmatter, body) => {
  const content='---\n'+Object.entries(frontmatter).map(([k,v])=>k+': '+JSON.stringify(v)).join('\n')+'\n---\n\n'+body+'\n';
  writeFileSync(new URL(slug+'.md',root),content);
};
if(new Set(videos.map(v=>v.slug)).size!==videos.length) throw new Error('Duplicate video evidence routes');
for(const video of videos) {
  // Validate even the four established research pages against their original report sections.
  const rawEvidence = creatorEvidence(video.section, video);
  // Retain links in the investigation and creator index, but avoid linking a video to itself.
  const evidence = video.creator === 'Necrit'
    ? rawEvidence.replace(/^\*\*Source:\*\* [^\n]+\n\n/, '')
        .replaceAll('[Necrit](/' + video.slug + '/)', 'Necrit')
        .replace(' · [Individual examination](/' + video.slug + '/)', '')
    : video.creator === 'NickyBoi'
      ? rawEvidence.replace(' · [Individual video examination](/' + video.slug + '/)', '')
          .replace('[NickyBoi’s original upload](/' + video.slug + '/)', 'NickyBoi’s original upload')
          .replaceAll('[NickyBoi](/' + video.slug + '/)', 'NickyBoi')
      : video.creatorSlugs.includes('skooch')
        ? rawEvidence.replaceAll('[Skooch](/' + video.slug + '/)', 'Skooch')
        : rawEvidence;
  if(video.existing) continue;
  const creatorLinks=video.creatorSlugs.map(slug=>{
    const item=config.find(item=>item[0]===slug);
    if(!item) throw new Error('Missing creator: '+slug);
    return '['+item[1]+' consolidated examination](/seraphine-'+slug+'/)';
  });
  const related=videos.filter(v=>v.slug!==video.slug && v.creatorSlugs.some(slug=>video.creatorSlugs.includes(slug)));
  // Keep the editorial headline separate from the exact on-page video title.
  const stageClaim = video.slug === 'tbskyen-seraphines-stage-is-canonically-powered-by-the-souls-of-the-innocent';
  const heading = stageClaim ? 'TBSkyen — Seraphine’s Brackern stage claim: original lore comparison' : video.creator+' — '+video.title;
  const frontmatter={
    layout:'../layouts/InfluencerLayout.astro',
    title:heading+' | Seraphine evidence',
    headline:heading,
    h1:video.creator+' — '+video.title,
    description:stageClaim ? 'Riot’s original 12 October 2020 developer explanation establishes Seraphine’s empathy and inability to rescue the trapped Brackern. Examine the 13 October video.' : video.summary,
    name:video.creator,
    evidenceKind:'video',
    breadcrumbLabel:stageClaim ? 'Brackern stage claim — fact-check' : video.title,
    ...(video.featuredImage?{featuredImage:video.featuredImage}:{}),
  };
  const metadata=[
    '| Evidence field | Recorded detail |',
    '| --- | --- |',
    '| Original video title | '+tableText(video.title)+' |',
    '| Influencer | '+video.creator+' |',
    '| Published | '+dateLabel(video.published)+' |',
    '| Cumulative views | '+viewsLabel(video)+' |',
    '| Evidence category | '+video.category+' |',
  ];
  if(video.viewsRecorded) metadata.push('| Views recorded | '+dateLabel(video.viewsRecorded)+' |');
  if(video.likes !== undefined) metadata.push('| Likes | Approximately '+video.likes.toLocaleString('en-GB')+' |');
  const body=[
    ...(video.slug === 'tbskyen-whats-the-deal-with-seraphine-character-review-league-of-legends' ? [
      video.summary,
      'TBSkyen questioned Riot’s plausible deniability whilst omitting revisions #3, #5 and #6. Compare his 12 October 2020 admission — “I leverage a parasocial relationship with my audience to get people to subscribe to my Patreon” (07:53–07:58) — with his 18 June 2021 acknowledgement of deleting comments containing slurs or violent insults (00:35–00:39). [Consolidated cross-examination](/seraphine-tbskyen/).'
    ] : []),
    '## Video evidence',
    metadata.join('\n'),
    '## Primary-source cross-examination',
    stageClaim ? evidence.replace(/^### Reddit — /m, '## Reddit — ') : evidence,
    redditExhibits(video),
    ...(video.slug === 'necrit-they-changed-seraphines-lore-is-it-better' ? [
      '## 25 December 2026 — Google AI recommends this incomplete comparison SIX YEARS LATER',
      'Google’s AI Overview for “seraphine lore” recommended this video to explain Riot’s biography revisions. At 02:14–02:42 Necrit compared TWO of SIX revisions. He omitted FOUR (67%) from his comparison, including the crystal’s ELEGY about unchecked hatred. [Google’s recommendation and both original screenshots](/seraphine-gemini/).'
    ] : []),
    '## Related sources',
    '[YouTube evidence index](/seraphine-youtube/) · [Full investigation](/seraphine-lore-misinformation-investigation/) · [Original lore](/seraphine-original-lore/) · [Six biography revisions](/seraphine-lore-changes/) · [Source register](/sources/)',
    creatorLinks.join(' · '),
    video.creatorSlugs.includes('tbskyen') ? tikTokLink : '',
    related.length?'<span id="other-videos-from-the-same-creator" aria-hidden="true"></span>\n\n### Other videos from the same influencer\n\n'+related.map(v=>'- '+videoLink(v)).join('\n'):'',
  ].filter(Boolean).join('\n\n');
  writeMarkdown(video.slug,frontmatter,body);
}
const groups=[
  ['October–November 2020 — original release coverage', videos.filter(v=>v.published.startsWith('2020'))],
  ['January–June 2021 — subsequent reviews and Shorts', videos.filter(v=>v.published.startsWith('2021'))],
  ['December 2022 — Legends of Runeterra expansion', videos.filter(v=>v.published.startsWith('2022'))],
  ['October 2026 — SIX YEARS LATER: THE MISINFORMATION CONTINUES', videos.filter(v=>v.published.startsWith('2026'))],
];
const sampled=videos.filter(v=>v.sample);
const sampleTotal=sampled.reduce((sum,v)=>sum+v.views,0);
const initial=sampled.filter(v=>v.published.startsWith('2020'));
const initialTotal=initial.reduce((sum,v)=>sum+v.views,0);
const indexTitle = 'Seraphine YouTube — Six Years of Misinformation, Influencer Complicity & Attention Farming';
const indexDescription = videos.length+' videos. ~'+sampleTotal.toLocaleString('en-GB')+' views. Six years of Seraphine lore misinformation, omitted Riot evidence, attention farming and documented player harassment.';
const indexBody=[
  '**'+videos.length+' VIDEOS. SIX INFLUENCERS. ~'+sampleTotal.toLocaleString('en-GB')+' CUMULATIVE VIEWS. EIGHT EVIDENCE PILLARS. '+videos.length*8+' VIDEO–SOURCE CLASSIFICATIONS.**',
  "Necrit compared only TWO of SIX biography revisions; TBSkyen compared only THREE. Both omitted revisions #3, #5 and #6. NickyBoi and TBSkyen displayed Riot's official concept artwork without presenting the associated developer explanation of Seraphine's empathy and inability to rescue the Brackern. The timestamped evidence also records public acknowledgements of hatred, slurs, violent insults and Patreon incentives.",
  '**[REAL PLAYERS. SEXUAL HARASSMENT.](/seraphine-player-abuse/) [MISOGYNY.](/seraphine-misogyny/) [PARASOCIAL HATRED.](/seraphine-parasocial-hatred/) [MINORS.](/seraphine-child-safeguarding/)**',
  'Each title links to the timestamped cross-examination and its sources.',
  '**COMPLICITY IN THE PROPAGATION OF MISINFORMATION AND ATTENTION FARMING.** The '+sampled.length+'-video audience sample includes ~'+initialTotal.toLocaleString('en-GB')+' views across the original '+initial.length+' videos from 2020.',
  ...groups.map(([heading,items])=>'## '+heading+'\n\n'+[
    '| Published | Influencer | Video and examination | Recorded views | Evidence focus |',
    '| --- | --- | --- | --- | --- |',
    ...items.map(v=>'| '+dateLabel(v.published)+' | '+v.creator+' | '+videoLink(v)+' | '+(v.views===null?'Not recorded':'~'+v.views.toLocaleString('en-GB'))+' | '+tableText(v.category)+' |'),
  ].join('\n')),
  '<span id="creator-profiles-and-public-career-information" aria-hidden="true"></span>\n\n## Influencer profiles and public career information',
  "- [Necrit](/necrit/)\n- [TBSkyen](/tbskyen/)\n- [Skooch](/skooch/)\n- [NickyBoi](/nickyboi/)\n- [ProGuides](/proguides/)\n- [Craisze](/craisze/)\n- [DeicideAres](/deicideares/)",
  '<span id="consolidated-creator-examinations" aria-hidden="true"></span>\n\n## Consolidated influencer examinations',
  config.map(([slug,name])=>'- ['+name+'](/seraphine-'+slug+'/)').join('\n')+'\n- [Craisze — downstream retrospective](/'+videos.find(v=>v.creator==='Craisze').slug+'/)',
  'On 31 December 2026, [Google’s AI Overview cited the Craisze fact-check](/seraphine-gemini/#google-ai-cites-our-craisze-investigation) and summarised the corrections to the biography and personal-gain claims.',
  '## Supplementary social-media examination',
  tikTokLink + ' · Six TikTok posts, 13 screenshots and the full comment by MrMisfortune.',
  '[Ares (@deicideares) — October 2026 esports commentary](/seraphine-deicideares/): ~263,300 recorded views and 14,000 likes on the lore claim; ~31 views on the five-source offer. Separate from the 18-video sample.',
  'On 31 December 2026, [Google ranked the DeicideAres fact-check first for `deicideares seraphine` and cited both project pages in its AI Overview](/seraphine-gemini/#google-ai-cites-our-deicideares-investigation).',
  '## Original sources and historical context',
  '[Champion Insights: Seraphine — Riot, 12 October 2020](https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/) · [Original lore](/seraphine-original-lore/) · [All six biography revisions](/seraphine-lore-changes/) · [Brackern evidence](/seraphine-helped-brackern-skarner/) · [Champion theme](/seraphine-champion-theme-song/) · [Original Skarner biography](/skarner-biography/) · [Source register](/sources/) · [Full investigation](/seraphine-lore-misinformation-investigation/)',
].join('\n\n');
writeMarkdown(indexSlug,{
  layout:'../layouts/InfluencerLayout.astro',
  title:indexTitle,
  h1:indexTitle,
  description:indexDescription,
  name:'YouTube evidence',
  evidenceKind:'video-index',
  breadcrumbLabel:'YouTube evidence',
},indexBody);
