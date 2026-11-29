import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../src/pages/', import.meta.url);
const source = readFileSync(new URL('seraphine-lore-misinformation-investigation.md', root), 'utf8');
const config = [
  [
    "necrit",
    "Necrit",
    "Necrit’s Seraphine Lore Misinformation",
    "Necrit’s Seraphine Lore Misinformation: A Primary-Source Cross-Examination",
    "Examine Necrit’s Seraphine lore claims, Skarner controversy and retcon analysis against Riot’s original developer evidence, including omitted biography revisions.",
    "Necrit compared two of six October biography changes in his November review. The evidence below traces his earlier criticism, acknowledged narrative context and subsequent comparison.",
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
      ]
    ]
  ],
  [
    "tbskyen",
    "TBSkyen",
    "TBSkyen’s Seraphine Lore Misinformation",
    "TBSkyen’s Seraphine Lore Misinformation: Brackern Claims and Omitted Evidence",
    "Cross-examining TBSkyen’s Seraphine character reviews, Brackern exploitation accusations and omitted Riot lore evidence through dated primary sources.",
    "TBSkyen’s January 2021 review recognised the intended empathy but compared only three of six biography changes. His three Shorts of 18 June 2021 acknowledged disproportionate hostility, twice identified her altruistic motivation and displayed official concept artwork from the developer article containing the omitted narrative context. The evidence traces seven videos and the subsequent Patreon outreach.",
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
      ],
      [
        "TBSkyen — 4 November",
        "4 November 2026: Patreon outreach and response"
      ]
    ]
  ],
  [
    "nickyboi",
    "NickyBoi",
    "NickyBoi’s Seraphine Misinformation and Hate Train",
    "NickyBoi’s Seraphine Misinformation: Cherry-Picking, Social Engineering and the Hate Train",
    "Investigating NickyBoi’s Seraphine accusations, selective use of Riot’s official developer article and subsequent public acknowledgement of contributing to the hostility.",
    "NickyBoi used artwork originating in Riot’s developer article while omitting its narrative explanations. His subsequent collaboration with Skooch and January 2022 public acknowledgement are examined below.",
    [
      [
        "NickyBoi — 24 October",
        "Why Seraphine is Everything Wrong with Modern League of Legends"
      ],
      [
        "Skooch and NickyBoi — 14 November",
        "Can we talk about this? Seraphine"
      ],
      [
        "NickyBoi — 6 January",
        "6 January 2022: looking back at the hostility"
      ]
    ]
  ],
  [
    "skooch",
    "Skooch",
    "Skooch’s Seraphine Lore Misinformation",
    "Skooch’s Seraphine Misinformation: Selective Evidence and Influencer Amplification",
    "Examining Skooch’s Seraphine criticism, omitted Riot developer evidence, parasocial marketing arguments and documented amplification of NickyBoi’s narrative.",
    "Four videos trace the transition from commercial criticism to lore claims, reciprocal recommendations and direct collaboration. The initial marketing video is contextual evidence rather than lore misinformation.",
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
        "Can we talk about this? Seraphine"
      ]
    ]
  ],
  [
    "proguides",
    "ProGuides",
    "ProGuides’ Seraphine Lore Claims Examined",
    "ProGuides’ Seraphine Lore Analysis: Balanced Criticism and Omitted Evidence",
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
  return lines.slice(index+1,end).map(line=>line.replace(/^#{3,6}(?= )/, hashes=>'#'.repeat(Math.max(3,hashes.length-depth+2)))).join('\n').trim();
}
for(const [slug,name,title,h1,description,lead,sections] of config){
 const frontmatter = {layout:'../layouts/InfluencerLayout.astro',title, h1,description,name};
 const related=config.filter(x=>x[0]!==slug).map(x=>'- ['+x[1]+'](/seraphine-'+x[0]+'/)').join('\n');
 const body=sections.map(([prefix,heading])=>'## '+heading+'\n\n'+extract(prefix)).join('\n\n');
 const content='---\n'+Object.entries(frontmatter).map(([k,v])=>k+': '+JSON.stringify(v)).join('\n')+'\n---\n\n'+lead+'\n\n## Primary-source baseline\n\nRiot published [Champion Insights: Seraphine](https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/) on 12 October 2020, establishing empathy, Brackern song and the distinction between inability to rescue trapped souls and indifference. Compare the [original lore](/seraphine-original-lore/), [six biography revisions](/seraphine-lore-changes/) and [Brackern evidence](/seraphine-helped-brackern-skarner/). The following cross-examinations are drawn from the [full investigation](/seraphine-lore-misinformation-investigation/).\n\n'+body+'\n\n## Related influencer examinations\n\n'+related+'\n\n[Source register](/sources/) · [Full investigation](/seraphine-lore-misinformation-investigation/)\n';
 writeFileSync(new URL('seraphine-'+slug+'.md',root),content);
}
