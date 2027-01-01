/** Source-derived page content, reviewed against the current Confluence HUNTtheTRUTH report (26 Nov 2026). */
export type Section = {
  heading: string;
  image?: ResearchPage['featuredImage'];
  paragraphs?: string[];
  points?: string[];
  table?: { headers: string[]; rows: string[][] };
};
export type ResearchPage = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  featuredImage?: { src: string; alt: string; caption?: string };
  sections: Section[];
  references: Array<{ label: string; url: string }>;
  related: string[];
};

const insights = 'https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/';
const biography = 'https://universe.leagueoflegends.com/en_US/story/champion/seraphine/';
const riotArchive = 'https://www.leagueoflegends.com/en-us/news/tags/seraphine/';
const standing = 'https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/';
const voiceHistory = 'https://wiki.leagueoflegends.com/en-us/Seraphine/History';
const sidhu = 'https://twitter.com/JeevunSidhu/status/1321936795597066241';
const riotRedPosts = 'https://www.surrenderat20.net/2020/10/red-post-collection-client-cleanup.html';
const wikipedia = 'https://en.wikipedia.org/wiki/Seraphine_(League_of_Legends)';
const wikipediaTalk = 'https://en.wikipedia.org/wiki/Talk:Seraphine_(League_of_Legends)#h-Significant_problems_contaminating_SEO_over_6+_years.-20261120032500';

export const pages: ResearchPage[] = [
  {
    "slug": "seraphine-polarised-commentary",
    "title": "Seraphine — Selective Use of Riot’s Sources",
    "description": "A 21 October post criticised YouTubers for ignoring Riot’s blogs, but praised TBSkyen. Ares quoted it & cited no Riot source for his false Seraphine lore claim.",
    "eyebrow": "INFORMATION INTEGRITY · OCTOBER–DECEMBER 2026",
    "lead": "On 21 October 2026, a post challenging influencer misinformation about Seraphine also endorsed TBSkyen’s analysis. His 13 October 2020 video omitted Riot’s explanation of Seraphine’s empathy towards the Brackern.",
    "sections": [
      {"heading":"Six years later — October–December 2026","paragraphs":["<a href=\"/seraphine-lore-misinformation-six-years-later/\">Six-year lore misinformation chronology</a>: the October retrospective, November custom skin and FirstRespawn’s fair lore retelling with a false family-killing comment displaying 544 likes on 15 December 2026. Distinguish the influencer’s account from the comments and compare each exhibit with the original Riot sources."]},
      {
        "heading": "21 October 2026 — a defence of Seraphine and an endorsement of an influencer",
        "image": {
          "src": "/OSINT/seo/2026-12-04-october-discussion-engagement.webp",
          "alt": "Screenshot of October 21 X discussion criticising influencer research and endorsing T B Skyen; 414K views, 1.2K likes, 239 reposts and 117 replies.",
          "caption": "Supplied on 4 December 2026; device clock 08:27. Displayed engagement is a snapshot."
        },
        "paragraphs": [
          "The <a href=\"https://x.com/goldendoggyxx/status/2112944215269265494\" rel=\"nofollow\">original public post by @goldendoggyxx</a> criticises League YouTubers for enabling hostility and ignoring developer blogs. It also describes T B Skyen as the only League YouTuber to provide a fair and unbiased analysis.",
          "The screenshot shows 414K views, 1.2K likes, 239 reposts & 117 replies."
        ]
      },
      {
        "heading": "Cross-examination — the endorsement versus the timestamped audit",
        "paragraphs": [
          "The <a href=\"/seraphine-tbskyen/\">T B Skyen cross-examination</a> identifies specific claims in the 13 October 2020 video: at approximately 11:45–12:55, indifference is inferred from the original biography; at 18:08–18:29, the Skarner encounter line is reframed in terms of exploitation.",
          "Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine</a> was published on 12 October 2020. It explains the importance of song to the Brackern, Seraphine's empathy and her inability to rescue trapped souls. <a href=\"/skarner-dreamsong/\">DreamSONG (2016)</a> supplies the earlier narrative context of song, grief and the desire to be heard.",
          "The endorsement of the analysis does not resolve these source omissions. Supporting a character does not exempt a factual interpretation from the same scrutiny applied to critical commentary."
        ]
      },
      {
        "heading": "22 October — the opposing interpretation resurfaces",
        "paragraphs": [
          "The <a href=\"https://x.com/deicideares/status/2113284073640845328\" rel=\"nofollow\">22 October post by @deicideares</a> repeated the false narrative that Seraphine clashed with Skarner’s original lore. The <a href=\"/seraphine-deicideares/\">individual DeicideAres examination</a> quotes the public statements and compares engagement. The <a href=\"/october-2026-source-provenance/\">October case study</a> records the subsequent discussion, source offer and reported acknowledgement of a reference error.",
          "The 5 December 2026 screenshot now records 14K likes, 263.3K views, 545 reposts, 87 replies and 866 bookmarks for the esports commentary (07:48 device time). A separate December post linking the research displayed 133 views and paused promotion. These are different measures on different posts.",
          "On 31 December 2026, the <a href=\"/OSINT/gemini/deicideares-seraphine-2026-12-31/2026-12-31-google-deicideares-seraphine-first-result-and-ai-overview-01.webp\">first result for <code>deicideares seraphine</code></a> was Seraphine Lore’s fact-check. <a href=\"/seraphine-gemini/#google-ai-cites-our-deicideares-investigation\">Google’s AI Overview</a> cited the profile and investigation under the same answer."
        ]
      },
      {
        "heading": "Finding — the same standard for both sides",
        "paragraphs": [
          "The supplied screenshot does not show the later agreement or account blocks described in the correspondence record.",
          "See the <a href=\"/seraphine-misogyny/\">player harassment evidence</a> and the <a href=\"/seraphine-ai-misinformation/\">AI misinformation investigation</a>.",
          "The 21 October post criticised YouTubers for ignoring Riot’s developer blogs, yet endorsed TBSkyen’s analysis as fair and unbiased. At 11:45–12:55 on 13 October 2020, TBSkyen portrayed Seraphine as indifferent to the trapped souls. He omitted a key point from Riot’s 12 October Champion Insights article. Seraphine cared about the trapped souls even though she could not rescue them."
        ]
      }
    ],
    "references": [
      {
        "label": "21 October 2026 — renewed X discussion",
        "url": "https://x.com/goldendoggyxx/status/2112944215269265494"
      },
      {
        "label": "22 October 2026 — esports commentary",
        "url": "https://x.com/deicideares/status/2113284073640845328"
      },
      {
        "label": "T B Skyen — timestamped cross-examination",
        "url": "https://seraphine-lore.github.io/seraphine-tbskyen/"
      },
      {
        "label": "Riot — Champion Insights: Seraphine",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "October 2026 — source provenance and correction visibility",
        "url": "https://seraphine-lore.github.io/october-2026-source-provenance/"
      }
    ],
    "related": [
      "seraphine-misogyny",
      "seraphine-ai-misinformation",
      "seraphine-original-lore"
    ]
  },
  {
    "slug": "seraphine-gore",
    "title": "Seraphine Gore Edits and @seradotwav: Examining the Evidence",
    "description": "Examining reports of graphic edits of Seraphine's social media artwork alongside documented hostile replies, the 2020 campaign and evidence of gendered player harassment.",
    "eyebrow": "COMMUNITY CONSEQUENCES · EVIDENCE REVIEW · 2020–2026",
    "lead": "Reports of graphic edits of Seraphine's @seradotwav artwork raise a separate question from criticism of Riot Games' marketing and lore. Contemporary reports document hostile replies. The separate claim concerns edits depicting gore.",
    "sections": [
      {
        "heading": "June–October 2020 — the original social media campaign",
        "paragraphs": [
          "Riot introduced the fictional musician through @seradotwav on Twitter and Instagram in June 2020. In <a href=\"https://www.engadget.com/kda-all-out-ep-release-riot-games-seraphine-ar-social-media-interview-160055260.html\">Engadget's account of the K/DA campaign</a>, the creative team described using social media to establish the character's persona and involve the audience.",
          "Riot's <a href=\"https://www.leagueoflegends.com/en-gb/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine</a>, published on 12 October 2020, explicitly distinguished the K/DA persona from the Runeterra champion and explained the latter's empathy and ability to hear the Brackern. Criticism of either fictional portrayal should not be conflated with hostility towards the people who enjoy it."
        ]
      },
      {
        "heading": "November 2020 — contemporary evidence of hostile meme replies",
        "paragraphs": [
          "On 10 November 2020, a contemporary commentary by Aerin Cho, <a href=\"https://aerinie.substack.com/p/how-riots-most-bizarre-marketing-campaign-was-almost-great-90fd0629a764\">How Riot’s most bizarre marketing campaign was almost great</a>, reported that Seraphine's posts had received repeated Amharic Curse memes. This is evidence that hostile meme responses were being discussed at the time, rather than only in retrospective accounts.",
          "A <a href=\"https://www.reddit.com/r/leagueoflegends/comments/jpbxny/\">6 November 2020 Reddit thread</a> reproduces a statement attributed to the writer of the social media campaign asking readers not to harass its staff or fans. The reproduction is secondary evidence; it should not be treated as independently authenticated original correspondence.",
          "Neither source establishes that particular @seradotwav photographs were altered into gore edits or how frequently such edits were circulated."
        ]
      },
      {
        "heading": "The specific allegation — graphic edits of @seradotwav",
        "paragraphs": [
          "The investigation has received a report that graphic edits of the account's artwork circulated. The material examined so far contains no authenticated original example, dated reply permalink or archived copy establishing this claim.",
          "A hostile meme, an original horror illustration, a graphic alteration of an official image and a direct abusive reply are different evidence categories. A finding about one does not establish the others. The prevalence, dates, authorship and distribution of the reported edits remain undetermined."
        ]
      },
      {
        "heading": "2026 — related evidence, not proof of the historical allegation",
        "paragraphs": [
          "The <a href=\"/seraphine-it-that-sings-skarner-custom-skin/\">November 2026 Skarner custom-skin case study</a> records the later artwork and its engagement separately from the 2020 @seradotwav material.",
          "The <a href=\"/seraphine-misogyny/\">misogyny investigation</a> and its <a href=\"/OSINT/misogyny-player-abuse/misogyny-manifest.json\">provenance manifest</a> catalogue reported gendered insults and accounts of player harassment. They provide context for the human consequences under investigation, not proof that a particular artwork caused a particular incident."
        ]
      },
      {
        "heading": "Evidence required to establish the claim",
        "points": [
          "A dated original post or archived reply showing that an edit was circulated in connection with @seradotwav.",
          "Identification of the underlying official image, where available, to distinguish an edit from unrelated fan artwork.",
          "A record of the posting context and any independently retrievable engagement figures, with the capture date.",
          "Non-graphic descriptions and provenance records are sufficient for the public article; graphic material need not be republished."
        ]
      },
      {
        "heading": "Finding — criticism of fiction versus treatment of real players",
        "paragraphs": [
          "Contemporary reporting establishes that the marketing campaign attracted hostile responses. The project's separate records describe gendered language and reported harassment of players. The narrower claim concerning graphic @seradotwav edits remains unverified.",
          "You do not have to like Seraphine, Riot's marketing or the original lore to recognise that real players deserve to enjoy a game without harassment."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot Games — Champion Insights: Seraphine, 12 October 2020",
        "url": "https://www.leagueoflegends.com/en-gb/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Engadget — How virtual band K/DA launched an EP in a pandemic",
        "url": "https://www.engadget.com/kda-all-out-ep-release-riot-games-seraphine-ar-social-media-interview-160055260.html"
      },
      {
        "label": "Aerin Cho — How Riot’s most bizarre marketing campaign was almost great, 10 November 2020",
        "url": "https://aerinie.substack.com/p/how-riots-most-bizarre-marketing-campaign-was-almost-great-90fd0629a764"
      },
      {
        "label": "6 November 2020 — Reddit reproduction of campaign writer statement",
        "url": "https://www.reddit.com/r/leagueoflegends/comments/jpbxny/"
      },
      {
        "label": "Project OSINT — misogyny evidence register",
        "url": "https://github.com/seraphine-lore/seraphine-lore.github.io/blob/main/public/OSINT/misogyny-player-abuse/misogyny-manifest.json"
      }
    ],
    "related": [
      "seraphine-misogyny",
      "seraphine-it-that-sings-skarner-custom-skin",
      "seraphine-marketing-controversy",
      "seraphine-original-lore"
    ]
  },
  {
  "slug": "seraphine-misogyny",
  "title": "Seraphine Misogyny: Sexism, Gendered Abuse and Player Harassment (2020–2026)",
  "description": "Six years of Seraphine misogyny, sexual harassment of real players, ~8.53M sampled YouTube views and recurring 2026 horror imagery and lore misinformation.",
  "eyebrow": "COMMUNITY CONSEQUENCES · MISOGYNY · 2020–2026",
  "lead": "<strong>SIX YEARS OF MISOGYNY. REAL, SENTIENT FEMALE PLAYERS. REAL CONSEQUENCES.</strong> <a href=\"https://www.bbc.com/news/technology-59809774\">BBC News — Riot Games' discrimination settlement (2021)</a>. Seraphine represents ONE optional, feminine champion — just <strong>0.658% of the launch-era roster (1 of 152)</strong>. Yet her 2020 controversy generated <strong>5,739,260 sampled YouTube views (12 videos)</strong>, compared with <strong>912,333 views (14 videos)</strong> for an ENTIRE standalone Riot Games product, 2XKO, reaching the end of active development: <strong>6.29× as many views</strong>. The expanded <a href=\"/seraphine-youtube/\">18-video investigation</a> records ~8,526,925 cumulative views across six influencers. In October 2026, renewed X discussions displayed 414,000 and 263,300 views. The 2021 horror artwork (29.2K Reddit score; 915 comments) became a principal reference for the November 2026 custom skin, whose promotion received 115,907 X views and 4,710 Instagram shares. Beneath FirstRespawn's fair retelling of Riot's official biography, a false accusation about Skarner's family received 544 likes in December 2026. The <a href=\"/seraphine-player-abuse/\">player abuse register</a> documents sexual harassment, misogyny, bullying and gameplay disruption. <strong>WHAT DOES A WOMAN PLAYING SERAPHINE HAVE TO DO WITH RIOT'S NARRATIVE QA FAILURE?</strong>",
  "sections": [
    {
      "heading": "Six years later — attention farming, horror imagery and recurring misinformation",
      "paragraphs": [
        "<strong>ATTENTION FARMING — <a href=\"/seraphine-vs-2xko/\">Seraphine vs 2XKO</a>:</strong> 5,739,260 views across 12 videos about Seraphine's 2020 controversy versus 912,333 views across 14 videos about the end of active development of an entire standalone game. One optional champion, 0.658% of the launch-era roster; 6.29× as many sampled views, recorded 29 November 2026. The older Seraphine sample has had longer to accumulate views.",
        "<strong>OCTOBER 2026 — X controversy revival:</strong> <a href=\"/october-2026-source-provenance/\">The 21 October discussion</a>, which criticised misinformation and endorsed T B Skyen's analysis, displayed 414,000 views and 1,200 likes on 4 December. The 22 October post displayed 263,300 views and 14,000 likes on 5 December, with 545 reposts, 87 replies and 866 bookmarks. The <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">11 October retrospective</a> reused historical influencer clips and Reddit interpretations and displayed approximately 61,000 views and 1,300 likes on 29 November.",
        "<strong>HORROR IMAGERY & DISMEMBERMENT:</strong> The <a href=\"/seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin/\">June 2021 artwork</a> displayed a 29.2K Reddit score, 915 comments, five crossposts and 38 views in the preceding seven days at the 2 December 2026 capture. Five years and five months after publication, the <a href=\"/seraphine-it-that-sings-skarner-custom-skin/\">12 November 2026 custom skin</a> revived its imagery. The creator identified the earlier artwork as a principal reference on 16 November. The custom-skin Reddit post displayed a +517 score and 38 comments on 2 December. Would <a href=\"/mrtalkingtree/\">MrTalkingTree’s “Seraphine is so pretty” joke</a> have worked with a male champion?",
        "<strong>CROSS-PLATFORM PROMOTION:</strong> The 23 November X showcase displayed 115,907 views, 1,453 likes, 113 reposts, 21 quotes and 15 replies at the 2 December snapshot. Its Instagram showcase displayed 3,262 likes, 62 comments, 95 reposts, 4,710 shares and 340 saves on the same date. <a href=\"/OSINT/community-culture/manifest.json\">Archived engagement evidence</a>.",
        "<strong>FAKE NEWS — DECEMBER 2026:</strong> <a href=\"/firstrespawn-what-if-you-were-born-as-seraphine/\">FirstRespawn's 25 November lore video</a> fairly retold Riot's official biography. At the 15 December capture, it displayed 7,600 likes, 72 comments, 319 reposts and 1,830 shares. The prominently displayed comment repeating the false accusation <q><span data-nosnippet=\"\">Seraphine killed Skarner's family</span></q> received <strong>544 likes</strong>. <a href=\"/clan-ferros-genocide/\">Clan Ferros harvested Brackern crystals</a> generations before Seraphine was even born; the original Skarner biography identifies human crystal thieves as the attackers.",
        "25 December 2026 — Google displayed a Belle Delphine–Seraphine composite with surprised Pikachu directly beneath Riot’s official biography. The search was simply <a href=\"/seraphine-gemini/\">“seraphine lore”</a>.",
        "<strong>ARGUMENTUM AD POPULUM. CONFIRMATION BIAS. NEGATIVE BANDWAGON FARMING.</strong> The engagement figures document the visibility of the controversy and its persistence. The dated player accounts below document the real consequences: sexual harassment, gendered insults and gameplay disruption."
      ]
    },
    {
      "heading": "October 2020 — misogynistic language before playable release",
      "paragraphs": [
        "On 13 October 2020, a <a href=\"https://www.reddit.com/r/SeraphineMains/comments/ja3el8/\">SeraphineMains discussion</a> objected to comments describing Seraphine as an <q><span data-nosnippet=\"\">egirl champion</span></q> and a <q><span data-nosnippet=\"\">braindead female champion</span></q>. These examples were reported before her 29 October playable release.",
        "On 23 October 2020, a <a href=\"https://www.reddit.com/r/SkarnerMains/comments/jgw7q8/\">SkarnerMains discussion</a> explicitly objected to misogynistic language in posts supporting Skarner: <q>I’m really sick and tired of the misogynistic language in so many of the support posts.</q> The indexed discussion also contains an instance of the sexualised insult <q><span data-nosnippet=\"\">e-thot</span></q>. The objection is important evidence of contemporary opposition within the Skarner community itself.",
        "On 30 October 2020, a <a href=\"https://www.reddit.com/r/SeraphineMains/comments/jl4et7/\">SeraphineMains player account</a> reported champion-select bans and verbal harassment, with the discussion also identifying gendered language. Thus objections to sexism and reports of player harassment were present during the original release period, rather than arising only retrospectively."
      ]
    },
    {
      "heading": "2022–2025 — gendered abuse directed at real players",
      "table": {
        "headers": [
          "Date",
          "Public evidence",
          "Classification"
        ],
        "rows": [
          [
            "28 November 2022",
            "A SeraphineMains discussion identifies misogynistic undertones in hostility towards Seraphine and her players.",
            "Community discussion — MISOGYNY"
          ],
          [
            "21 July 2025",
            "A player identifying himself as male reports sexist remarks invoking menstruation, women’s ability to play games and women’s supposed mental capacity.",
            "First-hand reported in-game abuse"
          ],
          [
            "26 December 2025",
            "A player reports being told that women should not play video games or should be confined to support, alongside sexuality-related insults and gameplay disruption.",
            "First-hand reported in-game abuse"
          ]
        ]
      },
      "points": [
        "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/z6lvuy/\">28 November 2022 — SeraphineMains: Seraphine hate has misogynistic undertones</a>",
        "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1m5ro9v/\">21 July 2025 — SeraphineMains: The way you get treated playing Sera is crazy</a>",
        "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1pvy3d7/\">26 December 2025 — SeraphineMains: player harassment and sexism</a>"
      ],
      "paragraphs": [
        "The July 2025 account demonstrates that sexist abuse based on a champion choice can also target players who are not women. The December 2025 account distinguishes gender-based exclusion from ordinary disagreement about role selection or performance. These are public first-hand reports, not independently retrieved game-chat logs."
      ]
    },
    {
      "heading": "Late November 2026 — sexualised insult in SkarnerMains",
      "image": {
        "src": "/OSINT/misogyny-player-abuse/2026-12-18-reddit-as-a-sona-main-i-have-to-stand-with-the-skarners-main-community-to-silence-the-e-thot.png",
        "alt": "Reddit screenshot of a SkarnerMains post calling Seraphine an e-thot, with a meme reading silence, capitalist, and a reply referring to Dreamsong.",
        "caption": "Captured 1 December 2026 at 08:29 (device display; UTC+7 context). The post was marked 19 hours old and displayed a net score of 3. Original attachment: 1000294567.png (WebP bytes); converted to PNG for the repository."
      },
      "paragraphs": [
        "The supplied screenshot records a public SkarnerMains post titled <q><span data-nosnippet=\"\">As a Sona main i have to stand with the Skarners main community to silence the e-thot</span></q>. Its meme reads <q><span data-nosnippet=\"\">silence, capitalist</span></q> and depicts an attack on Seraphine. The title combines commercial criticism with a sexualised, gendered insult.",
        "The visible reply invokes Skarner’s Dreamsong and Seraphine’s ability to listen. The screenshot is direct evidence of the displayed post and reply, not evidence of a specific incident of in-game player harassment. The relative age indicates approximately 30 November 2026; the exact original timestamp and live post were not independently retrieved.",
        "<a href=\"https://www.reddit.com/r/SkarnerMains/s/RMLnQtxAzL\">Original Reddit share link</a> · <a href=\"/OSINT/misogyny-player-abuse/misogyny-manifest.json\">Screenshot provenance manifest</a>."
      ]
    },
    {
      "heading": "Six years of recurring gendered language",
      "paragraphs": [
        "The October 2020 SkarnerMains discussion and the late November 2026 screenshot both document the use of the same sexualised insult in discussions surrounding Seraphine. Their separation by six years establishes recurrence across the investigation period; the intermediate player accounts show how gendered stereotypes can extend from discussion of a fictional character to treatment of real players.",
        "These records establish specific examples of misogynistic language and reported abuse. They do not measure its prevalence throughout League of Legends, establish the motives of every critic, or imply that all members of any champion community endorse it."
      ]
    },
    {
      "heading": "Product criticism versus misogyny",
      "paragraphs": [
        "Criticism of the premium skin, K/DA campaign, gameplay similarities or Riot’s narrative QA is distinct from attacking femininity, using sexualised insults, or excluding women from particular gameplay roles. The former can be evaluated as product feedback; the latter concerns discriminatory community behaviour and player experience.",
        "The original story’s warning about unchecked hatred supplies a thematic contrast to the real-world hostility. See <a href=\"/skarner-dreamsong/\">Dreamsong</a>, <a href=\"/seraphine-lore-changes/\">the six biography revisions</a> and <a href=\"/seraphine-player-harassment/\">the player harassment evidence register</a>. The investigation documents conduct, not a reason to target individuals or communities."
      ]
    }
  ],
  "references": [
    {
      "label": "13 October 2020 — SeraphineMains: Sexism?",
      "url": "https://www.reddit.com/r/SeraphineMains/comments/ja3el8/"
    },
    {
      "label": "23 October 2020 — SkarnerMains: objection to misogynistic language in support posts",
      "url": "https://www.reddit.com/r/SkarnerMains/comments/jgw7q8/"
    },
    {
      "label": "30 October 2020 — SeraphineMains: Harassment?",
      "url": "https://www.reddit.com/r/SeraphineMains/comments/jl4et7/"
    },
    {
      "label": "28 November 2022 — SeraphineMains: Seraphine hate has misogynistic undertones",
      "url": "https://www.reddit.com/r/SeraphineMains/comments/z6lvuy/"
    },
    {
      "label": "21 July 2025 — SeraphineMains: The way you get treated playing Sera is crazy",
      "url": "https://www.reddit.com/r/SeraphineMains/comments/1m5ro9v/"
    },
    {
      "label": "26 December 2025 — SeraphineMains: player harassment and sexism",
      "url": "https://www.reddit.com/r/SeraphineMains/comments/1pvy3d7/"
    },
    {
      "label": "Late November 2026 — SkarnerMains post (captured 1 December)",
      "url": "https://www.reddit.com/r/SkarnerMains/s/RMLnQtxAzL"
    },
    {
      "label": "Screenshot provenance and upload register",
      "url": "/OSINT/misogyny-player-abuse/misogyny-manifest.json"
    },
    {
      "label": "Riot — Champion Insights: Seraphine (12 October 2020)",
      "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
    }
  ],
  "related": [
    "seraphine-player-harassment",
    "seraphine-controversy",
    "seraphine-misinformation",
    "seraphine-it-that-sings-skarner-custom-skin",
    "skarner-dreamsong",
    "seraphine-lore-changes",
    "sources"
  ]
},
  {
    "slug": "seraphine-ai-misinformation",
    "title": "Seraphine AI Misinformation: Google AI Overviews and Claude Evidence",
    "description": "Dated evidence of Google AI Overview source attribution and Claude’s acknowledgement of inaccurate Seraphine lore claims, compared with Riot’s original sources.",
    "eyebrow": "AI AND SEARCH PROVENANCE · NOVEMBER 2026",
    "lead": "Six years after Riot published Champion Insights, Google’s AI Overview cited influencer videos. Claude acknowledged that it had repeated a secondary interpretation as fact. Compare the screenshots with Riot’s original wording.",
    "featuredImage": {
      "src": "/OSINT/LLM/2026-11-29-claude-seraphine-youtube-video-contamination.png",
      "alt": "Claude acknowledges repeating secondary framing as fact in a Seraphine lore conversation.",
      "caption": "Claude, 29 November 2026 — acknowledgement of inaccurate source framing."
    },
    "sections": [
      {"heading":"Six years later — October–December 2026","paragraphs":["<a href=\"/seraphine-lore-misinformation-six-years-later/\">Six-year lore misinformation chronology</a>: the October retrospective, November custom skin and FirstRespawn’s fair lore retelling with a false family-killing comment displaying 544 likes on 15 December 2026. Distinguish the influencer’s account from the comments and compare each exhibit with the original Riot sources."]},
      {
        "heading": "AI evidence index",
        "table": {
          "headers": [
            "Record",
            "Date",
            "Evidence"
          ],
          "rows": [
            [
              "Google Search and AI Overviews",
              "26 November 2026",
              "Four search queries; source attribution and search visibility"
            ],
            [
              "Claude",
              "29 November 2026",
              "Acknowledgement of two inaccurate factual representations"
            ],
            [
              "Google AI Overview — craisze seraphine",
              "31 December 2026",
              "Citation of the Craisze fact-check and its corrections to the biography and personal-gain claims"
            ],
            [
              "Google AI Overview — deicideares seraphine",
              "31 December 2026",
              "Google ranked the investigation first and cited both Seraphine Lore pages in its correction of the old-lore claim."
            ]
          ]
        },
        "paragraphs": [
          "<a href=\"#section-2\">Google — four query captures</a> · <a href=\"#section-4\">Claude — recorded self-correction</a> · <a href=\"#section-5\">Primary-source comparison</a>",
          "<a href=\"/seraphine-gemini/#google-ai-cites-our-craisze-investigation\">31 December — Google cites Seraphine Lore’s corrections to Craisze’s retrospective</a>.",
          "<a href=\"/seraphine-gemini/#google-ai-cites-our-deicideares-investigation\">DeicideAres — the DreamSONG correction, both Google citations and the chronology error in “The Aftermath”</a>."
        ]
      },
      {
        "heading": "Google Search and AI Overviews — four query records",
        "paragraphs": [
          "The 26 November 2026 search captures in Singapore document the sources presented to users investigating Seraphine's historical lore."
        ],
        "table": {
          "headers": [
            "Query",
            "Observed findings"
          ],
          "rows": [
            [
              "seraphine lore",
              "Riot's official biography ranked prominently, alongside community wikis and Reddit. The AI Overview incorporated both primary and secondary material."
            ],
            [
              "seraphine skarner",
              "A Reddit discussion dating approximately to 2023 appeared as the first organic result in the 26 November 2026 capture. Google's AI Overview displayed T B Skyen among its source attributions, while his October 2020 video appeared prominently."
            ],
            [
              "seraphine original lore",
              "Despite explicitly requesting historical lore, the AI Overview presented T B Skyen and Necrit as cited sources when explaining the original Brackern controversy."
            ],
            [
              "why is seraphine controversial",
              "The AI Overview combined several distinct controversies and drew prominently on Reddit. Its additional supporting-source cards included T B Skyen's 13 October 2020 commentary."
            ]
          ]
        }
      },
      {
        "heading": "Source attribution — influencer commentary versus Riot",
        "paragraphs": [
          "Riot’s <a href=\"/primary-source-archive/#archive-champion-insights\">Champion Insights (12 October 2020)</a> establishes empathy, Brackern song and the distinction between inability to rescue and indifference. The article was not visibly identified in the four captured search results.",
          "TBSkyen and Necrit appeared in relevant AI Overview source displays. <a href=\"/seraphine-tbskyen/\">TBSkyen’s October 2020 commentary</a> followed Riot’s developer article by one day. <a href=\"/seraphine-necrit/\">Necrit’s video examinations</a> document the partial revision comparison and its omissions.",
          "The records identify search visibility and displayed source attribution."
        ]
      },
      {
        "heading": "Claude — recorded acknowledgement, 29 November 2026",
        "paragraphs": [
          "Device-displayed time: 23:15. Original file: 1000293688.png.",
          "<q>I called \"her stage is powered by Brackern souls\" a checkable fact when it wasn't Riot's wording. I relayed a wiki editor's unsourced \"ignorant rather than complicit\" line as if it settled something. Both times you caught it with primary sources. That's the contamination problem your investigation documents, and I'm an example of it.</q>",
          "Claude also stated: <q>My training data is full of the 2020 framing, and it showed in this conversation.</q> The training-data statement is the model’s own explanation; the screenshot records the acknowledgement.",
          "<a href=\"/seraphine-claude/\">Dedicated Claude evidence index</a> — the 29 November acknowledgement and nine 2 December exhibits."
        ]
      },
      {
        "heading": "Primary-source comparison — two acknowledged errors",
        "table": {
          "headers": [
            "Secondary framing",
            "Contemporary evidence"
          ],
          "rows": [
            [
              "Stage powered by Brackern souls",
              "Champion Insights establishes the Brackern connection and Seraphine’s ability to hear them; the original dialogue expresses remembrance through an elegy."
            ],
            [
              "Ignorant rather than complicit",
              "Sidhu’s 29 October clarification establishes the distinction between player knowledge and her understanding, alongside her intended advocacy."
            ]
          ]
        },
        "paragraphs": [
          "<a href=\"/primary-source-archive/#archive-original-voice\">Original elegy dialogue</a> · <a href=\"/primary-source-archive/#archive-sidhu\">Sidhu’s clarification</a> · <a href=\"/seraphine-lore-changes/#biography-revision-viewer\">All six biography revisions</a>"
        ]
      },
      {
        "heading": "Six years of source dependency",
        "paragraphs": [
          "Earlier influencer claims and wiki interpretations recur in later search and AI presentations. The October 2026 Craisze retrospective provides a separate example of reuse of historical influencer clips and Reddit posts.",
          "<a href=\"/seraphine-misinformation/\">Six-year misinformation propagation</a> · <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze retrospective examination</a> · <a href=\"/seraphine-lore-misinformation-investigation/\">Full investigation</a>"
        ]
      },
      {
        "heading": "MAJOR FINDING — Google AI / Gemini: source retrieval and location privacy",
        "paragraphs": [
          "Google AI / Gemini repeatedly engaged in gaslighting despite retrieving pages from this investigation and receiving corrective evidence. Google AI also displayed the location without permission.",
          "<a href=\"https://share.google/aimode/0BDNv2yzrcPUD2Ir3\">Public conversation evidence</a> · <a href=\"/OSINT/seo/2026-12-06-google-ai-shared-conversation.md\">OSINT provenance record</a>. The three share links open the same Google AI conversation.",
          "12 December 2026 — <a href=\"/seraphine-gemini/\">Gemini conversation evidence index</a> records a new source-framing correction and feedback acknowledgement, with ten original screenshots in the <a href=\"/OSINT/gemini/2026-12-12/record.md\">dated OSINT register</a>.",
          "25 December 2026 — <a href=\"/seraphine-gemini/\">Google’s AI Overview for “seraphine lore”</a> repeated the hypocrisy accusation, omitted how Seraphine helped the Brackern by singing their elegy to spread awareness and recommended Necrit’s comparison despite four of the six biography revisions (67%) being omitted, including the one about the crystal’s elegy."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Champion Insights: Seraphine",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Jeevun Sidhu — 29 October 2020 clarification",
        "url": "https://twitter.com/JeevunSidhu/status/1321936795597066241"
      },
      {
        "label": "Historical primary-source archive",
        "url": "/primary-source-archive/"
      },
      {
        "label": "Original Google and Claude evidence in the investigation",
        "url": "/seraphine-lore-misinformation-investigation/"
      }
    ],
    "related": [
      "seraphine-misinformation",
      "seraphine-lore-changes",
      "seraphine-original-lore",
      "sources"
    ]
  },
  {
    slug: 'seraphine-reddit-shadowban',
    title: 'Reddit Shadowban Case Study: Seraphine Lore Corrections and Removed Posts (2026)',
    description: 'A dated OSINT case study of recurring Reddit account restrictions, removed posts, contributor history and evidence-based Seraphine lore corrections in November–December 2026.',
    eyebrow: 'PLATFORM VISIBILITY · NOVEMBER–DECEMBER 2026',
    lead: "A community contributor, Wombat_7379, inspected the Reddit profile using a third-party service and reported finding no apparent spam: <q>Edit: so I pulled your profile on a 3rd party site and I’m not seeing anything at all in your content that looks spammy.</q> <a href=\"https://www.reddit.com/r/ShadowBan/s/azkMYym2Cg\">Read the original r/ShadowBan discussion</a>. The moderation log records two account restrictions in November 2026, despite a High Contributor Quality Score and prior community engagement. The restrictions interrupted dissemination of source-based corrections.",
    featuredImage: {"src":"/OSINT/reddit-shadowban/2026-11-29-reddit-community-profile-inspection.png","alt":"Wombat_7379’s third-party profile inspection reporting no apparent spam.","caption":"Featured evidence — Wombat_7379’s profile inspection in the original r/ShadowBan discussion. Original attachment 1000293697.png."},
    sections: [
      {
        "heading": "2 December 2026 — r/SeraphineMains DreamSONG post removed",
        "paragraphs": [
          "At 01:03 on 2 December 2026 (device time, UTC+7 context), the r/SeraphineMains post <q>Product Engineer \"Skarner\" reads and loves DreamSONG 2016. I wish someone could HEAR it.</q> displayed a red Removed indicator, an age of 13 hours and the Top Contributor flair.",
          "This records a third subreddit displaying a removal indicator for the same-titled DreamSONG post, following the r/SkarnerMains and r/loreofleague captures of 1 December 2026. The embedded 10:29 screenshot again shows the earlier gendered-insult meme at a displayed score of five and two comments.",
          "The moderation log records that r/SeraphineMains moderators did not remove the post. This capture does not contain a moderator statement or identify the removal mechanism. The earlier r/loreofleague moderator denial is separately documented below.",
          "Original file: 1000295161.png. <a href=\"/OSINT/reddit-moderation/manifest.json\">Screenshot provenance manifest</a>."
        ],
        "image": {
          "src": "/OSINT/reddit-moderation/seraphinemains-dreamsong-2016-post-removed.png",
          "alt": "r/SeraphineMains DreamSONG post with red Removed indicator, age 13h, and Top Contributor flair.",
          "caption": "r/SeraphineMains · 2 December 2026, 01:03 (device time) · 13h displayed age · original 1000295161.png."
        }
      },
      {
        "heading": "1 December 2026 — r/SeraphineMains discussion preserved before removal",
        "paragraphs": [
          "Eight overlapping screenshots record the r/SeraphineMains discussion at 23:42 on 1 December 2026 (device time, UTC+7 context), before the removal indicator captured at 01:03 on 2 December. The first screenshot shows a displayed post score of 9, 12 comments and 2.2k views. The captures preserve the visible discussion, not a complete export of every comment or the entire original post body.",
          "The discussion includes an embedded community anti-harassment message, evidence of a wiki edit acknowledgement, earlier moderation correspondence, and a misunderstanding of fictional fan artwork. A commenter initially interpreted the image as celebrating harm to Seraphine; after the reply explained the intended protective interpretation, the commenter apologised and explained their prior expectation.",
          "The archived discussion does not establish a reason for the later removal. The eight captures are registered in their supplied order; the subsequent removal capture has its own finding above. The original filenames and recorded observations are retained below; the eight screenshot files are not currently present in the public archive.",
          "<a href=\"/OSINT/reddit-moderation/manifest.json\">Screenshot provenance manifest</a> — original filenames, source and converted SHA-256 hashes, dimensions and upload status."
        ],
        "table": {
          "headers": [
            "Capture",
            "Original filename",
            "Visible content"
          ],
          "rows": [
            [
              "01 — Post engagement and evidence preservation",
              "1000295138.png",
              "Displayed score 9, 12 comments and 2.2k views. The OP states an intention to preserve evidence and attaches a SkarnerMains modmail screenshot."
            ],
            [
              "02 — Earlier post removal and modmail",
              "1000295139.png",
              "Embedded capture of an earlier SkarnerMains post with a moderator-removal notice and 507 views, followed by an embedded modmail capture. The OP identifies the commentary as satire."
            ],
            [
              "03 — Wiki edit acknowledgement and community response",
              "1000295140.png",
              "OP attaches a League of Legends Wiki edit-thanks notification referencing Dreamsong, Rayla Heide, Champion Insights, six biography revisions, voice-over and Standing Room Only. A commenter questions the persistence of hostility after the retcons."
            ],
            [
              "04 — Discussion of lore and removals",
              "1000295141.png",
              "OP discusses earlier removals, the custom skin, wiki corrections and the findings on misogyny; includes aggressive fictional revenge language. These are the OP's statements, not independent findings."
            ],
            [
              "05 — Community anti-harassment message",
              "1000295142.png",
              "Embedded graphic attributed to the Seraphine Mains mod team urges members not to threaten, harass or witch-hunt Riot employees, or send death threats. OP reports personal experience of sexist harassment in their household and discusses their prior interview request."
            ],
            [
              "06 — Artwork and initial response",
              "1000295143.png",
              "Shows fictional revenge artwork featuring crimson Skarner and fallen Seraphine, followed by a commenter who interprets the image as celebrating harm to Seraphine."
            ],
            [
              "07 — Artwork clarification and apology",
              "1000295144.png",
              "The OP explains that the artwork represents Skarner acting on Seraphine's behalf, promises to update the image and states support for her. The commenter apologises, explains their expectation based on other Skarner–Seraphine images and discusses concerns about neglect of the character."
            ],
            [
              "08 — Satire and account visibility discussion",
              "1000295145.png",
              "Further OP commentary uses game references and aggressive metaphorical language, then discusses prior account restrictions and thanks Wombat_7379 and the loreofleague moderators. The screenshot preserves context rather than establishing why any removal occurred."
            ]
          ]
        }
      },
      {
        "heading": "1 December 2026 — unrelated Indonesia holiday post removed",
        "paragraphs": [
          "At 17:15 on 1 December 2026 (device time, UTC+7 context), a direct-message capture with community contributor Wombat_7379 records a further removal incident outside the lore investigation. The embedded 17:14 screenshot shows the r/indonesia post <q>Terima Kasih Indonesia. 10 times + here, never boring.</q> with a red Removed indicator and a displayed age of one minute, alongside a notification that media processing had completed.",
          "The post expresses appreciation for Indonesia and describes a holiday there. Its subject differs materially from the DreamSONG correction posts removed earlier that day. The accompanying message also states that a separate account-help post asking about Premium messaging and posting limits was removed by filters; the notification for that separate incident is not visible in this capture.",
          "The message asks Wombat_7379 to check the account again, who previously reported finding no apparent spam in the profile. No response to this new request is shown. The capture establishes another post-level removal across unrelated subject matter; it does not identify the technical trigger, confirm a new account-level shadowban, or establish deliberate targeting of the investigation.",
          "Privacy-cropped source file: 1000294721.jpg. <a href=\"/OSINT/reddit-moderation/manifest.json\">Screenshot provenance manifest</a>."
        ],
        "image": {
          "src": "/OSINT/reddit-moderation/indonesia-holiday-post-removed-wombat-7379-chat.png",
          "alt": "Direct-message capture showing an Indonesia holiday appreciation post marked Removed at one minute old and a request for another account inspection.",
          "caption": "r/indonesia · embedded screenshot 17:14 · enclosing conversation captured 1 December 2026, 17:15 (device time) · privacy-cropped source 1000294721.jpg."
        }
      },
      {
  "heading": "1 December 2026 — further subreddit moderation and removal evidence",
  "paragraphs": [
    "Five captures from 1 December 2026, following the earlier reported account restoration, document separate post-level removal indicators in r/SkarnerMains and r/loreofleague and subsequent requests for explanations. Both posts carry the title <q>Product Engineer \"Skarner\" reads and loves DreamSONG 2016. I wish someone could HEAR it.</q> and reproduce a screenshot of the gendered-insult post examined in the <a href=\"/seraphine-misogyny/\">misogyny evidence register</a>.",
    "At 11:15, the r/SkarnerMains post was displayed as five minutes old and the r/loreofleague post as 43 minutes old. Both displayed a red removal indicator. The latter displayed 258 views. The embedded 10:29 screenshot showed the earlier <a href=\"https://www.reddit.com/r/SkarnerMains/s/RMLnQtxAzL\">SkarnerMains meme</a> at a displayed score of five and two comments. This is a captured contrast in post visibility, not proof of the reason or mechanism of removal.",
    "The messages asked both communities which rules applied and offered to tailor the posts. No moderator reply is visible in the initial 11:16 captures. A subsequent 11:20 capture records the r/loreofleague moderator’s denial of removing the post and apparent attribution to Reddit. The precise trigger remains undetermined. These post-level events are logged separately from the prior account-level restrictions.",
    "<a href=\"/OSINT/reddit-moderation/manifest.json\">Moderation screenshot provenance manifest</a>."
  ],
  "table": {
    "headers": [
      "Community",
      "Capture",
      "Evidence"
    ],
    "rows": [
      [
        "r/SkarnerMains",
        "1000294584.png · 11:15",
        "Profile shows greyed title and red removal indicator. The embedded screenshot displays the earlier gendered-insult post at 10:29 with score 5 and two comments."
      ],
      [
        "r/loreofleague",
        "1000294585.png · 11:15",
        "Profile shows greyed title and red removal indicator; 258 views visible. The same embedded screenshot is used."
      ],
      [
        "r/loreofleague",
        "1000294586.png · 11:16",
        "The message asks which rule led to removal and offers to tailor the post, including removing the image. No moderator response visible."
      ],
      [
        "r/SkarnerMains",
        "1000294587.png · 11:16",
        "The message asks which rule led to removal and offers to tailor the post. No moderator response visible."
      ]
    ]
  }
},
      {
  "heading": "r/SkarnerMains — DreamSONG post removal indicator",
  "paragraphs": [
    "Profile shows greyed title and red removal indicator. The embedded screenshot displays the earlier gendered-insult post at 10:29 with score 5 and two comments.",
    "Original file: 1000294584.png. Capture: 1 December 2026, 11:15 (device time)."
  ],
  "image": {
    "src": "/OSINT/reddit-moderation/skarnermains-product-engineer-skarner-reads-and-loves-dreamsong-2016-i-wish-someone-could-hear-it.png",
    "alt": "Profile shows greyed title and red removal indicator. The embedded screenshot displays the earlier gendered-insult post at 10:29 with score 5 and two comments.",
    "caption": "r/SkarnerMains · 1 December 2026, 11:15 · 1000294584.png"
  }
},
      {
  "heading": "r/loreofleague — DreamSONG post removal indicator",
  "paragraphs": [
    "Profile shows greyed title and red removal indicator; 258 views visible. The same embedded screenshot is used.",
    "Original file: 1000294585.png. Capture: 1 December 2026, 11:15 (device time)."
  ],
  "image": {
    "src": "/OSINT/reddit-moderation/loreofleague-product-engineer-skarner-reads-and-loves-dreamsong-2016-i-wish-someone-could-hear-it.png",
    "alt": "Profile shows greyed title and red removal indicator; 258 views visible. The same embedded screenshot is used.",
    "caption": "r/loreofleague · 1 December 2026, 11:15 · 1000294585.png"
  }
},
      {
  "heading": "r/loreofleague — modmail: removed post about lore",
  "paragraphs": [
    "The message asks which rule led to removal and offers to tailor the post, including removing the image. No moderator response visible.",
    "Original file: 1000294586.png. Capture: 1 December 2026, 11:16 (device time)."
  ],
  "image": {
    "src": "/OSINT/reddit-moderation/loreofleague-modmail-removed-post-about-lore.png",
    "alt": "The message asks which rule led to removal and offers to tailor the post, including removing the image. No moderator response visible.",
    "caption": "r/loreofleague · 1 December 2026, 11:16 · 1000294586.png"
  }
},
      {
  "heading": "r/SkarnerMains — modmail: censorship",
  "paragraphs": [
    "The message asks which rule led to removal and offers to tailor the post. No moderator response visible.",
    "Original file: 1000294587.png. Capture: 1 December 2026, 11:16 (device time)."
  ],
  "image": {
    "src": "/OSINT/reddit-moderation/skarnermains-modmail-censorship.png",
    "alt": "The message asks which rule led to removal and offers to tailor the post. No moderator response visible.",
    "caption": "r/SkarnerMains · 1 December 2026, 11:16 · 1000294587.png"
  }
},
      {
  "heading": "1 December 2026 — moderator denies removing the DreamSONG post",
  "paragraphs": [
    "At 11:17, responding to the request for a rule-based explanation, the r/loreofleague moderation team stated: <q>I don’t know. We didn’t remove it. It seems to have been done by reddit, must be breaking site rules or something.</q>",
    "This directly records the moderation team’s denial of responsibility and its assessment that the removal appeared to originate with Reddit. The statement does not identify a specific rule or technical trigger. At 11:19, the reply thanked the moderator and referenced the earlier account visibility incidents and High Contributor Quality Score. No response from r/SkarnerMains is established by these captures."
  ],
  "image": {
    "src": "/OSINT/reddit-moderation/loreofleague-modmail-removed-post-about-lore-moderator-response.png",
    "alt": "r/loreofleague moderator says the team did not remove the post and suggests Reddit did; reply thanks the moderator.",
    "caption": "r/loreofleague modmail · moderator response 11:17, follow-up reply 11:19 · captured 1 December 2026, 11:20 · 1000294588.png."
  }
},
      {
  "heading": "The meta-irony — Skarner's DreamSONG could not be HEARD",
  "paragraphs": [
    "In Rayla Heide’s 2016 <a href=\"/skarner-dreamsong/\">Dreamsong</a>, Skarner attempts to communicate his people’s suffering through song. Humanity’s inability to hear him is central to the original narrative. He leaves a human survivor who has heard his message; Riot’s 2020 <a href=\"/seraphine-champion-insights/\">Champion Insights</a> later establishes Seraphine’s ability to hear the Brackern.",
    "The 1 December 2026 post presented the evidence from Skarner’s perspective: <q>Product Engineer \"Skarner\" reads and loves DreamSONG 2016. I wish someone could HEAR it.</q> The post responded to a meme calling for Seraphine to be silenced using a sexualised insult. Both copies displayed removal indicators, while the embedded capture of the meme showed a net score of five and two comments.",
    "The meta-irony is that a post discussing Skarner’s struggle to be heard was itself prevented from remaining visible. A fictional narrative about failed communication thus has a real-world parallel in the dissemination of its own primary-source evidence. The moderator’s subsequent denial of removing the post adds a documented platform-visibility dimension to that parallel. The comparison concerns the observed outcome, not a claim that the removal mechanism or motive has been established.",
    "Related evidence: <a href=\"/seraphine-misogyny/\">misogyny and gendered abuse</a> · <a href=\"/seraphine-helped-brackern-skarner/\">SING, HEAR, SONG, ELEGY</a> · <a href=\"/seraphine-lore-changes/\">the six biography revisions</a>."
  ]
},
      {
        "heading": "The irony — evidence-based corrections lose visibility",
        "paragraphs": [
          "While the historical influencer interpretations accumulated millions of views, the request for independent QA and proofreading of the primary-source corrections displays a removal indicator. The same account previously received a High Contributor Quality Score and Top 1% Commenter achievement, and posts with substantial engagement also display removal markers.",
          "The removal indicators extend across unrelated communities as well as Seraphine discussions. Approximate publication dates are derived from the 30 November captures."
        ]
      },
      {"heading":"November 2026 — initial account restriction and restoration","paragraphs":["The moderation log records a Reddit account restriction while links to official lore sources were being shared. The <a href=\"https://www.reddit.com/r/ShadowBan/s/azkMYym2Cg\">r/ShadowBan discussion</a> displays a High Contributor Quality Score badge and a community contributor's examination of possible moderation triggers. The 22 November X post shows the account-ban notice.","The responding contributor, Wombat_7379 (flair: Not an Admin), proposed possible external-link filtering or user reports, but did not establish the trigger. After inspecting the profile through a third-party site, they stated: <q>Edit: so I pulled your profile on a 3rd party site and I’m not seeing anything at all in your content that looks spammy.</q>","A subsequent update stated <q>INCIDENT RESOLVED.</q> and <q>Root cause: Undetermined.</q> The X commentary additionally reports 36 achievements, contributor activity and unanswered support tickets. The evidence illustrates the difficulty of distributing corrections on a platform where engagement can reward repeated secondary interpretations, with the moderation trigger unresolved.","Five screenshots (1000293696.png–1000293700.png) record the initial incident."]},
      {
        "heading": "Initial account restriction — High Contributor Quality Score",
        "paragraphs": [
          "Initial discussion of official-source linking, High CQS and possible moderation triggers.",
          "Original file: 1000293696.png. Recorded 29 November 2026."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-29-reddit-initial-shadowban-discussion-high-cqs.png",
          "alt": "Initial discussion of official-source linking, High CQS and possible moderation triggers.",
          "caption": "Initial Reddit incident — original file 1000293696.png."
        }
      },
      {
        "heading": "Independent community profile inspection — no apparent spam",
        "paragraphs": [
          "After inspecting the profile through a third-party site, Wombat_7379 reported: <q>Edit: so I pulled your profile on a 3rd party site and I’m not seeing anything at all in your content that looks spammy.</q> <a href=\"https://www.reddit.com/r/ShadowBan/s/azkMYym2Cg\">Original discussion</a>.",
          "Original file: 1000293697.png. Recorded 29 November 2026."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-29-reddit-community-profile-inspection.png",
          "alt": "Community contributor reports finding no apparent spam in the profile.",
          "caption": "Initial Reddit incident — original file 1000293697.png."
        }
      },
      {
        "heading": "Reported restoration — root cause undetermined",
        "paragraphs": [
          "Account restored. Cause unknown.",
          "Original file: 1000293698.png. Recorded 29 November 2026."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-29-reddit-incident-resolved-root-cause-undetermined.png",
          "alt": "Account restored. Cause unknown.",
          "caption": "Initial Reddit incident — original file 1000293698.png."
        }
      },
      {
        "heading": "Account-ban notice — 22 November 2026",
        "paragraphs": [
          "X post dated 22 November showing the Reddit account-ban notice.",
          "Original file: 1000293699.png. Recorded 29 November 2026."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-29-reddit-account-ban-notice-22-november.png",
          "alt": "X post dated 22 November showing the Reddit account-ban notice.",
          "caption": "Initial Reddit incident — original file 1000293699.png."
        }
      },
      {
        "heading": "Contributor history and support tickets",
        "paragraphs": [
          "X commentary concerning CQS, contribution history, support tickets and possible travel-related filtering.",
          "Original file: 1000293700.png. Recorded 29 November 2026."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-29-reddit-contributor-history-and-support-tickets.png",
          "alt": "X commentary concerning CQS, contribution history, support tickets and possible travel-related filtering.",
          "caption": "Initial Reddit incident — original file 1000293700.png."
        }
      },
      {
        "heading": "30 November 2026 — recurring Reddit visibility incident",
        "paragraphs": [
          "Ten further captures dated 30 November 2026, at device times 16:06–16:12, extend the earlier five-screenshot incident record. Following the previously reported restoration, the log records a renewed account restriction and states that the account remains blocked on 30 November.",
          "The profile captures show removal markers on research-related and unrelated posts across several communities. The Seraphine investigation QA and proofreading request is among the affected posts. The captures also preserve historical engagement figures and contributor achievements, including Top 1% Commenter on 2 November.",
          "The recurrence extends the documented difficulty of distributing evidence-based corrections. The earlier community review reported no apparent spam in the profile; the current account restriction and the separate reported subreddit modmail mute are recorded as distinct events. The cause of the account restriction remains unidentified.",
          "The displayed scores and comment counts are snapshots from different posts and capture times. See the ten exhibits below and the earlier <a href=\"https://www.reddit.com/r/ShadowBan/s/azkMYym2Cg\">r/ShadowBan discussion</a>."
        ],
        "table": {
          "headers": [
            "Capture",
            "Device-displayed time",
            "Visible evidence"
          ],
          "rows": [
            [
              "1000294389.png",
              "16:06",
              "Profile displays 1.5k karma, 440 contributions, 36 achievements and an unavailable account-age field. An r/ShadowBan post from approximately 26 November 2026 carries the Shadowbanned flair, with two displayed votes and two comments."
            ],
            [
              "1000294390.png",
              "16:06",
              "The r/SeraphineMains proofreading request from approximately 25 November 2026 displays a removal icon, three votes and zero comments. The request explicitly identifies the missing original Riot source in Wikipedia. An unrelated Xperia post also displays a removal icon."
            ],
            [
              "1000294391.png",
              "16:06",
              "The r/ShadowBan discussion from approximately 22 November 2026 displays removal and lock icons, one vote and nine comments. An unrelated Ocarina of Time post also displays a removal icon, 16 votes and 41 comments."
            ],
            [
              "1000294392.png",
              "16:07",
              "The comic post from approximately 16 November 2026 displays a removal icon, 69 votes and 42 comments."
            ],
            [
              "1000294393.png",
              "16:07",
              "The comic post from approximately 14 November 2026 displays a removal icon, 367 votes and 29 comments."
            ],
            [
              "1000294394.png",
              "16:07",
              "Post displays 186 votes and 33 comments, alongside a screenshot of Rayla Heide’s empathy explanation and concept artwork from Champion Insights. The subreddit header is partially obscured."
            ],
            [
              "1000294395.png",
              "16:07",
              "The r/SeraphineMains post from approximately October 2026 displays a removal icon, 214 votes and nine comments."
            ],
            [
              "1000294396.png",
              "16:11",
              "The r/JustUnsubbed post from approximately 20 November 2026 is explicitly marked Removed. The moderation log records the earlier removal of the Lux/Ariel meme, no explanation and a seven-day modmail mute. The earlier reported engagement was 367 upvotes, 23 comments and eight shares; the later capture shows 367 displayed votes and 29 comments."
            ],
            [
              "1000294397.png",
              "16:11",
              "An r/SeraphineMains comment from approximately 16 November 2026 displays Top Contributor, 1.4k views and 50 votes, with a positive reply visible."
            ],
            [
              "1000294399.png",
              "16:12",
              "Top 25%, 10% and 5% Commenter achievements each dated 2 November 2026 and displayed twice; Top 1% Commenter dated 2 November 2026. Repeat Contributor dated 10 November 2026 and displayed twice."
            ]
          ]
        }
      },
      {
        "heading": "Happened again within a few days",
        "paragraphs": [
          "Profile displays 1.5k karma, 440 contributions, 36 achievements and an unavailable account-age field. An r/ShadowBan post from approximately 26 November 2026 carries the Shadowbanned flair, with two displayed votes and two comments.",
          "Original file: 1000294389.png. Capture: 30 November 2026, 16:06 (device time)."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-30-reddit-happened-again-within-a-few-days.png",
          "alt": "Profile displays 1.5k karma, 440 contributions, 36 achievements and an unavailable account-age field. An r/ShadowBan post from approximately 26 November 2026 carries the Shadowbanned flair, with two displayed votes and two comments.",
          "caption": "Reddit visibility evidence — 30 November 2026, 16:06. Original 1000294389.png."
        }
      },
      {
        "heading": "Seraphine investigation QA and proofreading request",
        "paragraphs": [
          "The r/SeraphineMains proofreading request from approximately 25 November 2026 displays a removal icon, three votes and zero comments. The request explicitly identifies the missing original Riot source in Wikipedia. An unrelated Xperia post also displays a removal icon.",
          "Original file: 1000294390.png. Capture: 30 November 2026, 16:06 (device time)."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-30-reddit-anyone-interested-in-qa-testing-my-seraphine-controversy-investigation.png",
          "alt": "The r/SeraphineMains proofreading request from approximately 25 November 2026 displays a removal icon, three votes and zero comments. The request explicitly identifies the missing original Riot source in Wikipedia. An unrelated Xperia post also displays a removal icon.",
          "caption": "Reddit visibility evidence — 30 November 2026, 16:06. Original 1000294390.png."
        }
      },
      {
        "heading": "Original shadowban discussion and unrelated gaming post",
        "paragraphs": [
          "The r/ShadowBan discussion from approximately 22 November 2026 displays removal and lock icons, one vote and nine comments. An unrelated Ocarina of Time post also displays a removal icon, 16 votes and 41 comments.",
          "Original file: 1000294391.png. Capture: 30 November 2026, 16:06 (device time)."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-30-reddit-account-suddenly-shadowbanned-after-security-lock-password-reset-and-unexplained-email-reversion.png",
          "alt": "The r/ShadowBan discussion from approximately 22 November 2026 displays removal and lock icons, one vote and nine comments. An unrelated Ocarina of Time post also displays a removal icon, 16 votes and 41 comments.",
          "caption": "Reddit visibility evidence — 30 November 2026, 16:06. Original 1000294391.png."
        }
      },
      {
        "heading": "You don't (even) know him — r/lux",
        "paragraphs": [
          "The comic post from approximately 16 November 2026 displays a removal icon, 69 votes and 42 comments.",
          "Original file: 1000294392.png. Capture: 30 November 2026, 16:07 (device time)."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-30-reddit-you-dont-even-know-him-lux.png",
          "alt": "The comic post from approximately 16 November 2026 displays a removal icon, 69 votes and 42 comments.",
          "caption": "Reddit visibility evidence — 30 November 2026, 16:07. Original 1000294392.png."
        }
      },
      {
        "heading": "You don't (even) know him — r/LeagueOfMemes",
        "paragraphs": [
          "The comic post from approximately 14 November 2026 displays a removal icon, 367 votes and 29 comments.",
          "Original file: 1000294393.png. Capture: 30 November 2026, 16:07 (device time)."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-30-reddit-you-dont-even-know-him-leagueofmemes.png",
          "alt": "The comic post from approximately 14 November 2026 displays a removal icon, 367 votes and 29 comments.",
          "caption": "Reddit visibility evidence — 30 November 2026, 16:07. Original 1000294393.png."
        }
      },
      {
        "heading": "Happy Birthday Seraphine — original Riot lore",
        "paragraphs": [
          "Post displays 186 votes and 33 comments, alongside a screenshot of Rayla Heide’s empathy explanation and concept artwork from Champion Insights. The subreddit header is partially obscured.",
          "Original file: 1000294394.png. Capture: 30 November 2026, 16:07 (device time)."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-30-reddit-happy-birthday-seraphine-interesting-implication-people-missed.png",
          "alt": "Post displays 186 votes and 33 comments, alongside a screenshot of Rayla Heide’s empathy explanation and concept artwork from Champion Insights. The subreddit header is partially obscured.",
          "caption": "Reddit visibility evidence — 30 November 2026, 16:07. Original 1000294394.png."
        }
      },
      {
        "heading": "SG Sera has a Skarner plushie",
        "paragraphs": [
          "The r/SeraphineMains post from approximately October 2026 displays a removal icon, 214 votes and nine comments.",
          "Original file: 1000294395.png. Capture: 30 November 2026, 16:07 (device time)."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-30-reddit-sg-sera-has-a-skarner-plushie.png",
          "alt": "The r/SeraphineMains post from approximately October 2026 displays a removal icon, 214 votes and nine comments.",
          "caption": "Reddit visibility evidence — 30 November 2026, 16:07. Original 1000294395.png."
        }
      },
      {
        "heading": "Just unsubbed from LeagueOfMemes",
        "paragraphs": [
          "The r/JustUnsubbed post from approximately 20 November 2026 is explicitly marked Removed. The moderation log records the earlier removal of the Lux/Ariel meme, no explanation and a seven-day modmail mute. The earlier reported engagement was 367 upvotes, 23 comments and eight shares; the later capture shows 367 displayed votes and 29 comments.",
          "Original file: 1000294396.png. Capture: 30 November 2026, 16:11 (device time)."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-30-reddit-just-unsubbed-from-leagueofmemes.png",
          "alt": "The r/JustUnsubbed post from approximately 20 November 2026 is explicitly marked Removed. The moderation log records the earlier removal of the Lux/Ariel meme, no explanation and a seven-day modmail mute. The earlier reported engagement was 367 upvotes, 23 comments and eight shares; the later capture shows 367 displayed votes and 29 comments.",
          "caption": "Reddit visibility evidence — 30 November 2026, 16:11. Original 1000294396.png."
        }
      },
      {
        "heading": "Hopefully her goofiness is preserved",
        "paragraphs": [
          "An r/SeraphineMains comment from approximately 16 November 2026 displays Top Contributor, 1.4k views and 50 votes, with a positive reply visible.",
          "Original file: 1000294397.png. Capture: 30 November 2026, 16:11 (device time)."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-30-reddit-hopefully-her-goofiness-is-preserved.png",
          "alt": "An r/SeraphineMains comment from approximately 16 November 2026 displays Top Contributor, 1.4k views and 50 votes, with a positive reply visible.",
          "caption": "Reddit visibility evidence — 30 November 2026, 16:11. Original 1000294397.png."
        }
      },
      {
        "heading": "Building Community — contributor achievements",
        "paragraphs": [
          "Top 25%, 10% and 5% Commenter achievements each dated 2 November 2026 and displayed twice; Top 1% Commenter dated 2 November 2026. Repeat Contributor dated 10 November 2026 and displayed twice.",
          "Original file: 1000294399.png. Capture: 30 November 2026, 16:12 (device time)."
        ],
        "image": {
          "src": "/OSINT/reddit-shadowban/2026-11-30-reddit-building-community-top-commenter-achievements.png",
          "alt": "Top 25%, 10% and 5% Commenter achievements each dated 2 November 2026 and displayed twice; Top 1% Commenter dated 2 November 2026. Repeat Contributor dated 10 November 2026 and displayed twice.",
          "caption": "Reddit visibility evidence — 30 November 2026, 16:12. Original 1000294399.png."
        }
      },
    ],
    references: [{label:'Original r/ShadowBan discussion',url:'https://www.reddit.com/r/ShadowBan/s/azkMYym2Cg'},{label:'Screenshot manifest and SHA-256 checksums (ten later captures)',url:'/OSINT/reddit-shadowban/manifest.json'},{label:'Misinformation analysis',url:'/seraphine-misinformation/'},{label:'Main investigation',url:'/seraphine-lore-misinformation-investigation/'}],
    related: ['seraphine-misinformation','seraphine-player-harassment','sources']
  },
  {
    "slug": "skarner-dreamsong",
    "title": "Skarner Dreamsong: Original Brackern Lore, the Human Survivor and Seraphine",
    "description": "Read the historical meaning of Rayla Heide’s 2016 Dreamsong, the unnamed surviving woman, Brackern emotional communication, healing through song and nine parallels with Seraphine’s 2020 lore.",
    "eyebrow": "OG SKARNER · DREAMSONG · 2016–2020",
    "lead": "Rayla Heide’s <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a> establishes an ancient Brackern who depends on interconnectedness and sings to communicate, mourn and heal. His struggle to reach humanity is central to the original storyline. Four years later Riot introduced a deeply empathetic singer capable of hearing the Brackern through Hextech crystals. Skarner wanted humanity to HEAR his SONG. Seraphine could HEAR his people and SING their ELEGY.",
    "sections": [
      {
        "heading": "Nine further narrative parallels — Dreamsong and Standing Room Only",
        "paragraphs": [
          "The full text of <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Riot’s archived Dreamsong</a> establishes far more than the cultural significance of song. Skarner experiences connection, isolation, grief, reciprocal communication and a desire to heal. His inability to reach humans precedes his descent into rage. Daniel Couts’s <a href=\"https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/\">Standing Room Only</a> (29 October 2020) provides a complementary first-person account of Seraphine’s emotional hearing, personal struggle and temporary reconciliation of divided communities.",
          "Skarner sings <q>I SING to HEAL this tearing wound.</q> His initial intention is to explain the theft and recover his people's namestones, not simply to fight. Music and emotional communication are therefore native to his original approach. Seraphine’s use of song to address suffering continues this established narrative mechanism.",
          "The original story depicts a weapon draining a Brackern namestone’s energy, documenting harmful extraction in that instance."
        ],
        "table": {
          "headers": [
            "Theme",
            "Skarner — Dreamsong (2016)",
            "Seraphine — historical 2020 sources"
          ],
          "rows": [
            [
              "Emotional resonance",
              "“Your anger is as mine.” He experiences the earth’s anger and gratitude and answers it.",
              "Champion Insights: she perceives others’ emotions as music; Standing Room Only depicts her sharing individual fears and determination."
            ],
            [
              "Interconnectedness",
              "“In the sand, we were all connected; we dreamed as one.” He includes other living beings in this connection.",
              "Standing Room Only: disparate individual songs combine into a collective experience without erasing their individual origins."
            ],
            [
              "Isolation",
              "“I feel the eternity of alone.” Separation from his kin is acutely painful.",
              "Her overwhelming hearing previously isolated her at home; shared music helps her overcome that isolation."
            ],
            [
              "Suffering",
              "“I heard the sorrowsong as the softskins unearthed my kin.”",
              "Champion Insights identifies trapped Brackern souls whose songs remain audible; the original elegy expresses their suffering."
            ],
            [
              "Reciprocity and hope",
              "“A note of hope rings back in my mind, clear and fine.” A distant cry receives his answering song.",
              "Standing Room Only establishes that her crystal can hear her and that she continues trying to understand it."
            ],
            [
              "Communication",
              "“The softskins do not SING back.” His plea initially fails because humans do not hear him.",
              "Champion Insights establishes her ability to hear Brackern within Hextech crystals; Sidhu describes her potential to give them a voice."
            ],
            [
              "Healing",
              "“I SING to HEAL this tearing wound.” His plea seeks the restoration of his people.",
              "Seraphine uses music to reconcile divided communities, acting upon the Brackern’s warning about HATRED LEFT UNCHECKED."
            ],
            [
              "Unchecked hatred",
              "“I am crude like them. I am violence. I am death.” He recognises the destructive transformation brought by rage.",
              "The revised biography’s crystal elegy warns about unchecked hatred; her performance counters division rather than escalating it."
            ],
            [
              "Human intermediary",
              "“She lives not with my mercy, but because I know she has HEARD my DreamSONG, and she has no choice but to SING.”",
              "Seraphine’s ability to HEAR the Brackern directly addresses Skarner’s struggle to communicate with humanity."
            ]
          ]
        }
      },
      {
        "heading": "Who is the woman in Dreamsong? Rayla Heide’s answer",
        "paragraphs": [
          "The woman is an unnamed human survivor, not a champion. In the <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html\">Shurima narrative Q&A archived 15 May 2016</a>, Heide explains her significance: <q>She's the only one who can PASS ON Skarner's DreamSONG to the other humans.</q> Heide also explicitly says she is not a champion.",
          "Heide describes Brackern communication as telepathic transmission of emotions, imagery and thoughts in a melodic form, and entertains the possibility of humans learning to hear Skarner mentally. She separately describes her intended Skarner as highly emotional and sensitive, and explains that separation is especially painful to a species dependent on interconnectedness.",
          "The 2016 narrative already established a human-intermediary motif. In 2020 the same writer contributed to a character conceived around deep empathy, while Daniel Couts established her capacity to hear Brackern song. Rayla Heide wrote Skarner’s DreamSONG in 2016 and contributed to Seraphine’s original characterisation in 2020."
        ]
      },
      {
        "heading": "Dreamsong versus Standing Room Only — reciprocal listening",
        "paragraphs": [
          "Dreamsong establishes a call-and-response mechanism: distant Brackern suffering reaches Skarner, he responds with sorrow, and hope returns. His attempt to communicate with humans initially fails. The ending leaves a human survivor who can convey his experience.",
          "Standing Room Only begins with Seraphine hearing the crystal during a moment of harmony between Piltover and Zaun. Couts writes: <q>The voice could HEAR me—and I wanted so badly to keep listening</q>. Communication fades when the cities’ songs separate. The performance brings people together temporarily, after which the crystal’s voice returns.",
          "The story closes: <q>But I won't ever stop trying to listen.</q> Her relationship with the crystal is not simply a source of stage power: the published story depicts reciprocal contact, uncertainty about comprehension and her determination to keep listening.",
          "Both stories depict emotionally meaningful song, while their characters have different capacities and immediate objectives. Skarner can communicate remotely with other Brackern and physically recover a namestone; Seraphine can perceive their song within Hextech and express suffering to others. Neither the story nor the Q&A establishes that her crystal contains Skarner himself."
        ]
      },
      {
        "heading": "Contemporaneous community recognition — October 2020",
        "paragraphs": [
          "A <a href=\"https://www.reddit.com/r/loreofleague/comments/jb3jfb\">14 October 2020 r/loreofleague discussion</a> explicitly invokes Dreamsong and the Brackern’s shared singing during debate about Seraphine’s characterisation. It predates several examined influencer videos. The archived search excerpt documents the Dreamsong reference in contemporary community discussion.",
          "Additional <a href=\"https://www.reddit.com/r/loreofleague/comments/jkr2my\">late-October discussion</a> and its <a href=\"https://www.reddit.com/r/leagueoflegends/comments/jkuxlu\">cross-post</a> likewise explore the relationship between Dreamsong, human hearing and Seraphine. These are related community discussions; Riot’s primary sources provide the narrative evidence."
        ]
      },
      {
        "heading": "What #JusticeForSkarner overlooked",
        "paragraphs": [
          "The narrative tragedy in Dreamsong is not simply the theft of the crystals but the failure of communication and the resulting escalation into hatred. Seraphine’s original ability to hear Brackern songs and her later explicit determination to keep listening provide a complementary avenue of development.",
          "Singing and hearing had been foundational to the original Skarner story years before Seraphine’s release. Read the <a href=\"/seraphine-skarner-brackern-retcon/\">historical retcon analysis</a> and <a href=\"/seraphine-youtube/#influencer-evidence-matrix\">individual influencer evidence matrix</a>. Why did two readers call <a href=\"/mrtalkingtree/\">MrTalkingTree’s depiction of Skarner & Seraphine</a> “Justice” & “Retribution”?",
          "On 31 December 2026, <a href=\"/seraphine-gemini/#google-ai-cites-our-deicideares-investigation\">Google’s AI Overview cited Seraphine Lore’s DeicideAres fact-check</a> and explained how Seraphine’s ability to HEAR the Brackern connected her to this story."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Dreamsong by Rayla Heide (official archived story)",
        "url": "https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/"
      },
      {
        "label": "Surrender at 20 — contemporary May 2016 story publication",
        "url": "https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html"
      },
      {
        "label": "Rayla Heide — May 2016 narrative Q&A",
        "url": "https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html"
      },
      {
        "label": "Riot — Champion Insights: Seraphine, 12 October 2020",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Daniel Couts — Standing Room Only, official colour story",
        "url": "https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/"
      },
      {
        "label": "Standing Room Only — preserved story text",
        "url": "https://leagueoflegends.fandom.com/wiki/Standing_Room_Only"
      },
      {
        "label": "Historical community discussion — 14 October 2020",
        "url": "https://www.reddit.com/r/loreofleague/comments/jb3jfb"
      }
    ],
    "related": [
      "seraphine-helped-brackern-skarner",
      "seraphine-skarner-brackern-retcon",
      "seraphine-original-lore",
      "seraphine-standing-room-only",
      "seraphine-lore-changes",
      "sources", "skarner-biography", "seraphine-champion-theme-song"]
  },
  {
    "slug": "seraphine-standing-room-only",
    "title": "Seraphine Standing Room Only: Original Short Story, Motivation and Dreamsong Parallels",
    "description": "Daniel Couts’s original October 2020 colour story establishes Seraphine’s emotional struggles, reciprocal crystal contact and limited goals. Compare OG Skarner’s Dreamsong.",
    "eyebrow": "ORIGINAL COLOUR STORY · 29 OCTOBER 2020",
    "lead": "<a href=\"https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/\">Standing Room Only</a> is Seraphine’s first-person short story by Daniel Couts. It depicts her self-doubt, empathetic identification with two individuals, the temporary easing of social division and a renewed attempt to communicate with her crystal.",
    "sections": [
      {
        "heading": "Dreamsong versus Standing Room Only — reciprocal listening",
        "paragraphs": [
          "The <a href=\"https://www.youtube.com/watch?v=O11UcwRctAE\">official champion theme video</a> reciprocally links to Champion Spotlight, Champion Insights, the champion biography and the short story in its description. Riot therefore explicitly connects the theme with its original characterisation publications. <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:Seraphine#References\">League Wiki, references 5 and 6</a>, attributes two further statements to narrative writer Daniel “Istogaiden” Couts: the performance in Standing Room Only is implied to be Seraphine’s champion theme, and the themes of nearby champions represent what she hears, with her own renditions differing from the official compositions. These are documented here as wiki-attributed developer statements; the underlying originals have not been independently retrieved. <a href=\"/seraphine-champion-theme-song/\">Full champion theme evidence</a>.", 
          "Dreamsong establishes a call-and-response mechanism: distant Brackern suffering reaches Skarner, he responds with sorrow, and hope returns. His attempt to communicate with humans initially fails. The ending leaves a human survivor who can convey his experience.",
          "Standing Room Only begins with Seraphine hearing the crystal during a moment of harmony between Piltover and Zaun. Couts writes: <q>The voice could hear me—and I wanted so badly to keep listening</q>. Communication fades when the cities’ songs separate. The performance brings people together temporarily, after which the crystal’s voice returns.",
          "The story closes: <q>But I won't ever stop trying to listen.</q> Her relationship with the crystal is not simply a source of stage power: the published story depicts reciprocal contact, uncertainty about comprehension and her determination to keep listening.",
          "Both stories depict emotionally meaningful song, while their characters have different capacities and immediate objectives. Skarner can communicate remotely with other Brackern and physically recover a namestone; Seraphine can perceive their song within Hextech and express suffering to others. Neither the story nor the Q&A establishes that her crystal contains Skarner himself."
        ]
      },
      {
        "heading": "Individual suffering, determination and limits",
        "paragraphs": [
          "Schala repeatedly faces rejection of her thesis; Roland fears for the future of his silverwork. Seraphine feels their uncertainty and draws strength from their determination. The concert is not presented as a cure for structural injustice: she recognises the limits of what one person can achieve, and the harmony is temporary.",
          "On 4 November 2020, Necrit narrated the concert (05:01–13:16), questioned Seraphine’s “real motivations” & answered his own question (13:27–14:25). “She just does it because she wants to make the world happier.” He wanted her to have a stronger personal stake. <a href=\"/necrit-they-changed-seraphines-lore-is-it-better/\">Read the timestamped audit</a>."
        ]
      },
      {
        "heading": "Nine further narrative parallels — Dreamsong and Standing Room Only",
        "paragraphs": [
          "The full text of <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Riot’s archived Dreamsong</a> establishes far more than the cultural significance of song. Skarner experiences connection, isolation, grief, reciprocal communication and a desire to heal. His inability to reach humans precedes his descent into rage. Daniel Couts’s <a href=\"https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/\">Standing Room Only</a> (29 October 2020) provides a complementary first-person account of Seraphine’s emotional hearing, personal struggle and temporary reconciliation of divided communities.",
          "Skarner sings <q>I SING to HEAL this tearing wound.</q> His initial intention is to explain the theft and recover his people's namestones, not simply to fight. Music and emotional communication are therefore native to his original approach. Seraphine’s use of song to address suffering continues this established narrative mechanism.",
          "The original story depicts a weapon draining a Brackern namestone’s energy, documenting harmful extraction in that instance."
        ],
        "table": {
          "headers": [
            "Theme",
            "Skarner — Dreamsong (2016)",
            "Seraphine — historical 2020 sources"
          ],
          "rows": [
            [
              "Emotional resonance",
              "“Your anger is as mine.” He experiences the earth’s anger and gratitude and answers it.",
              "Champion Insights: she perceives others’ emotions as music; Standing Room Only depicts her sharing individual fears and determination."
            ],
            [
              "Interconnectedness",
              "“In the sand, we were all connected; we dreamed as one.” He includes other living beings in this connection.",
              "Standing Room Only: disparate individual songs combine into a collective experience without erasing their individual origins."
            ],
            [
              "Isolation",
              "“I feel the eternity of alone.” Separation from his kin is acutely painful.",
              "Her overwhelming hearing previously isolated her at home; shared music helps her overcome that isolation."
            ],
            [
              "Suffering",
              "“I heard the sorrowsong as the softskins unearthed my kin.”",
              "Champion Insights identifies trapped Brackern souls whose songs remain audible; the original elegy expresses their suffering."
            ],
            [
              "Reciprocity and hope",
              "“A note of hope rings back in my mind, clear and fine.” A distant cry receives his answering song.",
              "Standing Room Only establishes that her crystal can hear her and that she continues trying to understand it."
            ],
            [
              "Communication",
              "“The softskins do not SING back.” His plea initially fails because humans do not hear him.",
              "Champion Insights establishes her ability to hear Brackern within Hextech crystals; Sidhu describes her potential to give them a voice."
            ],
            [
              "Healing",
              "“I SING to HEAL this tearing wound.” His plea seeks the restoration of his people.",
              "She attempts a limited act of reconciliation through music."
            ],
            [
              "Unchecked hatred",
              "“I am crude like them. I am violence. I am death.” He recognises the destructive transformation brought by rage.",
              "The revised biography’s crystal elegy warns about unchecked hatred; her performance counters division rather than escalating it."
            ],
            [
              "Human intermediary",
              "“She lives not with my mercy, but because I know she has HEARD my DreamSONG, and she has no choice but to SING.”",
              "Seraphine’s hearing, musical expression and stated concern provide a possible human intermediary role, not a confirmed meeting or identity."
            ]
          ]
        }
      },
      {
        "heading": "Who is the woman in Dreamsong? Rayla Heide’s answer",
        "paragraphs": [
          "The woman is an unnamed human survivor, not a champion. In the <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html\">Shurima narrative Q&A archived 15 May 2016</a>, Heide explains her significance: <q>She's the only one who can PASS ON Skarner's DreamSONG to the other humans.</q> Heide also explicitly says she is not a champion.",
          "Heide describes Brackern communication as telepathic transmission of emotions, imagery and thoughts in a melodic form, and entertains the possibility of humans learning to hear Skarner mentally. She separately describes her intended Skarner as highly emotional and sensitive, and explains that separation is especially painful to a species dependent on interconnectedness.",
          "The 2016 narrative already established a human-intermediary motif. In 2020 the same writer contributed to a character conceived around deep empathy, while Daniel Couts established her capacity to hear Brackern song. This establishes thematic and functional continuity between the 2016 and 2020 narratives."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Dreamsong by Rayla Heide (official archived story)",
        "url": "https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/"
      },
      {
        "label": "Surrender at 20 — contemporary May 2016 story publication",
        "url": "https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html"
      },
      {
        "label": "Rayla Heide — May 2016 narrative Q&A",
        "url": "https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html"
      },
      {
        "label": "Riot — Champion Insights: Seraphine, 12 October 2020",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Daniel Couts — Standing Room Only, official colour story",
        "url": "https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/"
      },
      {
        "label": "Standing Room Only — preserved story text",
        "url": "https://leagueoflegends.fandom.com/wiki/Standing_Room_Only"
      }
    ],
    "related": [
      "skarner-dreamsong",
      "seraphine-helped-brackern-skarner",
      "seraphine-original-lore",
      "seraphine-lore-changes",
      "seraphine-misinformation",
      "sources", "seraphine-champion-theme-song"]
  },
  {
    "slug": "seraphine-wild-rift",
    "title": "Seraphine Wild Rift: Builds, Gameplay & Original 2020 Release",
    "description": "Explore Seraphine in Wild Rift: mobile builds, items, runes, roles, gameplay videos, original 2020 release and the K/DA campaign.",
    "eyebrow": "PRODUCT STRATEGY · MOBILE MOBA · OCTOBER 2020",
    "lead": "Seraphine was not simply a new League of Legends PC champion. Riot previewed her in Wild Rift before her PC launch, then featured her in a coordinated K/DA campaign during the mobile game’s regional open beta. The timing is important commercial context for the original controversy. Explore the dedicated mobile gameplay collection below; Wild Rift has its own balance, shop and release history.",
    "sections": [
      {
        "heading": "When did Seraphine arrive in Wild Rift?",
        "paragraphs": [
          "Riot’s Wild Rift patch 1.0 notes, published 23 October 2020, describe a temporary free-to-play test of six champions including Seraphine, from 22 to 27 October Pacific Time. Riot explicitly distinguished that preview from their subsequent full release. Its official K/DA event trailer dates the mobile event to 30 October–19 November UTC."
        ],
        "table": {
          "headers": [
            "Date (2020)",
            "Documented release milestone"
          ],
          "rows": [
            [
              "12 October",
              "PC Champion Insights, abilities and Ultimate skin explainer"
            ],
            [
              "22–27 October (PT)",
              "Wild Rift champion test includes Seraphine"
            ],
            [
              "27 October (PT) / 28 October in Asian markets",
              "Regional open beta"
            ],
            [
              "28 October",
              "K/DA MORE music video"
            ],
            [
              "29 October",
              "PC Seraphine release and Wild Rift champion overview"
            ],
            [
              "30 October (UTC)",
              "Wild Rift K/DA ALL OUT event begins; contemporary coverage reports the debut"
            ]
          ]
        }
      },
      {
        "heading": "Wild Rift entered an established Asian mobile MOBA market",
        "paragraphs": [
          "Riot launched the regional open beta in Indonesia, Japan, Malaysia, the Philippines, Singapore, South Korea and Thailand.  Mobile Legends: Bang Bang (MLBB) had already established a substantial mobile audience, especially in Southeast Asia.",
          "Moonton’s own company history records one billion cumulative MLBB downloads and peak monthly active users above 100 million in October 2020. These figures come from the publisher’s company history. Contemporary January 2020 reporting also identified Indonesia as MLBB’s largest source of installations in its dataset."
        ]
      },
      {
        "heading": "One character, multiple products and a music campaign",
        "paragraphs": [
          "K/DA connected PC League, Wild Rift and Riot’s wider entertainment ecosystem. The Wild Rift event used playable champions, cosmetics and missions, giving new mobile players an introduction to the performers. Riot also published a dedicated mobile Seraphine gameplay overview on 29 October.",
          "From a product-engineering perspective, the coordinated releases are consistent with a cross-product audience acquisition strategy: shared intellectual property, recognisable music branding and content available in both PC and mobile products. Mobile Legends was an established competitor in the same market. The coordinated launch chronology supports this commercial-strategy interpretation."
        ]
      },
      {
        "heading": "Why the Wild Rift context matters to the Seraphine controversy",
        "paragraphs": [
          "Riot’s commercial launch strategy and the character’s original narrative are distinct research questions.",
          "Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">12 October Champion Insights</a> established empathy and Brackern song before both releases. Read the <a href=\"/seraphine-original-lore/\">original lore</a> and <a href=\"/seraphine-lore-misinformation-investigation/\">full investigation</a> for the separate historical evidence audit."
        ]
      },
      {
        "heading": "Further product comparisons",
        "paragraphs": [
          "The <a href=\"/seraphine-vs-2xko/\">Seraphine versus 2XKO audience comparison</a> examines the recorded attention surrounding one optional champion relative to a standalone game’s end of active development. The <a href=\"/league-of-legends-business-model/\">business model</a> and <a href=\"/seraphine-marketing-controversy/\">marketing controversy</a> articles explain the broader commercial context."
        ]
      },
      {
        "heading": "Wild Rift gameplay, builds and historical archive",
        "paragraphs": [
          "Playing on mobile? The dedicated guides compare the current Wild Rift patch 7.3h with the first three months of Seraphine’s release.",
          "<a href=\"/seraphine-wild-rift-guide/\">Wild Rift gameplay guide</a> · <a href=\"/seraphine-wild-rift-build/\">Wild Rift builds</a> · <a href=\"/seraphine-wild-rift-items/\">Wild Rift items</a> · <a href=\"/seraphine-wild-rift-runes/\">Wild Rift runes</a> · <a href=\"/seraphine-wild-rift-kit/\">Wild Rift abilities</a> · <a href=\"/seraphine-wild-rift-mid/\">Wild Rift mid</a> · <a href=\"/seraphine-wild-rift-support/\">Wild Rift support</a> · <a href=\"/seraphine-wild-rift-apc/\">Wild Rift dragon-lane APC</a> · <a href=\"/seraphine-wild-rift-combos/\">Wild Rift combos</a> · <a href=\"/seraphine-wild-rift-tips/\">Wild Rift tips</a> · <a href=\"/seraphine-wild-rift-counters/\">Wild Rift counters</a> · <a href=\"/seraphine-wild-rift-aram/\">Wild Rift ARAM &amp; AAA ARAM</a> · <a href=\"/seraphine-wild-rift-skins/\">Wild Rift skins</a> · <a href=\"/seraphine-wild-rift-vs-pc/\">Wild Rift vs PC</a> · <a href=\"/seraphine-wild-rift-patch-history/\">Wild Rift patch history</a> · <a href=\"/seraphine-wild-rift-videos/\">Wild Rift videos &amp; tutorials</a> · <a href=\"/seraphine-wild-rift-statistics/\">Wild Rift statistics</a>",
          "For the desktop version, use the <a href=\"/seraphine-guide/\">PC gameplay guide</a>."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Welcome to Regional Open Beta (16 October 2020)",
        "url": "https://wildrift.leagueoflegends.com/en-us/news/game-updates/welcome-to-regional-open-beta/"
      },
      {
        "label": "Riot — Wild Rift Patch Notes 1.0 (23 October 2020)",
        "url": "https://wildrift.leagueoflegends.com/en-us/news/game-updates/wild-rift-patch-notes-1-0/"
      },
      {
        "label": "Riot — Regional Open Beta Now Live (28 October, Asian regional publication)",
        "url": "https://wildrift.leagueoflegends.com/en-sg/news/announcements/regional-open-beta-now-live/"
      },
      {
        "label": "Riot — Seraphine publication chronology",
        "url": "https://www.leagueoflegends.com/en-us/news/tags/seraphine/"
      },
      {
        "label": "Riot — PC patch 10.22",
        "url": "https://www.leagueoflegends.com/en-us/news/game-updates/patch-10-22-notes/"
      },
      {
        "label": "Riot — Wild Rift Seraphine Champion Overview (29 October 2020)",
        "url": "https://www.youtube.com/watch?v=Dztyq2ZRAmQ"
      },
      {
        "label": "Riot — Wild Rift K/DA ALL OUT official event trailer",
        "url": "https://www.youtube.com/watch?v=7ou1SsXl2D4"
      },
      {
        "label": "ONE Esports — K/DA arrives in Wild Rift (30 October 2020)",
        "url": "https://www.oneesports.gg/wild-rift/k-da-arrives-in-wild-rift/"
      },
      {
        "label": "Moonton — company history and October 2020 MLBB milestone",
        "url": "https://en.moonton.com/about/index.html"
      },
      {
        "label": "PocketGamer.biz — Mobile Legends market figures (16 January 2020)",
        "url": "https://www.pocketgamer.biz/mobile-legends-500-million-usd-revenue/"
      },
      {
        "label": "Riot — Wild Rift patch 7.3h, 9 December 2026",
        "url": "https://wildrift.leagueoflegends.com/en-us/news/game-updates/wild-rift-patch-notes-7-3h/"
      }
    ],
    "related": [
      "league-of-legends-business-model",
      "seraphine-marketing-controversy",
      "seraphine-release-controversy",
      "seraphine-vs-2xko",
      "seraphine-controversy",
      "seraphine-player-harassment",
      "seraphine-original-lore",
      "seraphine-kda"
    ]
  },
  {
    "slug": "seraphine-player-harassment",
    "title": "Seraphine Player Harassment: Six Years of Bullying, Abuse and Influencer Acknowledgements",
    "description": "First-hand Seraphine player harassment accounts from Reddit and YouTube, 2020–2026, alongside TBSkyen’s June 2021 and NickyBoi’s January 2022 acknowledgements.",
    "eyebrow": "COMMUNITY CONSEQUENCES · 2020–2026",
    "lead": "Disliking a fictional champion is not the same as targeting real, sentient players. The Seraphine controversy provides documented examples of prominent commentators acknowledging hostility in their own communities including NickyBoi’s public concern about his contribution to the hate cycle.",
    "sections": [
      {"heading":"Seraphine misogyny — six years of gendered abuse","paragraphs":["Dated community discussions identify misogynistic language before Seraphine’s October 2020 release, including an objection from within SkarnerMains itself. Later player accounts describe sexist harassment; a late November 2026 screenshot records a recurring sexualised insult. <a href=\"/seraphine-misogyny/\">Read the dedicated evidence register</a>."]},
      {"heading":"Horror imagery of a fictional feminine teenage girl — the 2021–2026 custom skin case","paragraphs":["A November 2026 Skarner custom skin, <em>It That Sings</em>, explicitly drew on <a href=\"/mrtalkingtree/\">MrTalkingTree’s 2021 horror illustration</a> of Seraphine, a fictional, feminine late-teen character. The earlier discussion included punitive interpretations of the artwork; the later Reddit post displayed a net score of +517 and 38 comments on 2 December 2026. The creator’s 16 November acknowledgement establishes the direct artistic source dependency. <a href=\"/seraphine-it-that-sings-skarner-custom-skin/\">Read the dated cultural-propagation case study</a>, including concerns for teenage girl fans, distinct from evidence of direct player harassment."]},
      {
        "heading": "18 June 2021 — TBSkyen acknowledges toxic discourse",
        "paragraphs": [
          "In <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/#finding-tbskyen-acknowledges-the-hate-train-18-june-2021\">The Seraphine hate is wildly disproportionate (Part 1)</a>, at 00:00–00:07 TBSkyen describes the discourse as frankly toxic. At 00:35–00:39 he estimates that approximately 80% of the Seraphine comments he receives require deletion because of slurs or violent insults. The percentage refers to comments he personally receives.",
          "Seconds earlier (00:28–00:34), TBSkyen repeated the claim that Seraphine used a Brackern soul “TO POWER HER CAREER”. Read the <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">timestamped examination</a>."
        ]
      },
      {
        "heading": "6 January 2022 — NickyBoi’s public acknowledgement",
        "paragraphs": [
          "In his <a href=\"https://x.com/NickyBoiYT/status/1478992366577012736\" rel=\"nofollow\">January 2022 public thread</a>, NickyBoi describes a prolonged cycle of hatred and expresses concern that he contributed to it. He says he had considered deleting his Seraphine video and explicitly asks people to leave her players alone.",
          "The statement documents his retrospective assessment of his contribution to the hate cycle and his opposition to player harassment. Compare his original <a href=\"/nickyboi-why-seraphine-is-everything-wrong-with-modern-league-of-legends/\">24 October 2020 video examination</a> and the <a href=\"/seraphine-nickyboi/\">consolidated cross-examination</a>."
        ]
      },
      {
        "heading": "October 2026 — the controversy continues",
        "paragraphs": [
          "Craisze’s 11 October 2026 retrospective condemns fandom hatred at 20:17–20:26, while repeating a personal-fame accusation at 15:29–15:35 that contradicts Riot’s documented characterisation. Read the <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">timestamped comparison</a>."
        ]
      },
      {
        "heading": "2020–2026 — first-hand Reddit player accounts",
        "paragraphs": [
          "The public record contains recurring reports of verbal abuse, champion-select bans, gameplay disruption and discriminatory comments. TBSkyen’s June 2021 statement and NickyBoi’s January 2022 acknowledgement connect the release-period discussions to the subsequent player accounts."
        ],
        "table": {
          "headers": [
            "Date",
            "Reported experience"
          ],
          "rows": [
            [
              "30 October 2020",
              "Reports champion-select bans, verbal harassment and criticism for buying her skin."
            ],
            [
              "6 May 2022",
              "Reports repeated champion-specific toxicity; replies describe teammates banning her when hovered."
            ],
            [
              "19 March 2023",
              "Reports bans and trolling in normal games; replies describe sexist, homophobic and transphobic comments."
            ],
            [
              "8 March 2024",
              "Surviving replies describe sexist insults; original post deleted."
            ],
            [
              "21 July 2025",
              "Poster reports sexist abuse and heightened scrutiny when playing Seraphine."
            ],
            [
              "26 December 2025",
              "Poster reports sexist remarks, sexuality-based insults and gameplay disruption when choosing mid/APC."
            ],
            [
              "30 March 2026",
              "Poster reports being singled out as a scapegoat for playing Seraphine."
            ]
          ]
        },
        "points": [
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/jl4et7/\">30 October 2020 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/ujo0k0/\">6 May 2022 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/11vff99/\">19 March 2023 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1b9tpnk/\">8 March 2024 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1m5ro9v/\">21 July 2025 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1pvy3d7/\">26 December 2025 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1s7zd7s/\">30 March 2026 — original Reddit discussion</a>"
        ]
      },
      {
        "heading": "November 2026 — a player reports bullying for liking Seraphine",
        "paragraphs": [
          "A screenshot dated 30 November 2026 records a public comment under <a href=\"/OSINT/YouTube/images/2026-11-30-youtube-craisze-seraphine-six-years-later-player-harassment-comment.png\">Craisze’s 11 October 2026 retrospective</a>. The comment displays six likes and dates approximately to October 2026.",
          "<q>I play the game just for fun, and I love Seraphine ❤️I feel joy when playing with her, cause shes really cute lol, sometimes I feel like its me and her against the world (fanbase. Been bullied a lot for liking her)</q>",
          "The replies express sympathy and describe a similar experience in the respondent’s household. The account appears under the same retrospective that condemns fandom hatred at 20:17–20:26. <a href=\"/seraphine-player-harassment/\">Player harassment evidence</a> · <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Video examination</a>.",
          "Original file: 1000294381.png."
        ],
        "image": {
          "src": "/OSINT/YouTube/images/2026-11-30-youtube-craisze-seraphine-six-years-later-player-harassment-comment.png",
          "alt": "YouTube comment describing bullying for liking Seraphine.",
          "caption": "Player account under Craisze’s October 2026 retrospective. Screenshot recorded 30 November 2026 (1000294381.png)."
        }
      },
      {
        "heading": "Hatred left unchecked — the original Brackern message",
        "paragraphs": [
          "Seraphine’s revised biography of 29 October 2020 records: <q>Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.</q> Her original voice-over and Skarner’s Dreamsong establish the narrative significance of singing in remembrance of the Brackern. See the <a href=\"/seraphine-helped-brackern-skarner/\">SING, HEAR, SONG, ELEGY comparison</a>.",
          "Riot’s original Champion Insights also describes gameplay designed to encourage cooperation between teammates. Riot designed Seraphine to encourage cooperation. Players describe harassment for choosing her."
        ]
      },
      {
        "heading": "Evidence, reach and remaining research",
        "paragraphs": [
          "The 18 videos drew ~8.53 million views.",
          "The dated player accounts document recurring reports of harassment from release through November 2026.",
          "The evidence records the human consequences of champion-specific hostility."
        ]
      },
      {"heading": "12 December 2026 research update — additional public player accounts, 2020–2025", "paragraphs": ["The investigation identified eight additional public Reddit discussions, including release-day and 2021 accounts that were absent from the previous register. Each entry is a source discussion, not a count of distinct players or incidents. The November 2025 ranked discussion is contextual evidence only; the other seven contain champion- or role-linked experiences as described by their authors or commenters. No new match logs were obtained. See the <a href=\"/seraphine-player-abuse/\">expanded Seraphine player abuse analysis</a> and <a href=\"/OSINT/misogyny-player-abuse/2026-12-12-source-register.json\">supplemental source register</a>."], "table": {"headers": ["Date / ID", "Account", "Evidence classification"], "rows": [["29 October 2020 · PA-09", "The writer describes hostile comments across three normal matches, repeated pings, teammates taking farm, and post-game personal insults. They say the experience could make them stop playing Seraphine.", "First-hand account; no match logs retrieved."], ["6 November 2020 · PA-10", "A new Seraphine player describes allied bans after hovering, teammates deliberately losing according to their account, and being blamed for losses. They compare their experience unfavourably with other controversial champion picks.", "First-hand account; intent of teammates not independently established."], ["19 January 2021 · PA-11", "A normal-draft support player reports that a teammate banned their hovered Seraphine and directed personal and disability-related insults at them.", "First-hand account; no game-chat records retrieved."], ["4 September 2021 · PA-12", "A commenter recounts an allied ban after being told to play a tank support, nearly dodging the game and subsequently muting the teammate.", "First-hand reply, not the thread author; dated 4 September from reply context."], ["6 September 2024 · PA-13", "A player since launch describes harassment in blind pick and allied bans in draft, and says the experience reduced their motivation to play League. They attribute part of the hostility to YouTube commentary.", "First-hand retrospective; attribution to influencers is the writer’s assessment."], ["19 June 2025 · PA-14", "A player describes ridicule from opponents, teammates and other Seraphine players after trying mid, and returning to support because of the experience.", "First-hand account; includes intra-community conduct."], ["12 November 2025 · PA-15", "A support player describes rude comments in three ranked matches. Replies describe both post-match flaming and supportive teammates.", "Contextual account: the post does not establish that the champion choice caused the insults."], ["1 December 2025 · PA-16", "A player describes frequently having Seraphine banned while hovering her and comments on Riot’s announced change to champion select.", "First-hand retrospective about bans; the platform announcement is independently sourced."]]}, "points": ["<a href=\"https://www.reddit.com/r/SeraphineMains/comments/jkk4gs/\">PA-09 — 29 October 2020: Launch-day account</a>", "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/jozaox/\">PA-10 — 6 November 2020: Early-release account</a>", "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/l0na80/\">PA-11 — 19 January 2021: Allied ban and personal insults</a>", "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/phhjzo/\">PA-12 — 4 September 2021: Ranked role dispute</a>", "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1faqo14/\">PA-13 — 6 September 2024: Retrospective participation impact</a>", "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1lfchcf/\">PA-14 — 19 June 2025: Role-based harassment including within fandom</a>", "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1ouvxxy/\">PA-15 — 12 November 2025: Ranked toxicity and mixed experiences</a>", "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1pbgzjo/\">PA-16 — 1 December 2025: Recurring allied bans and response to Riot announcement</a>"]},
      {"heading": "Riot’s response to allied-hover bans, lobby disruption and abusive communications", "paragraphs": ["Riot’s October 2025 Patch 25.20 notes associate allied-hover bans with increased reports, reduced win rates and a poorer reported experience. The pilot ran in North America and Oceania. Patch 25.24 subsequently announced global removal of allied-hover bans. Patch 26.1 introduced report-triggered detection for lobby hostage-taking, and Riot announced gameplay suspensions for sufficiently severe communications abuse starting in Patch 26.5. These are documented platform-wide interventions, not Seraphine-specific prevalence figures.", "The 1 December 2025 player account above independently illustrates why the hover-ban change mattered to at least one Seraphine player. See the <a href=\"/seraphine-player-abuse/\">analysis of the engineering changes and evidence limitations</a>."], "points": ["<a href=\"https://www.leagueoflegends.com/en-gb/news/game-updates/patch-25-20-notes/\">Riot — Patch 25.20: allied hover ban pilot</a>", "<a href=\"https://www.leagueoflegends.com/en-ph/news/dev/dev-ranked-2026/\">Riot — Ranked 2026 developer update</a>", "<a href=\"https://www.leagueoflegends.com/en-us/news/game-updates/patch-25-24-notes/\">Riot — Patch 25.24: global hover-ban change</a>", "<a href=\"https://www.leagueoflegends.com/en-gb/news/game-updates/patch-26-1-notes/\">Riot — Patch 26.1: lobby hostage detection</a>", "<a href=\"https://www.leagueoflegends.com/en-us/news/dev/dev-bans-for-severely-abusive-chat/\">Riot — Bans for severely abusive chat</a>", "<a href=\"https://support.riotgames.com/en-us/league-of-legends/security/player-reporting-guide-and-faq\">Riot — Player Reporting Guide and FAQ</a>", "<a href=\"https://www.riotgames.com/en/community-pact\">Riot — Community Pact</a>"]},
      {"heading": "Independent research on gendered player harassment", "paragraphs": ["A 2026 Vietnam League of Legends study surveyed 169 female players and interviewed 18 players; its abstract describes verbal abuse, gender stereotyping and reduced belonging. A broader North American survey of 182 women who play online games found that 56.6% reported sexual harassment and 45.6% reported witnessing it. A 2026 conference abstract based on ten interviews describes e-girl stereotyping, sabotage and exclusion. These studies provide context, not measurements of Seraphine-specific abuse."], "points": ["<a href=\"https://pubmed.ncbi.nlm.nih.gov/38712842/\">Zhou and Peterson — Women’s Experiences of Sexual Harassment in Online Gaming (2024 online; 2025 issue)</a>", "<a href=\"https://www.vjol.info.vn/jossh/en/article/view/146250/\">Nguyen et al. — Gender Discrimination in Virtual Gaming Communities: Vietnam’s League of Legends Community (2026)</a>", "<a href=\"https://www.muni.cz/en/research/publications/2557158\">Nguyenová — Harassment of women in the League of Legends community (2026 conference abstract)</a>"]}
    ],
    "references": [
      {"label": "PA-09 — 29 October 2020: Launch-day account", "url": "https://www.reddit.com/r/SeraphineMains/comments/jkk4gs/"},
      {"label": "PA-10 — 6 November 2020: Early-release account", "url": "https://www.reddit.com/r/SeraphineMains/comments/jozaox/"},
      {"label": "PA-11 — 19 January 2021: Allied ban and personal insults", "url": "https://www.reddit.com/r/SeraphineMains/comments/l0na80/"},
      {"label": "PA-12 — 4 September 2021: Ranked role dispute", "url": "https://www.reddit.com/r/SeraphineMains/comments/phhjzo/"},
      {"label": "PA-13 — 6 September 2024: Retrospective participation impact", "url": "https://www.reddit.com/r/SeraphineMains/comments/1faqo14/"},
      {"label": "PA-14 — 19 June 2025: Role-based harassment including within fandom", "url": "https://www.reddit.com/r/SeraphineMains/comments/1lfchcf/"},
      {"label": "PA-15 — 12 November 2025: Ranked toxicity and mixed experiences", "url": "https://www.reddit.com/r/SeraphineMains/comments/1ouvxxy/"},
      {"label": "PA-16 — 1 December 2025: Recurring allied bans and response to Riot announcement", "url": "https://www.reddit.com/r/SeraphineMains/comments/1pbgzjo/"},
      {"label": "Riot — Patch 25.20: allied hover ban pilot", "url": "https://www.leagueoflegends.com/en-gb/news/game-updates/patch-25-20-notes/"},
      {"label": "Riot — Ranked 2026 developer update", "url": "https://www.leagueoflegends.com/en-ph/news/dev/dev-ranked-2026/"},
      {"label": "Riot — Patch 25.24: global hover-ban change", "url": "https://www.leagueoflegends.com/en-us/news/game-updates/patch-25-24-notes/"},
      {"label": "Riot — Patch 26.1: lobby hostage detection", "url": "https://www.leagueoflegends.com/en-gb/news/game-updates/patch-26-1-notes/"},
      {"label": "Riot — Bans for severely abusive chat", "url": "https://www.leagueoflegends.com/en-us/news/dev/dev-bans-for-severely-abusive-chat/"},
      {"label": "Riot — Player Reporting Guide and FAQ", "url": "https://support.riotgames.com/en-us/league-of-legends/security/player-reporting-guide-and-faq"},
      {"label": "Riot — Community Pact", "url": "https://www.riotgames.com/en/community-pact"},
      {"label": "Zhou and Peterson — Women’s Experiences of Sexual Harassment in Online Gaming (2024 online; 2025 issue)", "url": "https://pubmed.ncbi.nlm.nih.gov/38712842/"},
      {"label": "Nguyen et al. — Gender Discrimination in Virtual Gaming Communities: Vietnam’s League of Legends Community (2026)", "url": "https://www.vjol.info.vn/jossh/en/article/view/146250/"},
      {"label": "Nguyenová — Harassment of women in the League of Legends community (2026 conference abstract)", "url": "https://www.muni.cz/en/research/publications/2557158"},
      {"label": "Seraphine Player Abuse — extended analysis", "url": "/seraphine-player-abuse/"},
      {"label":"Reddit — 30 October 2020","url":"https://www.reddit.com/r/SeraphineMains/comments/jl4et7/"},
      {"label":"Reddit — 6 May 2022","url":"https://www.reddit.com/r/SeraphineMains/comments/ujo0k0/"},
      {"label":"Reddit — 19 March 2023","url":"https://www.reddit.com/r/SeraphineMains/comments/11vff99/"},
      {"label":"Reddit — 8 March 2024","url":"https://www.reddit.com/r/SeraphineMains/comments/1b9tpnk/"},
      {"label":"Reddit — 21 July 2025","url":"https://www.reddit.com/r/SeraphineMains/comments/1m5ro9v/"},
      {"label":"Reddit — 26 December 2025","url":"https://www.reddit.com/r/SeraphineMains/comments/1pvy3d7/"},
      {"label":"Reddit — 30 March 2026","url":"https://www.reddit.com/r/SeraphineMains/comments/1s7zd7s/"},
      {"label":"Craisze — archived player comment","url":"/OSINT/YouTube/images/2026-11-30-youtube-craisze-seraphine-six-years-later-player-harassment-comment.png"},
      {
        "label": "TBSkyen — The Seraphine hate is wildly disproportionate (18 June 2021)",
        "url": "/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/#finding-tbskyen-acknowledges-the-hate-train-18-june-2021"
      },
      {
        "label": "NickyBoi — original public thread (6 January 2022)",
        "url": "https://x.com/NickyBoiYT/status/1478992366577012736"
      },
      {
        "label": "Riot — Champion Insights: Seraphine (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Full investigation — public acknowledgements and player consequences",
        "url": "/seraphine-lore-misinformation-investigation/"
      },
      {
        "label": "Original and revised biography evidence",
        "url": "/seraphine-lore-changes/"
      },
      {
        "label": "YouTube evidence register",
        "url": "/seraphine-youtube/"
      }
    ],
    "related": [
      "craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong",
      "seraphine-controversy",
      "seraphine-misinformation",
      "seraphine-helped-brackern-skarner",
      "seraphine-skarner-brackern-retcon",
      "seraphine-vs-2xko",
      "seraphine-wild-rift",
      "sources"
    ]
  },
  {
    "slug": "seraphine-vs-2xko",
    "title": "Seraphine vs 2XKO: 5.74M vs 912K YouTube Views — 6.29× for One Champion (0.658% of Launch-Era Roster)",
    "description": "5,739,260 sampled YouTube views for Seraphine’s 2020 controversy versus 912,333 for 2XKO’s end of active development — 6.29× as many views for one optional champion (0.658% of the launch-era roster).",
    "eyebrow": "COMPARATIVE AUDIENCE ANALYSIS · 29 NOVEMBER 2026",
    "lead": "<strong>5,739,260 views (12 videos) vs 912,333 views (14 videos) — 6.29× AS MANY VIEWS.</strong> One OPTIONAL champion (1 of 152; 0.658% of the roster at her October 2020 launch) within an existing free-to-play product versus an ENTIRE standalone Riot game reaching the end of active development. Recorded cumulative views as of 29 November 2026; the Seraphine sample has had longer to accumulate views.",
    "sections": [
      {
        "heading": "One optional feature versus an entire standalone product",
        "paragraphs": [
          "Seraphine is one playable champion within League of Legends. Players can choose other champions; purchasing her cosmetics is optional. 2XKO is an entire standalone free-to-play fighting game with its own gameplay systems, roster, art, infrastructure and development team.",
          "Seraphine was the 152nd playable champion, as documented in <a href=\"https://prtimes.jp/main/html/rd/p/000000167.000024470.html\">Riot's Japanese launch announcement</a>. At release, she represented 1 ÷ 152 × 100 = approximately <strong>0.658% of the champion roster</strong>. This measures roster share, not development cost, revenue or total game content.",
        ]
      },
      {
        "heading": "What Riot officially announced about 2XKO",
        "paragraphs": [
          "Riot's <a href=\"https://2xko.riotgames.com/en-gb/news/announcements/\">20 August 2026 announcement</a>, <em>2XKO Active Development Will End in December 2026</em>, set out the end of active development and continued server availability. In its <a href=\"https://2xko.riotgames.com/en-gb/news/game-updates/2xko-patch-notes-1-3-3b-november-12-2026/\">12 November 2026 patch notes</a>, Riot confirmed: <q>This will be the last patch before our end of active development</q>. It also confirmed that matchmaking servers would remain online until further notice.",
          "The comparison concerns the termination of active development."
        ]
      },
      {
        "heading": "Recorded audience comparison — 12 Seraphine videos versus 14 2XKO videos",
        "table": {
          "headers": [
            "Evidence sample",
            "Videos",
            "Approximate cumulative views"
          ],
          "rows": [
            [
              "2XKO — initial cancellation-related coverage",
              "13",
              "625,333"
            ],
            [
              "Dopey — additional 2XKO Short",
              "1",
              "287,000"
            ],
            [
              "2XKO — expanded sample",
              "14",
              "912,333"
            ],
            [
              "Seraphine — original 2020 coverage",
              "12",
              "5,739,260"
            ],
            [
              "Seraphine — expanded 2020–2026 investigation",
              "17",
              "~8,526,925"
            ]
          ]
        },
        "paragraphs": [
          "The original Seraphine sample alone accumulated approximately <strong>6.29 times</strong> the views of the expanded 2XKO sample, even after including Dopey's Short. Against the initial 13-video 2XKO sample, the figure is approximately 9.18 times. The expanded Seraphine investigation totals approximately 9.00 times the expanded 2XKO sample.",
          "In round terms: less than one million sampled views about the end of active development of an entire game, versus more than 5.7 million sampled views about one optional champion's release controversy. The later 2021–2026 Seraphine videos are kept separately identifiable rather than used to inflate the original release-period comparison."
        ]
      },
      {
        "heading": "The attention economy — whose career benefited?",
        "paragraphs": [
          "Skooch's 14 November 2020 video (09:58–10:13) explicitly acknowledges: <q>I know that I have milked her for every single view I can</q>, describing the topic as <q>the freest content</q>. TBSkyen's 12 October 2020 video (07:38–10:18) acknowledges: <q>I leverage a parasocial relationship with my audience to get people to subscribe to my Patreon.</q>",
          "Meanwhile, the original biography of 13 October 2020 states Seraphine's motivation: <q>because to her, everyone matters—especially those who are struggling.</q> Her original voice-over states: <q>The brackern fuel our city, our future... All I can do is <strong>sing</strong> their <strong>elegy</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a> was published before the backlash and provides the context omitted from the career-exploitation narrative.",
          "The audience comparison illustrates the scale of the commercial attention surrounding the controversy. The influencers' statements document their audience incentives; recorded views quantify the reach of the coverage.",
          "Read the <a href=\"/seraphine-skooch/\">Skooch examination</a>, <a href=\"/seraphine-tbskyen/\">TBSkyen examination</a> and <a href=\"/seraphine-youtube/\">complete Seraphine video evidence index</a>."
        ]
      },
      {
        "heading": "Product feedback, scope and information quality",
        "paragraphs": [
          "Cross-functional product teams assess audience feedback against evidence of product defects. Criticism of gameplay, commercial strategy and creative execution should be separated from historical claims about a fictional character. A high-engagement narrative can dominate feedback even when important evidence contradicts it.",
          "The Seraphine case documents genuine QA problems alongside the omission of published authorial intent. Riot's original Brackern storyline was ultimately replaced."
        ]
      },
      {
        "heading": "Evidence basis and comparison boundaries",
        "paragraphs": [
          "The 2XKO figures are taken from the 29 November 2026 comparison record; the original 13-video aggregate and additional Dopey Short are preserved separately. Individual 2XKO video titles, counts and screenshot filenames have not yet been recovered in full for publication. The Seraphine figures are taken from the investigation's video evidence register.",
          "The comparison measures cumulative views across the selected samples. The 2020 Seraphine videos have had a longer accumulation period than the 2026 2XKO coverage.",
          "<strong>0.658% of the launch-era champion roster vs an entire standalone game: 5,739,260 views (12 videos) vs 912,333 views (14 videos) — 6.29× as many sampled views.</strong>"
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — 2XKO announcements (20 August 2026 end-of-active-development announcement)",
        "url": "https://2xko.riotgames.com/en-gb/news/announcements/"
      },
      {
        "label": "Riot — 2XKO Patch Notes 1.3.3b (12 November 2026)",
        "url": "https://2xko.riotgames.com/en-gb/news/game-updates/2xko-patch-notes-1-3-3b-november-12-2026/"
      },
      {
        "label": "Riot — Champion Insights: Seraphine (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Seraphine YouTube evidence index",
        "url": "/seraphine-youtube/"
      },
      {
        "label": "Full investigation",
        "url": "/seraphine-lore-misinformation-investigation/"
      }
    ],
    "related": [
      "league-of-legends-business-model",
      "seraphine-marketing-controversy",
      "seraphine-release-controversy",
      "seraphine-controversy",
      "seraphine-misinformation",
      "seraphine-helped-brackern-skarner",
      "sources"
    ]
  },
  {
    "slug": "craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong",
    "title": "Craisze’s “Seraphine Six Years Later: An Academic Retrospective on How Everything Went Wrong” — Six Years of Misinformation Propagation",
    "description": "Craisze calls a revised passage Seraphine’s “original lore” and says she used the Brackern for fame. Which canon source gives her that motive?",
    "eyebrow": "DOWNSTREAM MISINFORMATION PROPAGATION · 11 OCTOBER 2026",
    "lead": "Why revisit Seraphine on 11 October 2026? At 03:23–03:32, <a href=\"/craisze/\">Craisze</a> explains, <q>With the comeback of K/DA on the horizon, I want to focus on Seraphine as a marketing device and the two completely different fantasies that were sold to the players in 2020.</q> By 15:35, he accuses Seraphine of using the Brackern for fame without citing a single canon source for that motive. <a href=\"#finding-k-da-the-musicverse-and-negative-bandwagon-attention-farming\">Who stood to gain from reviving that accusation six years later?</a>",
    "sections": [
      {
        "heading": "Hatred left unchecked — six years later",
        "paragraphs": [
          "<strong>31 December 2026 — Google cites the corrections to Craisze’s “academic” retrospective.</strong> For <code>craisze seraphine</code>, Google’s AI Overview <a href=\"/OSINT/gemini/craisze-seraphine-2026-12-31/2026-12-31-google-craisze-seraphine-ai-misinformation-fact-check-02.webp\">linked the fact-check</a> and explained that the video “blurs biography revisions with original lore”. It also highlighted the conflict between the accusation at 15:35 and Riot’s earlier explanation. <a href=\"/seraphine-gemini/#google-ai-cites-our-craisze-investigation\">See Google’s answer, its source card and the four screenshots</a>.",
          "Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "Revised biography, 29 October 2020: <q>Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "At 15:05 Craisze calls this Seraphine’s <q>original lore</q>. At 15:17 he uses the ELEGY from the revision. By 15:35 he has turned a warning about unchecked hatred into an accusation that Seraphine exploited the Brackern <q><span data-nosnippet=\"\">to build her own fame and success</span></q>."
        ]
      },
      {
        "heading": "Video evidence — 11 October 2026",
        "table": {
          "headers": [
            "Evidence field",
            "Recorded detail"
          ],
          "rows": [
            [
              "Title",
              "Seraphine Six Years Later: An academic retrospective on how everything went wrong"
            ],
            [
              "Influencer",
              "Craisze"
            ],
            [
              "Published",
              "11 October 2026"
            ],
            [
              "Duration",
              "22:38"
            ],
            [
              "Views",
              "≈61,000"
            ],
            [
              "Likes",
              "≈1,300"
            ],
            [
              "Capture date",
              "29 November 2026"
            ],
            [
              "Academic context",
              "Description states the essay was originally written for an aesthetics and storytelling class as part of the influencer's master's degree in global cross-media cultures."
            ]
          ]
        },
        "paragraphs": [
          "<a href=\"/OSINT/YouTube/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/transcript.txt\">Full timestamped transcript, 00:00–22:37</a>."
        ]
      },
      {
        "heading": "12:29 — Marketing and misalignments: cross-examination",
        "paragraphs": [
          "<a href=\"/OSINT/YouTube/images/2026-10-11-youtube-craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong-12m29s.png\"><img src=\"/OSINT/YouTube/images/2026-10-11-youtube-craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong-12m29s.png\" alt=\"Craisze’s retrospective paused at 12:29 of 22:37 during Marketing and misalignments.\" width=\"1080\" height=\"2340\" loading=\"lazy\" decoding=\"async\" style=\"display:block;width:min(100%,300px);height:auto\" /></a>",
          "The supplied screenshot captures the video at <a href=\"/OSINT/YouTube/images/2026-10-11-youtube-craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong-12m29s.png\">12:29 / 22:37 — Marketing and misalignments</a>, immediately before the historical video montage examined below. The visible subtitles introduce the discussion of Seraphine’s lore. The comments panel displays 247 comments and an earlier edited comment questioning the retrospective’s independent scrutiny of historical influencer claims.",
          "The screenshot is a record of the video position and public discussion. The historical lore claims themselves are examined against Riot’s original publications in the timestamped evidence below.",
          "Archived screenshot, 12:29 / 22:37 — <code>public/OSINT/YouTube/images/2026-10-11-youtube-craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong-12m29s.png</code> (PNG, 1,080 × 2,340 pixels). PNG SHA-256: <code>d9b988d21fcc4c3c7b354611de07ce051d4fdb60907c3386f1c62f9d6d398b1e</code>. Original capture: 1000368657.png (WebP, 709 × 1536 pixels). Original SHA-256: <code>3818d08c491674f0ee8a2bcb89f1f1cbb729b262b247656ea727e1171108f764</code>."
        ]
      },
      {
        "heading": "How historical influencer accusations enter the retrospective",
        "table": {
          "headers": [
            "Timestamp",
            "Evidence",
            "Significance"
          ],
          "rows": [
            [
              "12:32–12:40",
              "Historical clip: “A baseless money-hungry demon”",
              "Moral and financial accusation introduced through earlier commentary."
            ],
            [
              "12:42–12:50",
              "Historical clip questions the source of her money.",
              "Repeats the financial-motivation framing."
            ],
            [
              "12:52–13:13",
              "Historical clip: “well, but how can this benefit me?”",
              "Presents alleged selfishness as the character's first reaction."
            ],
            [
              "14:58–15:02",
              "“as we saw by the creators I showed earlier”",
              "Explicitly refers back to the montage before narrating the lore."
            ],
            [
              "15:29–15:35",
              "“to build her own fame and success”",
              "Repeats the personal-gain accusation in the essay's own narration, despite its lack of support in Riot Games’ primary-source evidence and its contradiction of Seraphine’s documented motivation."
            ],
            [
              "15:52–16:02",
              "Quotes a Redditor's comparison of the original and revised lore.",
              "The comment compares her knowledge before and after the revision. It says nothing about pursuing fame."
            ]
          ]
        },
        "paragraphs": [
          "At 13:11, an earlier commentator puts the question <q><span data-nosnippet=\"\">well, but how can this benefit me?</span></q> into Seraphine’s mouth. At 14:58 Craisze refers back to <q>the creators I showed earlier</q>. At 15:35 he gives that imagined motive a name in his own narration — <q><span data-nosnippet=\"\">fame and success</span></q>.",
          "The Reddit comment he quotes at 15:52–16:02 concerns what Seraphine knew about the crystal. Where does the Redditor say she wanted to become famous? The original speakers and timestamps for each clip in the montage have yet to be identified."
        ]
      },
      {
        "heading": "Original lore versus revised lore — a concrete version error",
        "table": {
          "headers": [
            "13 October 2020 — original",
            "29 October 2020 — revised"
          ],
          "rows": [
            [
              "The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.",
              "Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish."
            ]
          ]
        },
        "paragraphs": [
          "Riot changed <q>had spoken</q> to <q>had SUNG an ELEGY</q> on 29 October 2020. That is revision #3. Craisze compares <strong>ZERO of the SIX biography revisions</strong> side by side. A comparison of those two sentences alone would have caught his error at 15:17.",
          "Revision #5: <q>Seraphine hoped the crystal’s voice would be among them.</q> Revision #6: <q>because to her, everyone deserves to be heard—especially those who are struggling.</q> Neither passage is presented in the timestamped transcript. Compare the <a href=\"/seraphine-lore-changes/\">six identified biography revisions</a>."
        ]
      },
      {
        "heading": "To build her own fame and success? Compare the primary evidence",
        "paragraphs": [
          "Craisze, 15:29–15:35: <q><span data-nosnippet=\"\">Seraphine heard their anguish, and instead of helping them, she is using it to unite the people of Zaun and Piltover and to build her own fame and success.</span></q>",
          "<strong>“Instead of helping them”</strong> assumes she could rescue them. On 12 October 2020, Riot addressed that very question in <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine</a>. <q>She may not be able to save them, but that doesn’t mean she doesn’t care for them—or for her fellow citizens.</q>",
          "<strong><span data-nosnippet=\"\">“and to build her own fame and success.”</span></strong> Which canon source gives her that motive? Craisze cites <strong>ZERO</strong>. Riot gives her a reason for singing in the same article. <q>She wants to connect with others and elevate them</q>.",
          "The <a href=\"/seraphine-original-lore/\">13 October 2020 biography</a> spells out what Seraphine wanted. <q>She wanted to mend, to unite.</q> It then tells us what happened. <q>Seraphine has become the premier star in both Piltover and Zaun.</q> Craisze takes the outcome of her performances and turns it into her reason for performing. The original ending gives the reason in plain English — <q>because to her, everyone matters—especially those who are struggling.</q>",
          "Riot also explains why her response to the Brackern took the form of music. <q>SONG is important to the brackern, and that SONG continues from their crystals.</q> In her original <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>, Seraphine says, <q>The brackern fuel our city, our future... All I can do is SING their ELEGY.</q> In <a href=\"/seraphine-standing-room-only/\">Standing Room Only</a> on 29 October, her closing words are <q>But I won't ever stop trying to listen.</q> See <a href=\"/seraphine-helped-brackern-skarner/\">how Seraphine helped the Brackern</a>.",
          "<strong>Academic incompetence.</strong> Craisze says he wrote the essay for a class on aesthetics and storytelling during his master’s degree. He quotes the wrong version of the biography, omits Riot’s explanation of what Seraphine could do for the Brackern and substitutes an earlier commentator’s accusation for her stated motive. What was the academic basis for adding those eight words at 15:35?"
        ]
      },
      {
        "heading": "K/DA, the Musicverse and negative bandwagon attention farming",
        "paragraphs": [
          "Where was Seraphine in the latest K/DA and Musicverse plans? Fans were already asking why she was missing when Craisze published his retrospective on 11 October 2026. At 18:47–18:58, after discussing Heartsteel’s comeback and True Damage’s Worlds anthem, he says <q>a K/DA return is also lurking around the corner.</q>",
          "At 19:07–19:10 he says he admires the excitement around all three groups. Yet the accusation he revived about Seraphine was already six years old. This time it came with the word “academic” in the title.",
          "Craisze used the renewed interest in K/DA and the Musicverse to revisit the Seraphine controversy. He piled on more Seraphine hate. At 12:32 he replayed a clip calling her <q><span data-nosnippet=\"\">A baseless money-hungry demon</span></q>. At 15:35 he repeated the accusation of personal gain in his own words, citing ZERO canon sources for it.",
          "Ten days after the upload, a <a href=\"/seraphine-deicideares/#22-october-2026--the-original-claim\">21 October Twitter (X) post</a> criticised League YouTubers for ignoring developer blogs and fuelling the hate train. It drew ~414,000 views. On 22 October, Ares quoted that post and wrote, <q>Some people genuinely have no idea how much she clashed with the old lore it’s insane.</q>",
          "<a href=\"/seraphine-deicideares/#attention-and-corrections--the-recorded-disparity\">The 22 October claim drew ~263,300 views and ~14,000 likes</a>. The <a href=\"/seraphine-deicideares/#29-october-2026--five-surviving-sources-offered\">29 October reply offering FIVE surviving primary sources</a> received 31 views. Craisze’s retrospective had reached ~61,000 views and ~1,300 likes by 29 November.",
          "The <a href=\"/seraphine-gemini/#google-ai-cites-our-deicideares-investigation\">31 December AI Overview for <code>deicideares seraphine</code></a> cited the investigation and profile. Google showed the fact-check first on page 1."
        ]
      },
      {
        "heading": "Academic marketing criticism versus historical lore evidence",
        "paragraphs": [
          "Craisze cites Block and Lovegrove and Ivanescu when discussing virtual influencers, parasocial relationships, commercialisation and transmedia storytelling. Who does he cite for Seraphine’s desire for fame? His earlier clips supply the accusation. Riot’s writing supplies her motive.",
          "At 16:08–16:12 and 16:38–16:47, the essay describes the lore revisions as entirely driven by audience reception and presents the original Runeterra character as fundamentally misaligned with the marketing persona. Riot's 12 October developer explanation predates the release backlash and already establishes empathy. The separate voice-line correction and the six biography edits should not be conflated with a complete reversal of that original intended personality.",
          "At 13:36–13:45 and 16:49–16:54, the essay treats the Sona comparison as near identity; the earlier montage includes both negative comparisons and a contrasting positive observation about the pop-star concept. Criticism of gameplay and marketing is distinct from evidence establishing historical lore claims."
        ]
      },
      {
        "heading": "The same irony as TBSkyen — six years later",
        "paragraphs": [
          "TBSkyen's 18 June 2021 trilogy acknowledges disproportionate hostility, repeats a career-exploitation accusation that contradicts Riot’s primary-source evidence and twice identifies Seraphine's altruistic motivation. In Part 1 he describes comments containing slurs and violent insults; in Part 2 he states <q>she starts performing hoping to heal the city she loves</q>; in Part 3 the on-screen subtitle describes love for her home cities as her driving motivation.",
          "At 20:17–20:26 Craisze says, <q>I despise the hatred that this fandom has ingrained in them.</q> Yet at 15:29–15:35 he repeats the accusation that helped fuel it. He accuses a fictional singer of exploiting others for personal gain. Who actually used that controversy for a master’s assignment and a YouTube video that drew ~61,000 views?",
          "Compare <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/seraphine-nickyboi/\">NickyBoi's 2022 public acknowledgement</a>."
        ]
      },
      {
        "heading": "November 2026 — a player reports bullying for liking Seraphine",
        "paragraphs": [
          "A screenshot dated 30 November 2026 records a public comment under <a href=\"/OSINT/YouTube/images/2026-11-30-youtube-craisze-seraphine-six-years-later-player-harassment-comment.png\">Craisze’s 11 October 2026 retrospective</a>. The comment displays six likes and dates approximately to October 2026.",
          "<q>I play the game just for fun, and I love Seraphine ❤️I feel joy when playing with her, cause shes really cute lol, sometimes I feel like its me and her against the world (fanbase. Been bullied a lot for liking her)</q>",
          "The replies express sympathy and describe a similar experience in the respondent’s household. The account appears under the same retrospective that condemns fandom hatred at 20:17–20:26. <a href=\"/seraphine-player-harassment/\">Player harassment evidence</a> · <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Video examination</a>.",
          "Original file: 1000294381.png."
        ],
        "image": {
          "src": "/OSINT/YouTube/images/2026-11-30-youtube-craisze-seraphine-six-years-later-player-harassment-comment.png",
          "alt": "YouTube comment describing bullying for liking Seraphine.",
          "caption": "Player account under Craisze’s October 2026 retrospective. Screenshot recorded 30 November 2026 (1000294381.png)."
        }
      },
      {
        "heading": "30 November 2026 — correction-list comment visibility incident",
        "paragraphs": [
          "Six screenshots captured on 30 November 2026 document efforts to post the Wikipedia and League of Legends Wiki correction register in the comments of <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/#finding-video-evidence-11-october-2026\">Craisze’s retrospective</a>. The video is paused at 04:45 / 22:38 throughout the captures.",
          "At 15:37, the account @RundasRework displays a newly posted reply beginning <q>Yes my comments keep getting deleted.</q> The reply contains corrections derived from Riot’s original publications and contemporary reporting, including Champion Insights, Dreamsong, the six biography revisions, unsupported complicity framing, the original elegy, Standing Room Only, Clan Ferros and the likeness-allegation chronology.",
          "At 15:38, the capture instead shows the newly posted reply <q>My comments keep getting deleted. Log.</q> and the application’s Reply added confirmation. The longer correction list disappeared repeatedly. The removal mechanism remains unidentified.",
          "Another commenter, displayed as @typicalphathom, writes <q>There's absolutely nothing academic about this misinformation hitpiece</q>. This is a public audience criticism captured alongside the correction attempts. Golden Doggy uses the YouTube handle @typicalphathom.",
          "The earlier edited comment challenging the retrospective’s historical analysis remains visible in the final captures. This incident adds a dated record of correction dissemination to the existing Reddit visibility incident and the <a href=\"/seraphine-player-harassment/\">player harassment evidence</a>."
        ],
        "table": {
          "headers": [
            "Capture",
            "Device-displayed time",
            "Visible evidence"
          ],
          "rows": [
            [
              "2026-11-30-youtube-craisze-correction-list-introduction-01.png",
              "15:37",
              "Newest comments: @typicalphathom criticises the retrospective; the newly posted reply reports comments being deleted and begins the wiki correction list."
            ],
            [
              "2026-11-30-youtube-craisze-correction-list-canonical-history-02.png",
              "15:37",
              "Continuation: biography revisions, unsupported complicity framing, original elegy, Standing Room Only, Clan Ferros and accuser employment correction."
            ],
            [
              "2026-11-30-youtube-craisze-correction-list-likeness-chronology-03.png",
              "15:37",
              "Continuation: 2019/2020 dating correction, Sidhu’s earlier acknowledgement, Riot response and regional reception."
            ],
            [
              "2026-11-30-youtube-craisze-correction-list-ending-04.png",
              "15:37",
              "End of the correction list and the earlier edited comment challenging the retrospective’s historical analysis."
            ],
            [
              "2026-11-30-youtube-craisze-correction-list-ending-newest-05.png",
              "15:37",
              "Newest comments view showing the final two corrections and the earlier edited comment."
            ],
            [
              "2026-11-30-youtube-craisze-comment-visibility-incident-06.png",
              "15:38",
              "Newest comments: a new short reply reads “My comments keep getting deleted. Log.” with the Reply added confirmation; the long correction-list reply is absent from this visible view."
            ]
          ]
        }
      },
      {
        "heading": "Correction dissemination exhibit 1 — 15:37",
        "paragraphs": [
          "Newest comments: @typicalphathom criticises the retrospective; the newly posted reply reports comments being deleted and begins the wiki correction list."
        ],
        "image": {
          "src": "/OSINT/YouTube/images/2026-11-30-youtube-craisze-correction-list-introduction-01.png",
          "alt": "Newest comments: @typicalphathom criticises the retrospective; the newly posted reply reports comments being deleted and begins the wiki correction list.",
          "caption": "Craisze retrospective comments — 30 November 2026, 15:37, exhibit 1 of 6."
        }
      },
      {
        "heading": "Correction dissemination exhibit 2 — 15:37",
        "paragraphs": [
          "Continuation: biography revisions, unsupported complicity framing, original elegy, Standing Room Only, Clan Ferros and accuser employment correction."
        ],
        "image": {
          "src": "/OSINT/YouTube/images/2026-11-30-youtube-craisze-correction-list-canonical-history-02.png",
          "alt": "Continuation: biography revisions, unsupported complicity framing, original elegy, Standing Room Only, Clan Ferros and accuser employment correction.",
          "caption": "Craisze retrospective comments — 30 November 2026, 15:37, exhibit 2 of 6."
        }
      },
      {
        "heading": "Correction dissemination exhibit 3 — 15:37",
        "paragraphs": [
          "Continuation: 2019/2020 dating correction, Sidhu’s earlier acknowledgement, Riot response and regional reception."
        ],
        "image": {
          "src": "/OSINT/YouTube/images/2026-11-30-youtube-craisze-correction-list-likeness-chronology-03.png",
          "alt": "Continuation: 2019/2020 dating correction, Sidhu’s earlier acknowledgement, Riot response and regional reception.",
          "caption": "Craisze retrospective comments — 30 November 2026, 15:37, exhibit 3 of 6."
        }
      },
      {
        "heading": "Correction dissemination exhibit 4 — 15:37",
        "paragraphs": [
          "End of the correction list and the earlier edited comment challenging the retrospective’s historical analysis."
        ],
        "image": {
          "src": "/OSINT/YouTube/images/2026-11-30-youtube-craisze-correction-list-ending-04.png",
          "alt": "End of the correction list and the earlier edited comment challenging the retrospective’s historical analysis.",
          "caption": "Craisze retrospective comments — 30 November 2026, 15:37, exhibit 4 of 6."
        }
      },
      {
        "heading": "Correction dissemination exhibit 5 — 15:37",
        "paragraphs": [
          "Newest comments view showing the final two corrections and the earlier edited comment."
        ],
        "image": {
          "src": "/OSINT/YouTube/images/2026-11-30-youtube-craisze-correction-list-ending-newest-05.png",
          "alt": "Newest comments view showing the final two corrections and the earlier edited comment.",
          "caption": "Craisze retrospective comments — 30 November 2026, 15:37, exhibit 5 of 6."
        }
      },
      {
        "heading": "Correction dissemination exhibit 6 — 15:38",
        "paragraphs": [
          "Newest comments: a new short reply reads “My comments keep getting deleted. Log.” with the Reply added confirmation; the long correction-list reply is absent from this visible view."
        ],
        "image": {
          "src": "/OSINT/YouTube/images/2026-11-30-youtube-craisze-comment-visibility-incident-06.png",
          "alt": "Newest comments: a new short reply reads “My comments keep getting deleted. Log.” with the Reply added confirmation; the long correction-list reply is absent from this visible view.",
          "caption": "Craisze retrospective comments — 30 November 2026, 15:38, exhibit 6 of 6."
        }
      },
      {
        "heading": "Six-year propagation — a dated downstream example",
        "table": {
          "headers": [
            "Period",
            "Documented evidence"
          ],
          "rows": [
            [
              "October–November 2020",
              "Original Riot sources, subsequent influencer interpretations and incomplete revision comparisons."
            ],
            [
              "18 June 2021",
              "TBSkyen trilogy repeats the career-exploitation accusation contradicted by Riot’s primary-source evidence whilst acknowledging altruistic motivation and toxicity."
            ],
            [
              "6 January 2022",
              "NickyBoi publicly acknowledges feeling that he had helped encourage the cycle of hatred."
            ],
            [
              "11 October 2026",
              "Craisze's retrospective reuses earlier videos and Reddit posts, repeating the personal-gain accusation that contradicts Riot’s primary-source evidence."
            ],
            [
              "November 2026",
              "By 29 November the retrospective had ~61,000 views. A 30 November screenshot records a player describing bullying for liking Seraphine in the comments."
            ],
            [
              "31 December 2026",
              "Google’s AI Overview cited Seraphine Lore under “Pushback and fact-checks” and summarised both corrections to the retrospective."
            ]
          ]
        },
        "paragraphs": [
          "The <a href=\"/october-2026-source-provenance/\">October 2026 Twitter exchange</a> records the old-lore accusation and the replies offering the original sources.",
          "See <a href=\"/seraphine-misinformation/\">the wider misinformation propagation analysis</a> and <a href=\"/seraphine-lore-misinformation-investigation/\">the complete investigation</a>."
        ]
      },
      {
        "heading": "Audience evidence — expanded 18-video sample",
        "table": {
          "headers": [
            "Sample",
            "Approximate cumulative views"
          ],
          "rows": [
            [
              "Original 12-video 2020 publication sample",
              "5,739,260"
            ],
            [
              "TBSkyen trilogy — 18 June 2021",
              "2,092,000"
            ],
            [
              "Craisze retrospective — 11 October 2026",
              "61,000"
            ],
            ["TBSkyen January 2021 review (recorded 21 November 2026)", "318,790"],
            ["Necrit — How Riot Fixed Seraphine (22 December 2022)", "315,875"],
            ["Expanded 18-video sample", "~8,526,925"]
          ]
        },
        "paragraphs": [
          "The 18 videos include the original 12 from 2020, four by TBSkyen in 2021, Necrit’s 2022 follow-up and Craisze’s 2026 retrospective. The figures count views across all 18 videos."
        ]
      }
    ],
    "references": [
      {"label":"Craisze — archived frame at 12:29 (11 October 2026)","url":"/OSINT/YouTube/images/2026-10-11-youtube-craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong-12m29s.png"},
      {
        "label": "Riot — Champion Insights: Seraphine (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Original and revised biography comparison",
        "url": "/seraphine-lore-changes/"
      },
      {
        "label": "Historical Seraphine voice-over record",
        "url": "https://wiki.leagueoflegends.com/en-us/Seraphine/History"
      },
      {
        "label": "NickyBoi — 6 January 2022 public acknowledgement",
        "url": "https://x.com/NickyBoiYT/status/1478992366577012736"
      },
      {
        "label": "Full investigation",
        "url": "/seraphine-lore-misinformation-investigation/"
      }
    ],
    "related": [
      "seraphine-player-harassment",
      "seraphine-misinformation",
      "seraphine-controversy",
      "seraphine-lore-changes",
      "seraphine-helped-brackern-skarner",
      "tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1",
      "tbskyen-seraphines-lore-makes-her-toothless-part-2",
      "tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3",
      "sources"
    ]
  },
  {
    "slug": "tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3",
    "title": "TBSkyen’s “Seraphine Looks Out of Place in Piltover and Zaun” — Selective Evidence and Contradictory Claims",
    "description": "TBSkyen’s third Seraphine Short displays official concept art and explicitly acknowledges her altruistic motivation, contradicting the career-exploitation accusation in his first Short and corroborating Riot’s documented characterisation.",
    "eyebrow": "INFLUENCER CROSS-EXAMINATION · 18 JUNE 2021",
    "lead": "<strong>SELECTIVE PRESENTATION OF PRIMARY-SOURCE EVIDENCE — 18 June 2021, 00:27.</strong> Over EIGHT MONTHS after Champion Insights, the concept artwork is shown without the article’s crucial Brackern and empathy explanation. In <em>Seraphine looks out of place in Piltover and Zaun (Part 3) || #shorts</em>, TBSkyen displays official Seraphine concept artwork and describes love for her home cities as her driving motivation. Compare that acknowledgement with the career-exploitation accusation presented in Part 1 on the very same day, which contradicts Riot’s documented characterisation.",
    "featuredImage": {
      "src": "/OSINT/YouTube/images/2021-06-18-youtube-tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3.png",
      "alt": "TBSkyen’s Part 3 Short paused at 00:27, showing official Seraphine concept art and subtitles identifying love for her home cities as her driving motivation.",
      "caption": "TBSkyen — 18 June 2021, Part 3 (00:27 / 00:59). Over EIGHT MONTHS after Riot published Champion Insights: Seraphine on 12 October 2020, TBSkyen displays official concept artwork originating from that article whilst omitting its crucial narrative explanations concerning Seraphine’s EMPATHY, the Brackern’s SONG and her inability to rescue them. His own subtitles explicitly acknowledge that LOVE for her home cities is her driving motivation, despite repeating the career-exploitation accusation in Part 1 of the SAME-DAY trilogy. SELECTIVE PRESENTATION OF PRIMARY-SOURCE EVIDENCE. His audience was shown the artwork, but not the accompanying narrative context that directly challenged the exploitation narrative. Approximately 825,000 views on this Short alone; 2.092 million across the trilogy, recorded 29 November 2026. To power whose career, exactly? Screenshot recorded 30 November 2026."
    },
    "sections": [
      {
        "heading": "Hatred left unchecked — the satire writes itself",
        "paragraphs": [
          "Seraphine’s original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "Revised biography, 29 October 2020: <q>Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "Both versions predate the June 2021 Shorts. Part 1 acknowledges disproportionate hostility, whilst Parts 2 and 3 acknowledge the character’s altruistic motivation."
        ]
      },
      {
        "heading": "Video evidence — 18 June 2021",
        "table": {
          "headers": [
            "Evidence field",
            "Recorded detail"
          ],
          "rows": [
            [
              "Title",
              "Seraphine looks out of place in Piltover and Zaun (Part 3) || #shorts"
            ],
            [
              "Channel",
              "TBSkyen Shorts"
            ],
            [
              "Published",
              "18 June 2021"
            ],
            [
              "Views",
              "≈825,000"
            ],
            [
              "Likes",
              "≈41,000"
            ],
            [
              "Capture date",
              "29 November 2026"
            ],
            [
              "Visual evidence",
              "00:27 — official Seraphine concept art and on-screen subtitle"
            ]
          ]
        },
        "paragraphs": [
          "Publication and engagement figures are taken from the supplied YouTube screenshot. The wording at 00:27 is preserved from the on-screen subtitle rather than the imperfect automated transcript."
        ]
      },
      {
        "heading": "Three Shorts — the same-day contradiction",
        "table": {
          "headers": [
            "Part",
            "TBSkyen’s own words"
          ],
          "rows": [
            [
              "Part 1 — 00:28–00:34",
              "“accidentally implying that she's abusing the soul of one of skarner's people to power her career”"
            ],
            [
              "Part 2 — 00:26–00:31",
              "“she starts performing hoping to heal the city she loves”"
            ],
            [
              "Part 3 — 00:25–00:29; subtitle visible at 00:27",
              "“And when a love of the cities she calls her home is the driving force that motivates her, that's kinda disappointing.”"
            ]
          ]
        },
        "paragraphs": [
          "The first statement is an interpretation of the implications of Riot’s writing. The next two explicitly identify an altruistic driving motivation. The acknowledged altruistic motivation contradicts the career-advancement interpretation.",
          "The original biography states: <q>because to her, everyone matters—especially those who are struggling.</q> Her original voice-over says: <q>The brackern fuel our city, our future... All I can do is SING their ELEGY.</q> See the <a href=\"/seraphine-helped-brackern-skarner/\">original narrative evidence</a>."
        ]
      },
      {
        "heading": "The concept artwork and the original developer article",
        "paragraphs": [
          "The 30 November 2026 capture (original file 1000294167.png) fixes both the official concept artwork and the acknowledgement of altruistic motivation to 00:27 / 00:59. The visible subtitle reads: “And when a love of the cities she calls her home is the driving force that motivates her, that's kinda disappointing.” The pictured design matches the left-hand concept exploration visible in NickyBoi’s 10:07 capture. This documents overlap in visual source material alongside the omitted narrative context.",
          "At 00:27, the video displays material labelled “Official Seraphine concept art”. Riot included this concept artwork in <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\"><em>Champion Insights: Seraphine</em></a>, published on 12 October 2020.",
          "At 00:29–00:33, TBSkyen discusses the alternative designs: <q>especially when her concept art shows versions that clearly understand the importance of connecting her to her home culture</q>.",
          "Riot’s developer article discusses not only regional design but also Seraphine’s empathy, Brackern song, her connection to the crystal and her inability to rescue the trapped souls. These are directly relevant to Part 1’s interpretation. The artwork documents the same selective-source pattern examined in the <a href=\"/seraphine-nickyboi/\">NickyBoi cross-examination</a>."
        ]
      },
      {
        "heading": "K/DA, regional design and Sona — what Riot actually documented",
        "paragraphs": [
          "At 00:05–00:13, TBSkyen suggests that Seraphine exists primarily as a vehicle for K/DA and that the champion’s design was developed backwards from the skin.",
          "In Champion Insights, narrative writer Rayla “Jellbug” Heide explicitly states that <q>the first pitch in my head was that she was a singer from Piltover and Zaun.</q> This directly establishes the writer’s initial Runeterra conception.",
          "Concept artist Anna “Newmilky” Nikonova also describes the deliberate effort to connect Seraphine and her music to the cities and their technology. The article explains that the platform was introduced to differentiate her silhouette and enable expressive animations. The stated design considerations directly address the visual critique."
        ]
      },
      {
        "heading": "The champion designed to address hostility",
        "paragraphs": [
          "In the same 12 October 2020 article, gameplay designer Jeevun “Jag” Sidhu recalls a period when he thought <q>everyone hated each other when they played League</q>. He explains that Seraphine’s design was intended to address that problem by rewarding cooperation.",
          "On 18 June 2021, Part 1 acknowledges: <q>when i get comments about seraphine there's like an 80 percent chance that i have to delete them because they contain some kind of slur or violent insult</q>.",
          "The irony is that a champion designed around empathy and cooperation became the subject of precisely the kind of hostility her design sought to address. Meanwhile, the same trilogy repeated a career-exploitation accusation contradicted by Riot’s primary-source evidence alongside explicit acknowledgements of her altruistic motivation."
        ]
      },
      {
        "heading": "The reach of the trilogy",
        "table": {
          "headers": [
            "Short",
            "Views",
            "Likes"
          ],
          "rows": [
            [
              "Part 1 — The Seraphine hate is wildly disproportionate",
              "936,000",
              "70,000"
            ],
            [
              "Part 2 — Seraphine’s lore makes her toothless",
              "331,000",
              "24,000"
            ],
            [
              "Part 3 — Seraphine looks out of place in Piltover and Zaun",
              "825,000",
              "41,000"
            ],
            [
              "Total (approximate)",
              "2,092,000",
              "135,000"
            ]
          ]
        },
        "paragraphs": [
          "Figures captured 29 November 2026; displayed counts are rounded. All three Shorts were published on 18 June 2021.",
          "The audit compares the public lore claims against published narrative sources."
        ]
      },
      {
        "heading": "Six years later — the same personal-gain interpretation",
        "paragraphs": [
          "On 11 October 2026, Craisze's retrospective reused historical influencer clips (12:32–13:25) and Reddit posts (15:52–16:02), then asserted (15:29–15:35) that Seraphine acts <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. At 20:17–20:26, the same essay condemns fandom hatred. This documents the recurrence of the earlier interpretation six years later.",
          "The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>",
          "Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Champion Insights: Seraphine (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Original lore and source chronology",
        "url": "/seraphine-original-lore/"
      },
      {
        "label": "Six biography revisions",
        "url": "/seraphine-lore-changes/"
      },
      {
        "label": "Part 1 — The Seraphine hate is wildly disproportionate",
        "url": "/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/"
      },
      {
        "label": "Part 2 — Seraphine’s lore makes her toothless",
        "url": "/tbskyen-seraphines-lore-makes-her-toothless-part-2/"
      },
      {
        "label": "Full TBSkyen cross-examination",
        "url": "/seraphine-tbskyen/"
      }
    ],
    "related": [
      "tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1",
      "tbskyen-seraphines-lore-makes-her-toothless-part-2",
      "craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong",
      "seraphine-helped-brackern-skarner",
      "seraphine-misinformation",
      "seraphine-lore-changes"
    ]
  },
  {
    "slug": "tbskyen-seraphines-lore-makes-her-toothless-part-2",
    "title": "TBSkyen’s “Seraphine’s Lore Makes Her Toothless” — Part 2 Contradicts Part 1",
    "description": "Compare TBSkyen’s Seraphine lore makes her toothless Short with his same-day career-exploitation accusation contradicted by Riot’s primary-source evidence, the original Brackern lore and omitted biography revisions.",
    "eyebrow": "INFLUENCER CROSS-EXAMINATION · 18 JUNE 2021",
    "lead": "<strong>PART 2 SUPPLIES THE MISSING MOTIVATION.</strong> At 00:26–00:31 he identifies her wish to heal the city she loves; at 00:32–00:42 he recognises the protest-singer potential already grounded in Riot’s original characterisation. In <em>Seraphine's lore makes her toothless (Part 2) || design hot take #shorts</em>, TBSkyen himself describes Seraphine's altruistic motivation, Brackern guidance and ability to create solidarity. These details contradict the career-exploitation accusation in his Part 1 Short published the same day and corroborate Riot’s original characterisation.",
    "sections": [
      {
        "heading": "Hatred left unchecked — the satire writes itself",
        "paragraphs": [
          "Seraphine's revised biography, 29 October 2020: <q>Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "The original biography of 13 October 2020 already stated: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> The warning predated both Shorts."
        ]
      },
      {
        "heading": "Video evidence — 18 June 2021",
        "paragraphs": [
          "The title and engagement figures are recorded from the screenshot of 29 November 2026. Quotations below use the supplied timestamped transcript; obvious speech-recognition errors in character and place names are normalised."
        ],
        "table": {
          "headers": [
            "Evidence field",
            "Recorded detail"
          ],
          "rows": [
            [
              "Title",
              "Seraphine's lore makes her toothless (Part 2) || design hot take #shorts"
            ],
            [
              "Channel",
              "TBSkyen Shorts"
            ],
            [
              "Published",
              "18 June 2021"
            ],
            [
              "Views",
              "≈331,000"
            ],
            [
              "Likes",
              "≈24,000"
            ],
            [
              "Capture date",
              "29 November 2026"
            ]
          ]
        }
      },
      {
        "heading": "Three Shorts — to power whose career?",
        "paragraphs": [
          "Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had sung an <strong>elegy</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.",
          "The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>",
          "Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I <strong>sing</strong> for my dead kin, so they know what they stole.</q> Seraphine's original 2020 <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is <strong>sing</strong> their <strong>elegy</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a>, 12 October 2020: <q><strong>Song</strong> is important to the brackern, and that <strong>song</strong> continues from their crystals.</q>",
          "Champion Insights also records Riot's gameplay rationale of encouraging cooperation between teammates. Compare TBSkyen's own account of slurs and violent insults in his comments (Part 1, 00:35–00:39) and Craisze's condemnation of fandom hatred six years after release.",
          "The trilogy accumulated approximately 2,092,000 views and 135,000 likes combined, captured 29 November 2026.",
          "Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."
        ],
        "table": {
          "headers": [
            "Short and timestamp",
            "TBSkyen's own words"
          ],
          "rows": [
            [
              "Part 1 — 00:28–00:34",
              "“accidentally implying that she's abusing the soul of one of skarner's people to power her career”"
            ],
            [
              "Part 2 — 00:26–00:31",
              "“she starts performing hoping to heal the city she loves”"
            ],
            [
              "Part 3 — subtitle at 00:27",
              "“a love of the cities she calls her home is the driving force that motivates her”"
            ]
          ]
        }
      },
      {
        "heading": "What TBSkyen himself establishes in Part 2",
        "table": {
          "headers": [
            "Timestamp",
            "Transcript evidence",
            "Significance"
          ],
          "rows": [
            [
              "00:12–00:16",
              "“while she doesn't quite know what she's found its songs help guide her and learn to manage her senses”",
              "Acknowledges limited comprehension and Brackern guidance."
            ],
            [
              "00:19–00:26",
              "“she decides to try and do something about it through music”",
              "Acknowledges her response to division rather than indifference."
            ],
            [
              "00:32–00:42",
              "“a singer with the ability to make people feel solidarity with one another is the world's most natural fit for a protest singer”",
              "Recognises the potential of her established abilities."
            ],
            [
              "00:50–00:52",
              "“seraphine should be important but Riot made her toothless”",
              "Criticises the extent of her political influence."
            ]
          ]
        },
        "paragraphs": [
          "Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine</a>, 12 October 2020, establishes: <q>SONG is important to the brackern, and that SONG continues from their crystals.</q> Her <a href=\"/seraphine-helped-brackern-skarner/\">original characterisation already connects to Skarner's communication struggle</a>."
        ]
      },
      {
        "heading": "The protest-singer foundations he omitted",
        "paragraphs": [
          "On 27 January 2021, TBSkyen compared only three of six biography revisions. The three omitted changes of 29 October 2020 establish the following narrative foundations:"
        ],
        "table": {
          "headers": [
            "Revision",
            "Omitted evidence"
          ],
          "rows": [
            [
              "#3",
              "Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish."
            ],
            [
              "#5",
              "Seraphine hoped the crystal’s voice would be among them."
            ],
            [
              "#6",
              "because to her, everyone deserves to be heard—especially those who are struggling."
            ]
          ]
        }
      },
      {
        "heading": "The contradiction — whose career benefited?",
        "paragraphs": [
          "The proposed protest-singer development builds on her existing altruistic motivation. His own Part 2 narration supplies the contrary purpose: <q>she starts performing hoping to heal the city she loves</q>.",
          "TBSkyen, 12 October 2020 (07:38–10:18): <q>I leverage a parasocial relationship with my audience to get people to subscribe to my Patreon.</q> Skooch, 14 November 2020 (09:58–10:13): <q>I know that I have milked her for every single view I can</q>.",
          "<strong>The fictional singer's alleged selfish motivation is unsupported by Riot Games’ primary-source evidence and contradicts her documented motivations. The real commentators' audience incentives are documented in their own words.</strong>",
          "The expanded sample includes a later retrospective as downstream propagation evidence, not original release-period coverage."
        ],
        "table": {
          "headers": [
            "Evidence sample",
            "Approximate cumulative views"
          ],
          "rows": [
            [
              "Original 12-video sample (2020 publications)",
              "5,739,260"
            ],
            [
              "TBSkyen Part 1 (18 June 2021)",
              "936,000"
            ],
            [
              "TBSkyen Part 2 (18 June 2021)",
              "331,000"
            ],
            [
              "TBSkyen Part 3 (18 June 2021)",
              "825,000"
            ],
            [
              "Craisze downstream retrospective (11 October 2026)",
              "61,000"
            ],
            ["TBSkyen January 2021 review (recorded 21 November 2026)", "318,790"],
            ["Expanded 18-video sample", "~8,526,925"]
          ]
        }
      },
      {
        "heading": "Further reading",
        "points": [
          "<a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1 — The Seraphine hate is wildly disproportionate</a>",
          "<a href=\"/seraphine-tbskyen/\">Full TBSkyen cross-examination</a>",
          "<a href=\"/seraphine-lore-misinformation-investigation/\">Full misinformation investigation</a>",
          "<a href=\"/seraphine-helped-brackern-skarner/\">Seraphine helped the Brackern and Skarner</a>",
          "<a href=\"/seraphine-lore-changes/\">All six biography revisions</a>",
          "<a href=\"/seraphine-misinformation/\">Seraphine misinformation explained</a>",
          "<a href=\"/sources/\">Primary-source register</a>",
          "<a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3 — Seraphine looks out of place in Piltover and Zaun</a>",
          "<a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze — Seraphine Six Years Later</a>"
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Champion Insights: Seraphine (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Historical biography comparison",
        "url": "/seraphine-lore-changes/"
      },
      {
        "label": "Historical voice-over",
        "url": "https://wiki.leagueoflegends.com/en-us/Seraphine/History"
      },
      {
        "label": "Full investigation — timestamped evidence",
        "url": "/seraphine-lore-misinformation-investigation/"
      }
    ],
    "related": [
      "tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1",
      "tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3",
      "craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong",
      "seraphine-helped-brackern-skarner",
      "seraphine-lore-changes",
      "seraphine-misinformation",
      "sources"
    ]
  },
  {
    "slug": "tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1",
    "title": "TBSkyen’s “The Seraphine Hate Is Wildly Disproportionate” — The Irony of Influencer Misinformation",
    "description": "TBSkyen acknowledged disproportionate Seraphine hatred in June 2021 while repeating the Brackern career-exploitation narrative after omitting three significant biography revisions.",
    "eyebrow": "INFLUENCER CROSS-EXAMINATION · 18 JUNE 2021",
    "lead": "<strong>HATRED LEFT UNCHECKED.</strong> At 00:35–00:39 TBSkyen acknowledges the slurs and violent insults in comments he receives, just seconds after repeating the career-exploitation interpretation. Compare Parts 2 and 3, published the SAME DAY. TBSkyen’s Short <em>The Seraphine hate is wildly disproportionate (Part 1) || design hot take #shorts</em>, published on 18 June 2021, acknowledges the disproportionate hostility surrounding Seraphine whilst repeating a career-exploitation accusation that his earlier examinations failed to substantiate and that contradicts Riot’s documented characterisation.",
    "sections": [
      {
        "heading": "Hatred left unchecked — the satire writes itself",
        "paragraphs": [
          "Seraphine's revised biography, 29 October 2020: <q>Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "The original warning predates both Shorts: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> — 13 October 2020."
        ]
      },
      {
        "heading": "TBSkyen acknowledges the hate train — 18 June 2021",
        "paragraphs": [
          "At 00:00–00:07, TBSkyen states: <q>the discourse around her is frankly toxic</q>.",
          "At 00:35–00:39, he acknowledges: <q>when i get comments about seraphine there's like an 80 percent chance that i have to delete them because they contain some kind of slur or violent insult</q>.",
          "The 80% estimate refers to comments he personally receives. The video accumulated approximately 936,000 views and 70,000 likes, recorded on 29 November 2026."
        ],
        "table": {
          "headers": [
            "Evidence field",
            "Recorded detail"
          ],
          "rows": [
            [
              "Title",
              "The Seraphine hate is wildly disproportionate (Part 1) || design hot take #shorts"
            ],
            [
              "Channel",
              "TBSkyen Shorts"
            ],
            [
              "Published",
              "18 June 2021"
            ],
            [
              "Video ID",
              "htpGH8LQ6tg"
            ],
            [
              "Views",
              "≈936,000"
            ],
            [
              "Likes",
              "≈70,000"
            ],
            [
              "Capture date",
              "29 November 2026"
            ]
          ]
        }
      },
      {
        "heading": "Repeating the unsupported personal-gain narrative",
        "paragraphs": [
          "Despite recognising disproportionate hostility, TBSkyen repeats the following interpretation at 00:28–00:34: <q>her lore is also a bit of a mess accidentally implying that she's abusing the soul of one of skarner's people to power her career which had to be fixed with a hasty retcon</q>.",
          "<strong>To power her career?</strong> Seraphine's original biography, published on 13 October 2020, explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>",
          "Her <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">original voice-over</a> establishes her response to Brackern suffering: <q>The brackern fuel our city, our future... All I can do is SING their ELEGY.</q>",
          "Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine</a>, published on 12 October 2020, establishes: <q>SONG is important to the brackern, and that SONG continues from their crystals.</q> Riot Games’ primary-source evidence does not establish personal financial gain or career advancement as her underlying motivation; the accusation contradicts the altruistic motivation documented in her original biography. See <a href=\"/seraphine-helped-brackern-skarner/\">how Seraphine helped the Brackern and Skarner</a>."
        ]
      },
      {
        "heading": "Three Shorts — to power whose career?",
        "paragraphs": [
          "Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had sung an <strong>elegy</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.",
          "The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>",
          "Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I <strong>sing</strong> for my dead kin, so they know what they stole.</q> Seraphine's original 2020 <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is <strong>sing</strong> their <strong>elegy</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a>, 12 October 2020: <q><strong>Song</strong> is important to the brackern, and that <strong>song</strong> continues from their crystals.</q>",
          "Champion Insights also records Riot's gameplay rationale of encouraging cooperation between teammates. Compare TBSkyen's own account of slurs and violent insults in his comments (Part 1, 00:35–00:39) and Craisze's condemnation of fandom hatred six years after release.",
          "The trilogy accumulated approximately 2,092,000 views and 135,000 likes combined, captured 29 November 2026.",
          "Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."
        ],
        "table": {
          "headers": [
            "Short and timestamp",
            "TBSkyen's own words"
          ],
          "rows": [
            [
              "Part 1 — 00:28–00:34",
              "“accidentally implying that she's abusing the soul of one of skarner's people to power her career”"
            ],
            [
              "Part 2 — 00:26–00:31",
              "“she starts performing hoping to heal the city she loves”"
            ],
            [
              "Part 3 — subtitle at 00:27",
              "“a love of the cities she calls her home is the driving force that motivates her”"
            ]
          ]
        }
      },
      {
        "heading": "The three revisions he omitted",
        "paragraphs": [
          "In January 2021, TBSkyen compared only three of six biography revisions. The following three changes, published on 29 October 2020, were omitted from his comparison.",
          "Five months after that incomplete comparison, he continued repeating the career-exploitation accusation contradicted by Riot’s primary-source evidence. See the <a href=\"/seraphine-lore-changes/\">complete six-change comparison</a> and <a href=\"/seraphine-tbskyen/\">TBSkyen cross-examination</a>."
        ],
        "table": {
          "headers": [
            "Revision",
            "Omitted evidence"
          ],
          "rows": [
            [
              "#3",
              "Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish."
            ],
            [
              "#5",
              "Seraphine hoped the crystal’s voice would be among them."
            ],
            [
              "#6",
              "because to her, everyone deserves to be heard—especially those who are struggling."
            ]
          ]
        }
      },
      {
        "heading": "The satire writes itself: whose career benefited?",
        "paragraphs": [
          "On 12 October 2020, TBSkyen publicly acknowledged (07:38–10:18): <q>I leverage a parasocial relationship with my audience to get people to subscribe to my Patreon.</q>",
          "On 14 November 2020, Skooch explicitly acknowledged (09:58–10:13): <q>I know that I have milked her for every single view I can</q>, describing the subject as <q>the freest content</q>. See the <a href=\"/seraphine-skooch/\">Skooch cross-examination</a>.",
          "The irony is that Seraphine was repeatedly accused of exploiting sentient beings to advance her fictional career, whilst the influencers covering her controversy accumulated millions of real views.",
          "<strong>The fictional character's alleged career-driven motivation is unsupported by Riot Games’ primary-source evidence and contradicts her documented motivations. The real influencers' audience and monetisation incentives are documented in their own statements.</strong>",
          "The expanded sample includes a later retrospective as downstream propagation evidence, not original release-period coverage."
        ],
        "table": {
          "headers": [
            "Evidence sample",
            "Approximate cumulative views"
          ],
          "rows": [
            [
              "Original 12-video sample (2020 publications)",
              "5,739,260"
            ],
            [
              "TBSkyen Part 1 (18 June 2021)",
              "936,000"
            ],
            [
              "TBSkyen Part 2 (18 June 2021)",
              "331,000"
            ],
            [
              "TBSkyen Part 3 (18 June 2021)",
              "825,000"
            ],
            [
              "Craisze downstream retrospective (11 October 2026)",
              "61,000"
            ],
            ["TBSkyen January 2021 review (recorded 21 November 2026)", "318,790"],
            ["Expanded 18-video sample", "~8,526,925"]
          ]
        }
      },
      {
        "heading": "Hatred left unchecked",
        "paragraphs": [
          "TBSkyen, 18 June 2021 (00:41–00:45): <q>there are champions with much worse lore who commit star wars crimes and their stories and people aren't coming for them like this</q>. He explicitly condemns slurs and violent insults in his comments (00:55–00:58).",
          "The <a href=\"#finding-hatred-left-unchecked-the-satire-writes-itself\">crystal’s ELEGY about HATRED LEFT UNCHECKED</a> predates the Short.",
          "<a href=\"https://x.com/NickyBoiYT/status/1478992366577012736\" rel=\"nofollow\">NickyBoi, 6 January 2022</a>: <q>The sheer amount of hatred festered from that video keeps me up at night sometimes</q>.",
          "The very hatred the Brackern warned Seraphine about became a defining feature of the community's treatment of her character.",
          "<strong>Perhaps the influencers were the real “Seraphine” all along.</strong>"
        ]
      },
      {
        "heading": "Further reading",
        "points": [
          "<a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2 — Seraphine's lore makes her toothless</a>",
          "<a href=\"/seraphine-lore-misinformation-investigation/\">Full Seraphine lore misinformation investigation</a>",
          "<a href=\"/seraphine-misinformation/\">Seraphine misinformation explained</a>",
          "<a href=\"/seraphine-tbskyen/\">TBSkyen — full cross-examination</a>",
          "<a href=\"/seraphine-helped-brackern-skarner/\">Seraphine did help the Brackern and Skarner</a>",
          "<a href=\"/seraphine-nickyboi/\">NickyBoi — cherry-picking and the hate train</a>",
          "<a href=\"/seraphine-skooch/\">Skooch — selective evidence and influencer amplification</a>",
          "<a href=\"/seraphine-controversy/\">Seraphine controversy</a>",
          "<a href=\"/seraphine-lore-changes/\">All six biography revisions</a>",
          "<a href=\"/sources/\">Primary-source register</a>",
          "<a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3 — Seraphine looks out of place in Piltover and Zaun</a>",
          "<a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze — Seraphine Six Years Later</a>"
        ],
        "paragraphs": [
          "Evidence basis: YouTube metadata screenshot and timestamped transcript captured 29 November 2026. View counts are approximate cumulative views."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Champion Insights: Seraphine (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Historical Seraphine voice-over record",
        "url": "https://wiki.leagueoflegends.com/en-us/Seraphine/History"
      },
      {
        "label": "Original and revised biography comparison",
        "url": "/seraphine-lore-changes/"
      },
      {
        "label": "NickyBoi — public acknowledgement (6 January 2022)",
        "url": "https://x.com/NickyBoiYT/status/1478992366577012736"
      },
      {
        "label": "Complete video cross-examinations and source comparisons",
        "url": "/seraphine-lore-misinformation-investigation/"
      }
    ],
    "related": [
      "tbskyen-seraphines-lore-makes-her-toothless-part-2",
      "tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3",
      "craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong",
      "seraphine-misinformation",
      "seraphine-helped-brackern-skarner",
      "seraphine-controversy",
      "seraphine-lore-changes",
      "sources"
    ]
  },
  {
    "slug": "league-of-legends-business-model",
    "title": "League of Legends’ Business Model: How Riot Games Makes Money",
    "description": "How does League of Legends make money? Explore Riot Games’ free-to-play business model, cosmetics, skins, champion IP and K/DA marketing.",
    "eyebrow": "BACKGROUND · BUSINESS MODEL",
    "lead": "League of Legends is a free-to-play multiplayer online battle arena (MOBA), released in 2009 by Riot Games. Its commercial model helps explain why champion releases combine gameplay, storytelling, cosmetics and marketing.",
    "sections": [
      {
        "heading": "What is League of Legends?",
        "paragraphs": [
          "In the standard Summoner’s Rift mode, two teams of five players compete to destroy the opposing team’s Nexus. Each player controls a champion with a distinct set of abilities. Champions also have fictional identities within Riot’s Runeterra universe."
        ]
      },
      {
        "heading": "How does Riot Games make money from League of Legends?",
        "paragraphs": [
          "Players can access the game without paying an entry fee. Riot sells optional content, including cosmetic skins, event passes and other digital goods. Champions can also be unlocked through play. Riot’s December 2023 business model explanation describes its policy of not selling competitive power through cosmetics and its approach to different spending preferences. This is a later explanation of company policy, not a contemporaneous account of every 2020 decision."
        ]
      },
      {
        "heading": "Champions as fictional characters and commercial products",
        "paragraphs": [
          "A champion can simultaneously be a playable character, a narrative IP and the basis for cosmetic products. Runeterra stories, cinematics, music and alternative skin universes provide different ways for audiences to engage with the same character. K/DA, Riot’s virtual pop group, illustrates how music and game cosmetics can support one another."
        ]
      },
      {
        "heading": "Why this matters to Seraphine’s release",
        "paragraphs": [
          "Seraphine’s 2020 launch combined a fictional social media persona, a K/DA collaboration and a premium cosmetic. They do not, by themselves, establish the motives of the fictional Runeterra character. The <a href=\"/seraphine-marketing-controversy/\">marketing controversy</a> and <a href=\"/seraphine-lore-misinformation-investigation/\">full misinformation investigation</a> examine those questions separately."
        ]
      },
      {
        "heading": "One optional champion versus a standalone Riot game",
        "paragraphs": [
          "The <a href=\"/seraphine-vs-2xko/\">Seraphine versus 2XKO audience comparison</a> contrasts approximately 5.7 million recorded views across 12 original Seraphine videos with 912,333 across 14 sampled 2XKO videos discussing the end of active development. It illustrates the difference between controversy about an optional champion and coverage of an entire product."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — League’s Business Model in 2023",
        "url": "https://www.leagueoflegends.com/en-gb/news/dev/dev-league-s-business-model-in-2023/"
      },
      {
        "label": "Riot — K/DA ALL OUT Seraphine: Ultimate Skin Explainer (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/game-updates/k-da-all-out-seraphine-ultimate-skin-explainer/"
      },
      {
        "label": "Riot — Champion Insights: Seraphine",
        "url": "https://www.leagueoflegends.com/en-gb/news/dev/champion-insights-seraphine/"
      }
    ],
    "related": [
      "seraphine-marketing-controversy",
      "seraphine-release-controversy",
      "seraphine-controversy",
      "seraphine-vs-2xko"
    ]
  },
  {
    "slug": "seraphine-marketing-controversy",
    "title": "Seraphine’s Marketing Controversy: K/DA, Ultimate Skins and Riot’s Commercial Strategy",
    "description": "Why was Seraphine’s marketing controversial? Examine her Twitter campaign, K/DA collaboration, 3250 RP Ultimate skin, parasocial criticism and Sona comparisons.",
    "eyebrow": "BACKGROUND · MARKETING",
    "lead": "Before Seraphine became playable in League of Legends, Riot introduced her through a fictional musician’s social media journey. Her K/DA collaboration and premium launch skin attracted criticism about commercialisation and the boundaries of fictional marketing.",
    "sections": [
      {
        "heading": "Seraphine’s Twitter campaign and parasocial marketing",
        "paragraphs": [
          "Riot presented Seraphine as an aspiring musician through social media posts before her release. The first-person persona encouraged audiences to follow her career and emotional experiences. Critics questioned the use of personal vulnerability and perceived friendship to cultivate attachment to a commercial character. That criticism concerns the marketing strategy rather than evidence of exploitation within Runeterra."
        ]
      },
      {
        "heading": "K/DA ALL OUT Seraphine and the Ultimate skin",
        "paragraphs": [
          "Riot’s 12 October 2020 explainer announced a launch skin costing 3,250 RP. It offered three selectable forms unlocked through missions: Indie, Rising Star and Superstar, representing stages of her fictional music career. The bundle also included earnable profile cosmetics. The premium launch offering attracted criticism over value and commercial priorities."
        ]
      },
      {
        "heading": "Why was Seraphine compared to Sona?",
        "paragraphs": [
          "Riot’s <a href=\"https://www.leagueoflegends.com/en-gb/news/dev/dev-a-look-back-at-league-in-2020/\">2020 development retrospective</a> identifies Seraphine as a mid-lane release; <a href=\"https://www.leagueoflegends.com/en-gb/news/game-updates/patch-13-21-notes/\">patch 13.21</a> confirms her original mid-lane design and the later player preference for support. <a href=\"https://www.leagueoflegends.com/en-gb/news/game-updates/patch-10-2-notes/\">Patch 10.2</a> identifies Sona as an enchanter. ProGuides’ 24 October 2020 video compares their abilities and challenges the Sona-copy allegation at 01:20–06:56."
        ]
      },
      {
        "heading": "Hatred left unchecked — from the original lore to later commentary",
        "paragraphs": [
          "Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had sung an <strong>elegy</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.",
          "On 11 October 2026, Craisze's retrospective reused historical influencer clips (12:32–13:25) and Reddit posts (15:52–16:02), then asserted (15:29–15:35) that Seraphine acts <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. At 20:17–20:26, the same essay condemns fandom hatred. This documents the recurrence of the earlier interpretation six years later.",
          "The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>",
          "Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I <strong>sing</strong> for my dead kin, so they know what they stole.</q> Seraphine's original 2020 <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is <strong>sing</strong> their <strong>elegy</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a>, 12 October 2020: <q><strong>Song</strong> is important to the brackern, and that <strong>song</strong> continues from their crystals.</q>",
          "Champion Insights also records Riot's gameplay rationale of encouraging cooperation between teammates. Compare TBSkyen's own account of slurs and violent insults in his comments (Part 1, 00:35–00:39) and Craisze's condemnation of fandom hatred six years after release.",
          "Historical lore claims require comparison against the original narrative sources.",
          "Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."
        ]
      },
      {
        "heading": "Commercial criticism versus lore misinformation",
        "paragraphs": [
          "The marketing campaign provides context for later reception. The <a href=\"/seraphine-release-controversy/\">release chronology</a> and <a href=\"/seraphine-lore-misinformation-investigation/\">full investigation</a> examine how specific lore claims compare with the official evidence."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — K/DA ALL OUT Seraphine: Ultimate Skin Explainer (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/game-updates/k-da-all-out-seraphine-ultimate-skin-explainer/"
      },
      {
        "label": "Riot — Champion Insights: Seraphine",
        "url": "https://www.leagueoflegends.com/en-gb/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Riot — League’s Business Model in 2023",
        "url": "https://www.leagueoflegends.com/en-gb/news/dev/dev-league-s-business-model-in-2023/"
      },
      {
        "label": "Riot — Patch 10.22 notes",
        "url": "https://www.leagueoflegends.com/en-us/news/game-updates/patch-10-22-notes/"
      }
    ],
    "related": [
      "tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3",
      "craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong",
      "league-of-legends-business-model",
      "seraphine-release-controversy",
      "seraphine-controversy",
      "seraphine-original-lore", "seraphine-kda"]
  },
  {
    "slug": "seraphine-release-controversy",
    "title": "Seraphine’s 2020 Release: Marketing, Community Backlash and Lore Misinformation",
    "description": "Why did Seraphine’s 2020 release cause backlash? Explore K/DA marketing, Sona comparisons, Riot’s lore QA failure and the spread of Brackern misinformation.",
    "eyebrow": "BACKGROUND · RELEASE CHRONOLOGY",
    "lead": "Seraphine’s October 2020 controversy combined criticism of Riot’s commercial strategy, gameplay design and the execution of her original lore. Separating these issues is essential to understanding how accusations about the character spread.",
    "sections": [
      {
        "heading": "Negative perceptions before the champion’s release",
        "paragraphs": [
          "The fictional musician’s social media campaign and premium K/DA launch skin prompted criticism of commercialisation. The Sona-copy allegation circulated during the launch. Riot’s <a href=\"https://www.leagueoflegends.com/en-gb/news/dev/dev-a-look-back-at-league-in-2020/\">2020 development retrospective</a> identifies Seraphine as a mid-lane release; <a href=\"https://www.leagueoflegends.com/en-gb/news/game-updates/patch-13-21-notes/\">patch 13.21</a> confirms her original mid-lane design and the later player preference for support. <a href=\"https://www.leagueoflegends.com/en-gb/news/game-updates/patch-10-2-notes/\">Patch 10.2</a> identifies Sona as an enchanter. These issues provided a context in which later lore claims were received."
        ]
      },
      {
        "heading": "October 2020 release timeline",
        "table": {
          "headers": [
            "Date",
            "Event"
          ],
          "rows": [
            [
              "12 October",
              "Riot publishes Champion Insights and the Ultimate skin explainer."
            ],
            [
              "13 October",
              "Original champion biography enters the public lore discussion."
            ],
            [
              "28 October",
              "Patch 10.22 and Marc Merrill’s acknowledgement of material intended for removal."
            ],
            [
              "29 October",
              "K/DA cosmetics become available; biography revisions and developer clarification."
            ]
          ]
        }
      },
      {
        "heading": "Riot’s narrative execution and QA failure",
        "paragraphs": [
          "The original developer article established Seraphine’s empathy and explained her connection to Brackern souls. The released material did not communicate her limitations consistently. On 28 October, Marc Merrill acknowledged that disputed material should already have been removed. See the <a href=\"https://x.com/MarcMerrill/status/1321595282878996482\">original statement</a> and the <a href=\"/seraphine-lore-changes/\">six biography revisions</a>."
        ]
      },
      {
        "heading": "Hatred left unchecked — from the original lore to later commentary",
        "paragraphs": [
          "Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had sung an <strong>elegy</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.",
          "On 11 October 2026, Craisze's retrospective reused historical influencer clips (12:32–13:25) and Reddit posts (15:52–16:02), then asserted (15:29–15:35) that Seraphine acts <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. At 20:17–20:26, the same essay condemns fandom hatred. This documents the recurrence of the earlier interpretation six years later.",
          "The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>",
          "Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I <strong>sing</strong> for my dead kin, so they know what they stole.</q> Seraphine's original 2020 <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is <strong>sing</strong> their <strong>elegy</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a>, 12 October 2020: <q><strong>Song</strong> is important to the brackern, and that <strong>song</strong> continues from their crystals.</q>",
          "Champion Insights also records Riot's gameplay rationale of encouraging cooperation between teammates. Compare TBSkyen's own account of slurs and violent insults in his comments (Part 1, 00:35–00:39) and Craisze's condemnation of fandom hatred six years after release.",
          "The 2021 and 2026 evidence documents subsequent propagation rather than causes of the initial October 2020 backlash.",
          "Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."
        ]
      },
      {
        "heading": "From product criticism to misinformation",
        "paragraphs": [
          "Riot’s original account contradicts the claim that Seraphine knowingly exploited the Brackern. Several influencers <a href=\"/seraphine-misinformation/\">repeated the accusation</a> & recommended one another’s videos. <a href=\"/seraphine-lore-misinformation-investigation/\">Compare the timestamps</a> with Riot’s pre-release account."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Champion Insights: Seraphine",
        "url": "https://www.leagueoflegends.com/en-gb/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Riot — K/DA ALL OUT Seraphine: Ultimate Skin Explainer (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/game-updates/k-da-all-out-seraphine-ultimate-skin-explainer/"
      },
      {
        "label": "Riot — Patch 10.22 notes",
        "url": "https://www.leagueoflegends.com/en-us/news/game-updates/patch-10-22-notes/"
      },
      {
        "label": "Marc Merrill — 28 October 2020 statement",
        "url": "https://x.com/MarcMerrill/status/1321595282878996482"
      }
    ],
    "related": [
      "tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3",
      "craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong",
      "league-of-legends-business-model",
      "seraphine-marketing-controversy",
      "seraphine-controversy",
      "seraphine-original-lore",
      "seraphine-misinformation",
      "seraphine-lore-changes"
    ]
  },
  {
    "slug": "skarnerphine",
    "title": "Skarnerphine: The Seraphine and Skarner Lore Controversy Explained",
    "description": "Explore Skarnerphine, the Seraphine and Skarner memes, original Brackern lore, elegy and the misinformation behind the 2020 controversy.",
    "eyebrow": "SKARNERPHINE · MEMES AND ORIGINAL LORE",
    "lead": "Searching for Skarnerphine or the Seraphine and Skarner controversy? The original 2020 lore connected Seraphine to Skarner’s people through Brackern songs, while community memes portrayed her as knowingly exploiting them. Riot’s original developer explanation provides essential context omitted from that interpretation.",
    "sections": [
      {
        "heading": "Skarnerphine and the Seraphine–Skarner memes",
        "paragraphs": [
          "Skarnerphine combines the names Skarner and Seraphine. The precise origin and earliest use of this spelling have not been established. Contemporary reporting by Esportmaniacos and ONE Esports documents the wider Seraphine–Skarner memes in October 2020, including accusations of exploitation and reactions to the voice-over. In June 2021, <a href=\"/mrtalkingtree/\">JoJoOfTheStorm (MrTalkingTree)</a> drew Seraphine as part of Skarner’s body."
        ]
      },
      {
        "heading": "What Riot actually established",
        "paragraphs": [
          "Riot’s 12 October 2020 Champion Insights identifies Skarner’s family among the souls within Hextech crystals. Seraphine hears their songs; her connection with a crystal helps her manage her powers. The developer explanation distinguishes inability to rescue those souls from indifference.",
          "The historical voice-over included an elegy for the Brackern and an offer to let Skarner hear their song. Both lines were removed in patch 10.24, according to the League Wiki’s historical record."
        ]
      },
      {
        "heading": "The message against unchecked hatred",
        "paragraphs": [
          "The 29 October revised biography describes the crystal singing an elegy about the consequences of unchecked hatred. Seraphine’s efforts to reconcile Piltover and Zaun reflect that message. Her own elegy gives expression to Brackern suffering, while her hope of hearing the crystal and her principle that everyone deserves to be heard provide a foundation for future advocacy.",
          "Read <a href=\"/seraphine-helped-brackern-skarner/\">Seraphine Did Help the Brackern and Skarner — The Facts</a> for the complete song and elegy evidence."
        ]
      },
      {
        "heading": "Hatred left unchecked — from the original lore to later commentary",
        "paragraphs": [
          "Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had sung an <strong>elegy</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.",
          "On 11 October 2026, Craisze's retrospective reused historical influencer clips (12:32–13:25) and Reddit posts (15:52–16:02), then asserted (15:29–15:35) that Seraphine acts <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. At 20:17–20:26, the same essay condemns fandom hatred. This documents the recurrence of the earlier interpretation six years later.",
          "The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>",
          "Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I <strong>sing</strong> for my dead kin, so they know what they stole.</q> Seraphine's original 2020 <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is <strong>sing</strong> their <strong>elegy</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a>, 12 October 2020: <q><strong>Song</strong> is important to the brackern, and that <strong>song</strong> continues from their crystals.</q>",
          "Champion Insights also records Riot's gameplay rationale of encouraging cooperation between teammates. Compare TBSkyen's own account of slurs and violent insults in his comments (Part 1, 00:35–00:39) and Craisze's condemnation of fandom hatred six years after release.",
          "The meme's premise should be compared with the original communication and elegy evidence.",
          "Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."
        ]
      },
      {
        "heading": "How misinformation reinforced the controversy",
        "paragraphs": [
          "The documented influencer examinations omitted crucial developer context, including the distinction between inability and unwillingness to save the Brackern. Later examinations also omitted interconnected biography revisions. The <a href=\"/seraphine-lore-misinformation-investigation/\">full investigation</a> compares those claims with dated primary sources, timestamps and documented influencer cross-references.",
          "The original narrative connection was subsequently replaced by Skarner’s revised lore. See <a href=\"/seraphine-skarner-brackern-retcon/\">#JusticeForSkarner and Riot’s retcon</a> and <a href=\"/seraphine-controversy/\">Why Is Seraphine Controversial?</a> for the wider context."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Champion Insights: Seraphine",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Esportmaniacos — contemporary Seraphine and Skarner meme coverage",
        "url": "https://www.esportmaniacos.com/lol/que-son-los-memes-de-seraphine-y-skarner/"
      },
      {
        "label": "ONE Esports — contemporary community reactions",
        "url": "https://www.oneesports.gg/league-of-legends/heres-how-the-lol-community-is-reacting-to-seraphine/"
      },
      {
        "label": "League Wiki — historical voice-over",
        "url": "https://wiki.leagueoflegends.com/en-us/Seraphine/History"
      }
    ],
    "related": [
      "tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3",
      "craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong",
      "seraphine-skarner",
      "seraphine-helped-brackern-skarner",
      "seraphine-skarner-brackern-retcon",
      "seraphine-controversy",
      "seraphine-misinformation"
    ]
  },
  {
    "slug": "seraphine-helped-brackern-skarner",
    "title": "Seraphine Did Help the Brackern and Skarner — The Facts",
    "description": "Skarner’s 2016 Dreamsong and Seraphine’s 2020 lore complement each other: he struggles to communicate Brackern suffering, while she hears their song and sings their elegy.",
    "eyebrow": "BRACKERN SONG · ELEGY · ADVOCACY",
    "lead": "In <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong (2016)</a>, Skarner explicitly establishes his struggle: <q>I SING for my dead kin, so they know what they stole.</q> <q>The softskins do not SING back. They do not seem to HEAR me</q>. Four years later, Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine (12 October 2020)</a> establishes: <q>Seraphine's the FIRST PERSON who can HEAR the brackern in these crystals.</q> <q>SONG is important to the brackern, and that SONG continues from their crystals.</q> Her original voice-over: <q>The brackern fuel our city, our future... All I can do is SING their ELEGY.</q> <strong>Skarner wanted humanity to hear his people. Seraphine was the first person capable of hearing their souls within Hextech crystals, and sang their elegy. Their original characterisations complemented one another.</strong>",
    "sections": [
      {"heading":"Clan Ferros — the historical exploitation of the Brackern","paragraphs":["<strong>Generations before Seraphine's birth, Clan Ferros amassed wealth by harvesting Brackern crystals.</strong> The <a href=\"https://universe.leagueoflegends.com/en_US/story/champion/camille/\">original Camille biography</a> and its <a href=\"https://www.surrenderat20.net/2016/11/piltover-story-page.html\">2016 archive</a> describe the early expeditions of Camille's great-great-aunt Elicia Ferros and the family's accumulated fortune. Skarner's <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html\">2016 biography</a> describes the mass killing and theft of Brackern life stones by human crystal thieves.","The historical Wiki chronology dates Camille's birth to 916 AN and Seraphine's to 979 AN, 63 years apart. Clan Ferros was already wealthy at Camille's birth. <a href=\"/seraphine-double-standards/\">Historical responsibility, original sources and the dated chronology</a>."]},
      {
        "heading": "SING, HEAR, SONG, ELEGY — the connection between Dreamsong and Seraphine",
        "paragraphs": [
          "Rayla Heide’s <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>, preserved in a <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html\">contemporary archive dated 12 May 2016</a>, establishes that Skarner sings to communicate his people's suffering, but the humans cannot hear him. His first response is an attempt at communication, rather than violence.",
          "<a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine (12 October 2020)</a>, under Sing Your Soul’s Song, establishes that Seraphine is the first person able to hear the Brackern within Hextech crystals. It also explains that she transforms the songs she hears, including suffering, into music for those around her. This is the missing link between Skarner’s communication struggle and Seraphine’s original purpose.",
          "The revised biography's elegy and her original voice-over reinforce this connection. Skarner wants humanity to understand what was taken from his people; Seraphine can hear their songs and gives expression to their suffering through music. The two characterisations complement one another."
        ],
        "table": {
          "headers": [
            "Narrative element",
            "Skarner — Dreamsong and narrative Q&A (2016)",
            "Seraphine — original lore (2020)"
          ],
          "rows": [
            [
              "SING",
              "“I SING for my dead kin, so they know what they stole.”",
              "“The brackern fuel our city, our future... All I can do is SING their ELEGY.”"
            ],
            [
              "HEAR",
              "“The softskins do not SING back. They do not seem to HEAR me” (excerpt)",
              "“Seraphine's the FIRST PERSON who can HEAR the brackern in these crystals.”"
            ],
            [
              "SONG",
              "“Their minds reach out to each other and SING over great distances” — Rayla Heide, 2016 Q&A",
              "“SONG is important to the brackern, and that SONG continues from their crystals.” — Champion Insights"
            ],
            [
              "ELEGY",
              "“I SING for my dead kin, so they know what they stole.”",
              "“Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.” — revised biography, 29 October 2020"
            ]
          ]
        }
      },
      {"heading":"Nine further narrative parallels — Dreamsong and Standing Room Only","paragraphs":["The full text of <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Riot’s archived Dreamsong</a> establishes far more than the cultural significance of song. Skarner experiences connection, isolation, grief, reciprocal communication and a desire to heal. His inability to reach humans precedes his descent into rage. Daniel Couts’s <a href=\"https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/\">Standing Room Only</a> (29 October 2020) provides a complementary first-person account of Seraphine’s emotional hearing, personal struggle and temporary reconciliation of divided communities.","Skarner sings <q>I SING to HEAL this tearing wound.</q> His initial intention is to explain the theft and recover his people's namestones, not simply to fight. Music and emotional communication are therefore native to his original approach. Seraphine’s use of song to address suffering continues this established narrative mechanism.","The original story depicts a weapon draining a Brackern namestone’s energy, documenting harmful extraction in that instance."],"table":{"headers":["Theme","Skarner — Dreamsong (2016)","Seraphine — historical 2020 sources"],"rows":[["Emotional resonance","“Your anger is as mine.” He experiences the earth’s anger and gratitude and answers it.","Champion Insights: she perceives others’ emotions as music; Standing Room Only depicts her sharing individual fears and determination."],["Interconnectedness","“In the sand, we were all connected; we dreamed as one.” He includes other living beings in this connection.","Standing Room Only: disparate individual songs combine into a collective experience without erasing their individual origins."],["Isolation","“I feel the eternity of alone.” Separation from his kin is acutely painful.","Her overwhelming hearing previously isolated her at home; shared music helps her overcome that isolation."],["Suffering","“I heard the sorrowsong as the softskins unearthed my kin.”","Champion Insights identifies trapped Brackern souls whose songs remain audible; the original elegy expresses their suffering."],["Reciprocity and hope","“A note of hope rings back in my mind, clear and fine.” A distant cry receives his answering song.","Standing Room Only establishes that her crystal can hear her and that she continues trying to understand it."],["Communication","“The softskins do not SING back.” His plea initially fails because humans do not hear him.","Champion Insights establishes her ability to hear Brackern within Hextech crystals; Sidhu describes her potential to give them a voice."],["Healing","“I SING to HEAL this tearing wound.” His plea seeks the restoration of his people.","Seraphine uses music to reconcile divided communities, acting upon the Brackern’s warning about HATRED LEFT UNCHECKED."],["Unchecked hatred","“I am crude like them. I am violence. I am death.” He recognises the destructive transformation brought by rage.","The revised biography’s crystal elegy warns about unchecked hatred; her performance counters division rather than escalating it."],["Human intermediary","“She lives not with my mercy, but because I know she has HEARD my DreamSONG, and she has no choice but to SING.”","Seraphine’s ability to HEAR the Brackern directly addresses Skarner’s struggle to communicate with humanity."]]}},
      {"heading":"Who is the woman in Dreamsong? Rayla Heide’s answer","paragraphs":["The woman is an unnamed human survivor, not a champion. In the <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html\">Shurima narrative Q&A archived 15 May 2016</a>, Heide explains her significance: <q>She's the only one who can PASS ON Skarner's DreamSONG to the other humans.</q> Heide also explicitly says she is not a champion.","Heide describes Brackern communication as telepathic transmission of emotions, imagery and thoughts in a melodic form, and entertains the possibility of humans learning to hear Skarner mentally. She separately describes her intended Skarner as highly emotional and sensitive, and explains that separation is especially painful to a species dependent on interconnectedness.","The 2016 narrative already established a human-intermediary motif. In 2020 the same writer contributed to a character conceived around deep empathy, while Daniel Couts established her capacity to hear Brackern song. Rayla Heide wrote Skarner’s DreamSONG in 2016 and contributed to Seraphine’s original characterisation in 2020."]},
      {"heading":"Dreamsong versus Standing Room Only — reciprocal listening","paragraphs":["Dreamsong establishes a call-and-response mechanism: distant Brackern suffering reaches Skarner, he responds with sorrow, and hope returns. His attempt to communicate with humans initially fails. The ending leaves a human survivor who can convey his experience.","Standing Room Only begins with Seraphine hearing the crystal during a moment of harmony between Piltover and Zaun. Couts writes: <q>The voice could HEAR me—and I wanted so badly to keep listening</q>. Communication fades when the cities’ songs separate. The performance brings people together temporarily, after which the crystal’s voice returns.","The story closes: <q>But I won't ever stop trying to listen.</q> Her relationship with the crystal is not simply a source of stage power: the published story depicts reciprocal contact, uncertainty about comprehension and her determination to keep listening.","Both stories depict emotionally meaningful song, while their characters have different capacities and immediate objectives. Skarner can communicate remotely with other Brackern and physically recover a namestone; Seraphine can perceive their song within Hextech and express suffering to others. Neither the story nor the Q&A establishes that her crystal contains Skarner himself."]},
      {
        "heading": "The original connection to Skarner and his people",
        "paragraphs": [
          "Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine</a>, published on 12 October 2020, identifies Skarner’s family among the Brackern souls in Hextech crystals. Seraphine can hear their songs and connects with a particular crystal, which helps her manage her overwhelming emotional hearing.",
          "In the original Skarner narrative, communicating his people’s suffering to humans was a central problem. Seraphine’s ability to hear the Brackern provides a connection to that objective. Seraphine helped Skarner’s people by HEARING their suffering and SINGING their ELEGY."
        ]
      },
      {
        "heading": "Why song matters to the Brackern",
        "paragraphs": [
          "Narrative writer Daniel “Istogaiden” Couts explained: <q>SONG is important to the brackern, and that SONG continues from their crystals.</q> Song is therefore not merely Seraphine’s chosen artistic medium: it is also a means of connection with the Brackern themselves.",
          "Riot’s original developer explanation distinguishes her inability to save trapped souls from indifference to them. Physical liberation and giving expression to suffering are distinct forms of help."
        ]
      },
      {
        "heading": "Skarner’s struggle to communicate with humanity — established in 2016",
        "paragraphs": [
          "In <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html\"><em>Dreamsong</em>, published on 12 May 2016</a>, Skarner attempts to convey the suffering of his people to humans: <q>I SING for my dead kin, so they know what they stole.</q> His attempt fails: <q>The softskins do not SING back. They do not seem to HEAR me</q> (excerpt). Unable to reach them through his usual means of communication, he ultimately responds with violence.",
          "In the <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html\">Shurima narrative Q&A archived on 15 May 2016</a>, Rayla “Jellbug” Heide confirmed she wrote Skarner’s story and explained: <q>Skarner certainly had trouble communicating with humans.</q> She described Brackern life stones as enabling telepathic communication through emotions, images and thoughts expressed as melody. She also suggested that humans might eventually hear Skarner’s song mentally. The surviving woman in Dreamsong was not a champion, but could communicate her encounter to others."
        ]
      },
      {
        "heading": "Seraphine’s abilities address Skarner’s fundamental struggle",
        "paragraphs": [
          "Rayla “Jellbug” Heide, the writer of <em>Dreamsong</em>, explicitly confirmed in the <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html\">May 2016 narrative Q&A</a>: <q>Skarner certainly had trouble communicating with humans.</q> <q>Their minds reach out to each other and SING over great distances</q>. Four years later, Heide contributed to Seraphine’s characterisation in <em>Champion Insights: Seraphine</em>, which established Seraphine's ability to hear the Brackern. The shared narrative writer, established communication mechanics and direct quotations demonstrate how Seraphine's abilities addressed Skarner's communication struggle.",
          "The revised biography also establishes that Seraphine hopes to hear her crystal’s voice and believes everyone deserves to be heard. Her original biography explicitly grounds her motivation in the belief that everyone matters, especially those who are struggling. These details reinforce the direct quotations above.",
          "The <a href=\"/seraphine-gemini/#google-ai-cites-our-deicideares-investigation\">31 December Google AI Overview</a> cited both Seraphine Lore pages when explaining how Heide’s work connects the two champions."
        ]
      },
      {
        "heading": "Could Skarner communicate with Seraphine through her crystal?",
        "paragraphs": [
          "Jellbug explained in 2016: <q>Their minds reach out to each other and SING over great distances</q>. Skarner’s original biography also describes stolen life stones calling to him remotely, prompting his search for them. Rayla Heide established the Brackern’s telepathic communication through SONG in May 2016.",
          "A possible narrative pathway is Skarner communicating with the consciousness within Seraphine’s crystal, whose song she can perceive. This could allow his grief and experiences to reach her indirectly. Skarner’s ability to communicate with his kin across great distances and Seraphine’s ability to HEAR them establish the foundations for further interconnected lore.",
          "Even without that hypothesis, Seraphine already gives expression to the suffering of the people Skarner sought to rescue, through the very medium he struggled to use to reach humanity. The potential for her to become a communication bridge is grounded in the original 2016 and 2020 narratives."
        ]
      },
      {
        "heading": "Seraphine carries forward the Brackern’s message against hatred",
        "paragraphs": [
          "The revised biography of 29 October 2020 states: <q>Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "Seraphine’s efforts to reconcile Piltover and Zaun reflect the lesson communicated through the Brackern’s elegy. Rather than ignoring their message, she acts upon it by addressing hatred and division through music — the very medium that connects her to them.",
          "The Brackern did not merely help Seraphine understand her abilities. They helped shape what she chose to do with them. "
        ]
      },
      {
        "heading": "All I can do is SING their ELEGY",
        "paragraphs": [
          "Her original voice-over includes: <q>The brackern fuel our city, our future... All I can do is SING their ELEGY.</q>",
          "SINGING an ELEGY is an act of RESPECT, EMPATHY and remembrance, honouring the suffering of Skarner’s people. It is an artistic response within the limits of her abilities, with the potential to raise awareness of Brackern suffering. The phrase “All I can do” expresses a limitation, not an absence of concern.",
          "The crystal’s elegy and Seraphine’s own singing are interconnected: she responds to their suffering through a medium of cultural significance to the Brackern. An inability to physically liberate them is not an unwillingness to help them. What “Justice” did readers of <a href=\"/mrtalkingtree/\">MrTalkingTree’s Reddit post</a> think Skarner was owed?"
        ]
      },
      {
        "heading": "Three interconnected biography revisions reinforce her purpose",
        "table": {
          "headers": [
            "Revision",
            "Published change",
            "Narrative significance"
          ],
          "rows": [
            [
              "#3",
              "Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.",
              "Communicates suffering and the consequences of hatred through song."
            ],
            [
              "#5",
              "Seraphine hoped the crystal’s voice would be among them.",
              "Establishes continuing concern and a desire to hear the crystal."
            ],
            [
              "#6",
              "Everyone matters → everyone deserves to be heard.",
              "Read with #5, encompasses the Brackern within her guiding objective."
            ]
          ]
        },
        "paragraphs": [
          "These revisions, published on 29 October 2020, collectively address knowledge, response to suffering and motivation. See the <a href=\"/seraphine-lore-changes/\">complete six-change comparison</a>."
        ]
      },
      {
        "heading": "Was Seraphine motivated by fame or personal gain?",
        "paragraphs": [
          "Seraphine's original biography, published on 13 October 2020, explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q> The <a href=\"/seraphine-lore-changes/\">29 October 2020 biography revisions</a> further establish: <q>Seraphine hoped the crystal’s voice would be among them.</q> <q>because to her, everyone deserves to be HEARD—especially those who are struggling.</q>",
          "These passages establish her motivation and continuing concern for the consciousness within her crystal. Performing before an audience is her means of reaching people, as established by her original narrative. The personal-fame accusation is unsupported by Riot Games’ primary-source evidence and contradicts her documented motivation."
        ]
      },
      {
        "heading": "Does using a Brackern crystal necessarily cause suffering?",
        "paragraphs": [
          "Skarner’s historical biography and Dreamsong establish suffering associated with the theft of Brackern life stones. Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine</a> describes her connection with a particular crystal. Neither account establishes a universal mechanism whereby every use of Hextech necessarily inflicts pain on its inhabitant.",
          "The original narrative distinguishes industrial extraction from Seraphine’s personal relationship with the crystal. Seraphine’s particular relationship is characterised by communication, guidance and an emotional connection. Assuming that she actively harms the consciousness within her crystal requires evidence of that specific mechanism — not merely evidence that Hextech contains Brackern souls."
        ],
        "table": {
          "headers": [
            "Claim",
            "Evidential status"
          ],
          "rows": [
            [
              "Forced extraction causes Brackern suffering",
              "Explicitly established"
            ],
            [
              "Stolen crystals communicate distress to Skarner",
              "Explicitly established"
            ],
            [
              "Every use of Hextech causes its inhabitant pain",
              "Not established by the cited accounts"
            ],
            [
              "Seraphine’s use of her crystal causes additional suffering",
              "Not established"
            ],
            [
              "Her crystal communicates kindly with her",
              "Explicitly established"
            ],
            [
              "Her crystal helps develop her abilities",
              "Explicitly established"
            ],
            [
              "Seraphine acts upon the Brackern’s message",
              "Supported by narrative evidence"
            ],
            [
              "Seraphine’s healing, shielding and soul-song abilities could benefit Brackern souls within her vicinity, including the consciousness inhabiting her own crystal.",
              "Supported by her established gameplay abilities and original narrative characterisation. Garen’s silence mechanic similarly reflects his narrative role in combating magic. Daniel “Istogaiden” Couts — Champion Insights: Seraphine (12 October 2020): “She can hear your soul’s song and sing it back to you in a way that other artists can’t.”"
            ]
          ]
        }
      },
      {
        "heading": "The narrative foundation for a Brackern protest singer",
        "paragraphs": [
          "Giving expression to Brackern suffering, carrying forward their warning against hatred and seeking to hear their voice establish a foundation for future advocacy. A protest-singer storyline would be a potential development of these existing elements rather than a wholly unrelated replacement.",
          "On 29 October 2020, Jeevun Sidhu explained: <q>She absolutely would do her best to GIVE THE BRACKERN A VOICE if she knew what she was dealing with.</q> This distinguishes the established character direction from an unrealised liberation storyline."
        ]
      },
      {
        "heading": "How influencers cherry-picked evidence concerning Seraphine and the Brackern",
        "paragraphs": [
          "Riot published <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine</a> on 12 October 2020, explicitly establishing Seraphine's empathy, the cultural importance of song to the Brackern and the distinction between being unable to save them and being indifferent towards their suffering.",
          "Yet these fundamental aspects of her characterisation were repeatedly omitted or discounted throughout the influencer coverage.",
          "<strong>Original primary-source omissions</strong>"
        ],
        "table": {
          "headers": [
            "Influencer",
            "Evidence presented",
            "Evidence omitted or discounted"
          ],
          "rows": [
            [
              "TBSkyen — 13 October 2020",
              "Original biography and controversial Skarner voice line. Claimed Seraphine “doesn't seem to give a shit” (11:45–12:55).",
              "Riot's explanation of her inability to rescue the Brackern, the importance of their songs and her empathetic relationship with them."
            ],
            [
              "Skooch — 16 October 2020",
              "Compared extensive K/DA promotional material against the short Runeterra biography (05:13–06:58).",
              "An entire official developer article establishing her Runeterra characterisation, magical abilities, motivations and relationship with the Brackern."
            ],
            [
              "Necrit — 18 October 2020",
              "Narrated her emotional distress, guidance from the Brackern and efforts to reconcile the cities. Subsequently claimed “absolutely no struggle in her story” (approximately 11:32) and “She just doesn't have a motivation” (14:26–15:24).",
              "Discounted the narrative evidence he had personally presented, alongside Riot's original developer explanation."
            ],
            [
              "NickyBoi — 24 October 2020",
              "Used concept artwork originating from Champion Insights whilst characterising Seraphine as a “narcissistic, selfish sociopath” (10:47–11:32).",
              "The narrative explanations within the very same article from which the artwork originated, including her empathy, Brackern song and inability to rescue them."
            ],
            [
              "ProGuides — 24 October 2020",
              "Used Champion Insights to explain K/DA and alternative stage designs. Suggested Seraphine should undertake a Brackern rescue mission (12:41–13:14).",
              "Riot wrote that Seraphine couldn’t save the trapped souls."
            ]
          ]
        }
      },
      {
        "heading": "Continued cherry-picking following Riot's biography revisions",
        "paragraphs": [
          "On 29 October 2020, Riot published <a href=\"/seraphine-lore-changes/\">six substantive biography revisions</a>. Three were particularly relevant to Seraphine's relationship with the Brackern:",
          "These interconnected revisions establish mourning, continuing concern for the Brackern and Seraphine's motivation to give others a voice."
        ],
        "points": [
          "<strong>#3:</strong> <q>Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "<strong>#5:</strong> <q>Seraphine hoped the crystal’s voice would be among them.</q>",
          "<strong>#6:</strong> <q>because to her, everyone deserves to be HEARD—especially those who are struggling.</q>"
        ],
        "table": {
          "headers": [
            "Influencer",
            "Days since revisions",
            "Selective presentation"
          ],
          "rows": [
            [
              "Necrit — 4 November 2020",
              "6",
              "Compared only 2 of 6 revisions, omitting the three interconnected changes from his biography comparison, despite narrating related evidence of continuing concern in Standing Room Only."
            ],
            [
              "Skooch — 6 November 2020",
              "8",
              "Recommended NickyBoi's pre-revision analysis without supplying the revised narrative context."
            ],
            [
              "NickyBoi and Skooch — 14 November 2020",
              "16",
              "Claimed the Brackern aspect had been removed entirely. Presented Seraphine's elegy (03:50–04:02) but dismissed it on the premise that she could instead liberate the Brackern."
            ],
            [
              "TBSkyen — 27 January 2021",
              "90",
              "Compared only 3 of 6 revisions, omitting #3, #5 and #6 whilst spending approximately one minute (17:57–18:57) satirising revision #4. The omitted material already established the narrative foundation for the protest-singer direction he had proposed on 14 October 2020."
            ],
            [
              "TBSkyen — 18 June 2021",
              "232",
              "Part 1 repeats the career-exploitation implication; Part 2 narrates that she starts performing hoping to heal the city she loves and calls her abilities a natural fit for a protest singer. Part 3 identifies love for her home cities as her driving motivation and displays official concept art identified as originating in Champion Insights."
            ]
          ]
        }
      },
      {
        "heading": "Three Shorts — to power whose career?",
        "paragraphs": [
          "Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had SUNG an <strong>ELEGY</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.",
          "The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>",
          "Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I <strong>SING</strong> for my dead kin, so they know what they stole.</q> Seraphine's original 2020 <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is <strong>SING</strong> their <strong>ELEGY</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a>, 12 October 2020: <q><strong>SONG</strong> is important to the brackern, and that <strong>SONG</strong> continues from their crystals.</q>",
          "Champion Insights also records Riot's gameplay rationale of encouraging cooperation between teammates. Compare TBSkyen's own account of slurs and violent insults in his comments (Part 1, 00:35–00:39) and Craisze's condemnation of fandom hatred six years after release.",
          "The trilogy accumulated approximately 2,092,000 views and 135,000 likes combined, captured 29 November 2026.",
          "Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."
        ],
        "table": {
          "headers": [
            "Short and timestamp",
            "TBSkyen's own words"
          ],
          "rows": [
            [
              "Part 1 — 00:28–00:34",
              "“accidentally implying that she's abusing the soul of one of skarner's people to power her career”"
            ],
            [
              "Part 2 — 00:26–00:31",
              "“she starts performing hoping to heal the city she loves”"
            ],
            [
              "Part 3 — subtitle at 00:27",
              "“a love of the cities she calls her home is the driving force that motivates her”"
            ]
          ]
        }
      },
      {
        "heading": "October 2026 — the same claim six years later",
        "paragraphs": [
          "On 11 October 2026, Craisze's retrospective reused historical influencer clips (12:32–13:25) and Reddit posts (15:52–16:02), then asserted (15:29–15:35) that Seraphine acts <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. At 20:17–20:26, the same essay condemns fandom hatred. This documents the recurrence of the earlier interpretation six years later.",
          "<a href=\"#finding-three-shorts-to-power-whose-career\">Skarner’s DreamSONG, Seraphine’s ELEGY and the original three Shorts</a>"
        ]
      },
      {
        "heading": "The fundamental contradiction",
        "paragraphs": [
          "Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I SING for my dead kin, so they know what they stole.</q>",
          "Seraphine's original <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is SING their ELEGY.</q>",
          "Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">original developer article (12 October 2020)</a>: <q>SONG is important to the brackern, and that SONG continues from their crystals.</q>",
          "The influencers' selective presentation excluded or discounted the very narrative elements connecting Seraphine's abilities and motivation to Skarner's established struggle.",
          "The resulting portrayal of Seraphine as indifferent towards the Brackern stands in direct opposition to the original characterisation documented above."
        ]
      },
      {
        "heading": "The irony of #JusticeForSkarner",
        "paragraphs": [
          "The original lore connected Seraphine to the people Skarner sought to save. Her ability to hear their song and give expression to their suffering offered a narrative route towards addressing their communication problem. Later changes to Skarner’s lore replaced that original foundation. See <a href=\"/seraphine-skarner-brackern-retcon/\">#JusticeForSkarner and Riot’s retcon</a> for the chronology.",
          "Skarner's <em>Dreamsong</em>: <q>I SING for my dead kin, so they know what they stole.</q> Seraphine's original voice-over: <q>All I can do is SING their ELEGY.</q> Seraphine's revised biography, 29 October 2020: <q>Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.</q> The irony of #JusticeForSkarner is that the hatred directed towards Seraphine echoed the very warning communicated by the Brackern themselves. The subsequent retcon removed the original narrative foundation through which Seraphine could help address Skarner's established communication struggle."
        ]
      },
      {
        "heading": "Further reading",
        "paragraphs": [
          "<strong>Misinformation investigation</strong><br><a href=\"/seraphine-lore-misinformation-investigation/\">Full misinformation investigation</a><br><a href=\"/seraphine-misinformation/\">Seraphine misinformation explained</a><br><a href=\"/seraphine-necrit/\">Necrit — Primary-source cross-examination</a><br><a href=\"/seraphine-tbskyen/\">TBSkyen — Brackern claims and omitted evidence</a><br><a href=\"/seraphine-nickyboi/\">NickyBoi — Cherry-picking and the hate train</a><br><a href=\"/seraphine-skooch/\">Skooch — Selective evidence and influencer amplification</a><br><a href=\"/seraphine-proguides/\">ProGuides — Sona-copy allegation and omitted evidence</a><br><a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">TBSkyen — Part 1</a><br><a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">TBSkyen — Part 2</a><br><a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">TBSkyen — Part 3</a><br><a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze — Seraphine Six Years Later</a>",
          "<strong>Supporting lore and historical evidence</strong><br><a href=\"/seraphine-original-lore/\">Seraphine's original lore</a><br><a href=\"/seraphine-skarner/\">Seraphine and Skarner</a><br><a href=\"/seraphine-brackern/\">Seraphine and the Brackern</a><br><a href=\"/seraphine-lore-changes/\">All six biography revisions</a><br><a href=\"/seraphine-skarner-brackern-retcon/\">#JusticeForSkarner and the Brackern retcon</a><br><a href=\"/skarnerphine/\">Skarnerphine</a><br><a href=\"/sources/\">Primary-source register</a>"
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Garen champion profile (comparative gameplay and narrative characterisation)",
        "url": "https://www.leagueoflegends.com/en-us/champions/garen/"
      },
      {
        "label": "Riot — Dreamsong by Rayla Heide (official archived story)",
        "url": "https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/"
      },
      {
        "label": "Riot — Skarner biography and Dreamsong (12 May 2016, contemporary archive)",
        "url": "https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html"
      },
      {
        "label": "Rayla Heide — Shurima narrative Q&A (15 May 2016 archive)",
        "url": "https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html"
      },
      {
        "label": "Riot — Champion Insights: Seraphine (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Riot — Seraphine publication archive",
        "url": "https://www.leagueoflegends.com/en-us/news/tags/seraphine/"
      },
      {
        "label": "Riot — Standing Room Only",
        "url": "https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/"
      },
      {
        "label": "Jeevun Sidhu — 29 October 2020 statement",
        "url": "https://twitter.com/JeevunSidhu/status/1321936795597066241"
      },
      {
        "label": "League Wiki — historical voice-over record",
        "url": "https://wiki.leagueoflegends.com/en-us/Seraphine/History"
      },
      {
        "label": "Full investigation — historical biography comparison and influencer transcripts",
        "url": "/seraphine-lore-misinformation-investigation/"
      }
    ],
    "related": [
      "tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3",
      "craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong",
      "skarnerphine",
      "seraphine-original-lore",
      "seraphine-skarner",
      "seraphine-brackern",
      "seraphine-lore-changes",
      "seraphine-skarner-brackern-retcon",
      "seraphine-misinformation", "skarner-biography", "seraphine-champion-theme-song"]
  },
  {
    slug: 'seraphine-original-lore',
    title: 'Seraphine Lore Explained — Original Story, Skarner & Brackern',
    description: 'Explore Seraphine\'s original League of Legends lore, biography, personality, connection to Skarner and the Brackern, and Riot Games\' documented 2020 lore revisions.',
    eyebrow: 'THE ORIGINAL RECORD · 12 OCTOBER 2020',
    lead: '<strong>EMPATHY. SONG. ELEGY. 12 OCTOBER 2020.</strong> The original developer explanation predates the influencer lore accusations. Riot’s <em>official League of Legends website</em> published <em>Champion Insights: Seraphine</em> on 12 October 2020, before the influencer lore videos. Skooch omitted that source from his comparison; NickyBoi displayed artwork originating in it at 10:07 without its narrative context; and T B Skyen’s and Necrit’s accusations did not address its explicit explanations of empathy and Brackern suffering. <a href="/seraphine-lore/">Seraphine Lore — original story, Skarner &amp; the Brackern</a>.',
    sections: [
      {"heading":"Clan Ferros — the historical exploitation of the Brackern","paragraphs":["<strong>Generations before Seraphine's birth, Clan Ferros amassed wealth by harvesting Brackern crystals.</strong> The <a href=\"https://universe.leagueoflegends.com/en_US/story/champion/camille/\">original Camille biography</a> and its <a href=\"https://www.surrenderat20.net/2016/11/piltover-story-page.html\">2016 archive</a> describe the early expeditions of Camille's great-great-aunt Elicia Ferros and the family's accumulated fortune. Skarner's <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html\">2016 biography</a> describes the mass killing and theft of Brackern life stones by human crystal thieves.","The historical Wiki chronology dates Camille's birth to 916 AN and Seraphine's to 979 AN, 63 years apart. Clan Ferros was already wealthy at Camille's birth. <a href=\"/seraphine-double-standards/\">Historical responsibility, original sources and the dated chronology</a>."]},
      {"heading":"Seraphine’s official champion theme — 29 October 2020","paragraphs":["Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/tags/seraphine/\">official publication chronology</a> records the champion theme and Standing Room Only at the same time: 29 October 2020, 20:00 UTC. <a href=\"https://www.youtube.com/watch?v=O11UcwRctAE\">The Starry-Eyed Songstress</a>, performed by Jasmine Clarke, has music and lyrics credited to Riot Music Team. Its lyrics address isolation, vulnerability, perseverance and acceptance of imperfection.","Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/dev-composing-caitlyn-s-theme/\">2021 Caitlyn composition article</a> specifically identifies Seraphine’s theme as an example of Piltover’s musical identity. Its <a href=\"https://www.riotgames.com/en/news/creating-champion-themes-riot-games-music\">2023 champion-theme development article</a> documents collaboration between music, narrative, design and art teams. Champion themes are official characterisation evidence. <a href=\"/seraphine-champion-theme-song/\">Read the theme and Riot Music source examination</a>."]},
      { heading: 'The official League article omitted from influencer lore criticism', paragraphs: [
        'On <strong>12 October 2020</strong>, Riot published <em>Champion Insights: Seraphine</em>. Narrative writer Rayla “Jellbug” Heide described a character intended to be <em>deeply empathetic</em>. Riot explained that Seraphine experiences other people’s emotions as music, rather than merely hearing conventional sounds.',
        'Daniel “Istogaiden” Couts described the Brackern souls inside Hextech crystals, including members of Skarner’s family. Seraphine can hear their song and connects particularly with one crystal, whose presence helps her learn to manage the overwhelming songs around her.',
        'Riot’s developer explanation also distinguishes Seraphine’s <strong>inability to free the trapped souls</strong> from indifference towards them. In that stated conception, listening and singing back the songs she hears are part of her desire to connect people. Compare Riot’s account with the “Retribution” reply under <a href="/mrtalkingtree/">MrTalkingTree’s Skarner artwork</a>.'
      ] },
      { heading: 'The biography and the launch', paragraphs: [
        'Riot’s original champion biography followed on <strong>13 October 2020</strong>. It described a Piltover-born singer whose family came from Zaun, the difficulty of hearing surrounding emotions and a device built with a Hextech crystal.',
        'The original biography did not make every boundary of Seraphine’s knowledge unambiguous. That ambiguity, combined with the early voice-over, helped produce an interpretation in which she fully understood the Brackern’s fate and remained unconcerned. The original developer explanation is essential context for evaluating that reading.',
        "On 29 October 2020, <a href=\"https://twitter.com/JeevunSidhu/status/1321936795597066241\">Jeevun Sidhu stated</a>: <q>She absolutely would do her best to GIVE THE BRACKERN A VOICE if she knew what she was dealing with.</q>"
      ] },
      { heading: 'The chronological source record', table: { headers: ['Date', 'Document or event', 'Why it matters'], rows: [
        ['12 October 2020', 'Champion Insights: Seraphine', 'Explicit original design intent, empathy, music, Brackern and Hextech context'],
        ['13 October 2020', 'Seraphine Champion Bio', 'Original in-universe biography, before the later changes'],
        ['28 October 2020', 'Marc Merrill’s response', "ah, that wasn't cool and was supposed to have been removed from the IP =p it will be fixed"],
        ['29 October 2020', 'Champion release, Standing Room Only and Jag’s statement', 'Subsequent published story, biography clarifications and explanation of removed dialogue']
      ] } },
      { heading: 'Marc Merrill’s original statement', paragraphs: [
        "On 28 October 2020, Riot co-founder Marc Merrill stated: <q>ah, that wasn't cool and was supposed to have been removed from the IP =p it will be fixed</q>. <a href=\"https://x.com/MarcMerrill/status/1321595282878996482\">Original Twitter statement</a>.",
        'The wording establishes that removal was already intended when Merrill responded, supporting the distinction between intended characterisation and released material.'
      ] },
      {"heading":"Later retellings and the original source chronology","paragraphs":["Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had sung an <strong>elegy</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>","On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.","On 11 October 2026, Craisze's retrospective reused historical influencer clips (12:32–13:25) and Reddit posts (15:52–16:02), then asserted (15:29–15:35) that Seraphine acts <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. At 20:17–20:26, the same essay condemns fandom hatred. This documents the recurrence of the earlier interpretation six years later.","The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>","Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."]},
      { heading: 'Why these dates matter', paragraphs: [
        'The test for a historical claim is the evidence <strong>available when that claim was made</strong>. The 12 October developer article was already public before several prominent reactions, whereas the 29 October revisions cannot fairly be expected to appear in earlier videos.',
        'This account addresses the <strong>original 2020</strong> material. Current biographies and later changes to Skarner should not silently replace the record from the release period.'
      ] }
    ],
    references: [ { label: 'Riot — Champion Insights: Seraphine (12 October 2020)', url: insights }, { label: 'Riot — Seraphine publication archive (dated entries)', url: riotArchive }, { label: 'Riot — current Seraphine biography (not a preserved 2020 snapshot)', url: biography }, { label: 'Jeevun Sidhu — original October 2020 statement', url: sidhu } ],
    related: ["league-of-legends-business-model", "seraphine-marketing-controversy", "seraphine-release-controversy", "seraphine-helped-brackern-skarner", 'seraphine-skarner', 'seraphine-lore-changes', 'sources', "seraphine-champion-insights", "seraphine-personality", "seraphine-voice-lines", "seraphine-champion-biography", "seraphine-champion-theme-song", "skarner-biography"]
  },
  {
    slug: 'seraphine-skarner',
    title: 'Seraphine and Skarner: The Original Brackern Controversy — What the Lore Established',
    description: 'Riot’s official League website published the Brackern explanation before the exploitation accusations. Compare T B Skyen’s and others’ claims with that omitted context.',
    eyebrow: 'SKARNER · DREAMSONG · CLAN FERROS',
    lead: '<strong>CLAN FERROS harvested Brackern crystals generations before Seraphine\'s birth in 979 AN.</strong> <a href="/clan-ferros-genocide/">Original historical responsibility</a> — compare Skarner\'s DreamSONG, Seraphine\'s ability to HEAR and her ELEGY. Influencers accused Seraphine of knowingly exploiting Skarner’s people, despite Riot’s <em>official League of Legends website</em> having already explained that inability to free Brackern souls did not mean indifference.',
    sections: [
      {"heading":"Clan Ferros — the historical exploitation of the Brackern","paragraphs":["<strong>Generations before Seraphine's birth, Clan Ferros amassed wealth by harvesting Brackern crystals.</strong> The <a href=\"https://universe.leagueoflegends.com/en_US/story/champion/camille/\">original Camille biography</a> and its <a href=\"https://www.surrenderat20.net/2016/11/piltover-story-page.html\">2016 archive</a> describe the early expeditions of Camille's great-great-aunt Elicia Ferros and the family's accumulated fortune. Skarner's <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html\">2016 biography</a> describes the mass killing and theft of Brackern life stones by human crystal thieves.","The historical Wiki chronology dates Camille's birth to 916 AN and Seraphine's to 979 AN, 63 years apart. Clan Ferros was already wealthy at Camille's birth. <a href=\"/seraphine-double-standards/\">Historical responsibility, original sources and the dated chronology</a>."]},
      { heading: 'What the original material established', paragraphs: [
        'In the 2020 setting, Hextech crystals were connected to the souls of the Brackern. Riot’s <em>Champion Insights</em> specifically identified Skarner’s family and established that Seraphine could hear the crystal’s song.',
        'The connection was not presented solely as a power supply. The article explained that the crystal helped her manage her otherwise overwhelming perception of emotions and that she could hear songs from souls described as tormented and joyous.',
        '<strong>Hearing and understanding the Brackern are distinct abilities in the original narrative.</strong> The original biography’s language left room for dispute about the extent of that understanding.',
          "<a href=\"/seraphine-gemini/#google-ai-cites-our-deicideares-investigation\">Google’s AI Overview on 31 December 2026</a> drew on the DeicideAres fact-check to explain why hearing the Brackern fitted Skarner’s original story."
      ] },
      { heading: 'Brackern communication and Seraphine’s knowledge', table: { headers: ['Question', 'Evidence and distinction'], rows: [
        ['Does Hextech have a Brackern connection?', 'Yes — Riot’s 12 October 2020 developer article explicitly describes the trapped souls.'],
        ['Can Seraphine hear a Brackern crystal?', 'Yes — the intended hearing ability and her connection with a particular crystal are explicit.'],
        ['Did the initial biography communicate everything clearly?', 'No — its wording and the original voice-over generated ambiguity and criticism.'],
        ['Did Riot intend Seraphine to be indifferent to suffering?', 'No — the original developer explanation describes empathy as foundational and separates inability to save the souls from indifference.'],
        ['Did criticism of the stage and Hextech therefore have no basis?', 'The stage design and published lore are distinct from the documented characterisation.']
      ] } },
      { heading: 'Why the voice-over matters', paragraphs: [
        'The early first-encounter line addressing Skarner’s missing kind was criticised for its delivery. The line was subsequently removed. The delivery failed to communicate the intended characterisation. What reached the public could conflict with the empathetic personality described in the developer article.',
        'On 29 October 2020, gameplay designer Jeevun “Jag” Sidhu explained that the recorded lines had been removed because they did not fit the story the team was telling. The original developer statement and the shipped dialogue should be examined together, rather than treating either as the entire record.',
        "On 29 October 2020, <a href=\"https://twitter.com/JeevunSidhu/status/1321936795597066241\">Jeevun Sidhu stated</a>: <q>She absolutely would do her best to GIVE THE BRACKERN A VOICE if she knew what she was dealing with.</q>"
      ] },
      {"heading":"The original Brackern evidence and later interpretations","paragraphs":["Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had sung an <strong>elegy</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>","Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I <strong>sing</strong> for my dead kin, so they know what they stole.</q> Seraphine's original 2020 <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is <strong>sing</strong> their <strong>elegy</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a>, 12 October 2020: <q><strong>Song</strong> is important to the brackern, and that <strong>song</strong> continues from their crystals.</q>","The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>","On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.","On 11 October 2026, Craisze's retrospective reused historical influencer clips (12:32–13:25) and Reddit posts (15:52–16:02), then asserted (15:29–15:35) that Seraphine acts <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. At 20:17–20:26, the same essay condemns fandom hatred. This documents the recurrence of the earlier interpretation six years later.","Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."]},
      { heading: 'After the original lore', paragraphs: [
        'Later revisions to Skarner and the Brackern changed how Hextech’s history fits contemporary Runeterra continuity. Those developments are relevant to <strong>modern canon</strong>, but they do not change what the October 2020 developers had already published.'
      ] }
    ],
    references: [ { label: 'Riot — Champion Insights: Seraphine', url: insights }, { label: 'Riot — official Seraphine publication timeline', url: riotArchive }, { label: 'League Wiki — historical Seraphine voice lines', url: voiceHistory }, { label: 'Jeevun Sidhu — 29 October 2020 statement', url: sidhu } ],
    related: ["skarnerphine", "seraphine-helped-brackern-skarner", 'seraphine-skarner-brackern-retcon', 'seraphine-original-lore', 'seraphine-brackern', 'seraphine-lore-changes', "skarner-biography", "seraphine-champion-theme-song"]
  },
  {
    "slug": "seraphine-skarner-brackern-retcon",
    "title": "#JusticeForSkarner: The 2020 Hate Train, Seraphine’s Brackern Role and Riot’s Retcon",
    "description": "The 2020 #JusticeForSkarner backlash, Jeevun Sidhu’s confirmation of Seraphine’s Brackern role, Riot’s lore revisions and the feedback-driven Skarner VGU.",
    "eyebrow": "#JUSTICEFORSKARNER · WHAT RIOT PUBLISHED AND REWROTE",
    "lead": "The #JusticeForSkarner hashtag circulated amid 2020 backlash even though the <em>official League of Legends website</em> had already documented Seraphine’s direct connection to Skarner’s family on 12 October. The influencer accusations omitted the article’s explanations of empathy and Brackern song. Jeevun Sidhu confirmed on 29 October that she would try to GIVE THE BRACKERN A VOICE; Riot’s later Skarner rewrite removed the original crystal-based storyline.",
    "sections": [
      {"heading":"Clan Ferros — the historical exploitation of the Brackern","paragraphs":["<strong>Generations before Seraphine's birth, Clan Ferros amassed wealth by harvesting Brackern crystals.</strong> The <a href=\"https://universe.leagueoflegends.com/en_US/story/champion/camille/\">original Camille biography</a> and its <a href=\"https://www.surrenderat20.net/2016/11/piltover-story-page.html\">2016 archive</a> describe the early expeditions of Camille's great-great-aunt Elicia Ferros and the family's accumulated fortune. Skarner's <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html\">2016 biography</a> describes the mass killing and theft of Brackern life stones by human crystal thieves.","The historical Wiki chronology dates Camille's birth to 916 AN and Seraphine's to 979 AN, 63 years apart. Clan Ferros was already wealthy at Camille's birth. <a href=\"/seraphine-double-standards/\">Historical responsibility, original sources and the dated chronology</a>."]},
      {
        "heading": "2016: Skarner needed a human who could hear his people's dreamsong",
        "paragraphs": [
          "In the original Brackern narrative, Skarner’s quest was not simply to fight a villain. Humans stole and used his people’s life crystals; the Brackern communicated through dreamsong and struggled to make humans understand their suffering.",
          "In a May 2016 developer Q&A preserved by <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html\">Surrender at 20</a>, narrative writer Rayla “Jellbug” Heide described the woman from <em>Dreamsong</em> as a surviving human who could carry Skarner’s message to other people. Heide also explained that Brackern could communicate through emotions and images resembling poetry or song, and that humans might learn to hear them.",
          "The May 2016 developer explanation therefore establishes the original story’s communication problem: Skarner’s people needed humans to hear and understand their dreamsong."
        ]
      },
      {"heading":"Dreamsong: healing, hatred and the human intermediary","paragraphs":["Skarner’s original story explicitly describes singing to heal, then depicts his descent into rage when humanity cannot understand him. Seraphine’s crystal warns of unchecked hatred in the 2020 biography; Standing Room Only depicts reciprocal listening and temporary reconciliation. Read the <a href=\"/skarner-dreamsong/\">nine-theme comparison and the writer’s explanation of the surviving woman</a>.","The 2016 Q&A confirms the unnamed survivor is not a champion but can communicate Skarner’s dreamsong to other humans. Seraphine’s later ability continues this narrative motif."]},
      {
        "heading": "2020: Seraphine was written to hear the people Skarner was trying to save",
        "paragraphs": [
          "Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">12 October 2020 <em>Champion Insights: Seraphine</em></a> stated that Hextech used crystals containing Brackern souls, explicitly including Skarner’s family. Narrative writer Daniel “Istogaiden” Couts described Seraphine as the first person able to hear the Brackern singing from those crystals. A particular crystal’s song helped her cope with overwhelming emotional hearing.",
          "Riot published this direct Skarner–Seraphine connection on the <strong>official League of Legends website on 12 October 2020</strong>. The influential lore accusations cross-examined in this investigation omitted Riot’s explanations of Seraphine’s empathy and why she could not save trapped souls without that implying indifference.",
          "Riot also explained in 2020 that her inability to free trapped souls did not mean she lacked compassion. Her intended role was to connect and uplift people through music, not knowingly torment Skarner’s family."
        ]
      },
      {
        "heading": "29 October 2020: Jeevun Sidhu confirmed Seraphine’s intended Brackern role",
        "paragraphs": [
          "After criticism of Seraphine’s original biography and Skarner interaction, senior designer <a href=\"https://twitter.com/JeevunSidhu/status/1321936795597066241\">Jeevun “Jag” Sidhu clarified</a> that players understood Hextech’s Brackern origins, but Seraphine herself did not yet understand the identity or circumstances of the consciousness she could hear. <a href=\"https://www.dexerto.com/league-of-legends/riot-already-changing-seraphine-league-of-legends-fan-backlash-1442889/\">Contemporary reporting preserves the thread</a>.",
          "Sidhu stated: <q>She absolutely would do her best to GIVE THE BRACKERN A VOICE if she knew what she was dealing with.</q> He also expressed the hope that Riot would expand that story. This confirms the intended direction he described in 2020.",
          "Riot published Seraphine’s connection to Skarner’s family on 12 October and Sidhu clarified her intended response to the Brackern’s circumstances on 29 October. Both statements were publicly available during the original controversy."
        ]
      },
      {
        "heading": "October 2020: #JusticeForSkarner and Riot’s immediate lore revisions",
        "paragraphs": [
          "The #JusticeForSkarner hashtag appeared in the October 2020 backlash. Riot co-founder Marc Merrill publicly acknowledged disputed material on 28 October (<a href=\"https://x.com/MarcMerrill/status/1321595282878996482\">original statement</a>), and Riot then made six identifiable changes to Seraphine’s biography. Riot removed the controversial Skarner encounter VO separately. The original VO/QA failure obscured Riot’s stated narrative intent. The revisions followed the public criticism and addressed the published characterisation. See the <a href=\"/seraphine-lore-changes/\">six-change comparison</a>.",
          "Riot revised Seraphine’s existing portrayal, but did not publish the later Brackern advocacy storyline Sidhu had described. Skarner’s original crystal-exploitation storyline remained unresolved at that point.",
          "The #JusticeForSkarner criticism accused Seraphine of failing the Brackern. Sidhu’s 29 October statement said she would try to give them a voice when she knew their situation."
        ]
      },
      {
        "heading": "2022: Riot still explored continuing the original Skarner storyline",
        "paragraphs": [
          "Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-roadmap-april-2022/\">April 2022 Champion Roadmap</a> described several early Skarner VGU concepts. One explicitly explored continuing his existing lore: Skarner would be captured in Piltover, experimented upon to create a Hextech guardian, escape and seek revenge for what had been done to him and his people.",
          "Riot labelled those concepts exploratory, not approved plots. In 2022, Riot was still considering a storyline about Piltover exploiting the Brackern."
        ]
      },
      {
        "heading": "Documented product feedback: the 2022 vote and 2023 Skarner redesign",
        "paragraphs": [
          "Riot revised Seraphine's biography and dialogue amid the October 2020 backlash. Those are documented changes to published content.",
          "On <strong>7 January 2022</strong>, Riot opened a public VGU vote and included Skarner. Riot described his low play rate, outdated crystal-scorpion theme and intention to substantially change his visuals and story. Skarner won that vote.",
          "In <a href=\"https://www.leagueoflegends.com/en-gb/news/dev/dev-searching-for-skarner-s-sting/\">March 2023</a>, Riot published player-survey findings placing Skarner among the lowest champions in thematic appeal and popularity. The team explained its decision to replace his crystal theme and rebuild the Brackern as Ixtal's ancient earth elementalists.",
          "These are Riot's documented decisions and stated reasons: the 2020 Seraphine content revisions, the January 2022 player vote and the March 2023 survey-informed Skarner redesign. Riot’s account of the Skarner VGU attributes its direction to thematic and gameplay findings."
        ]
      },
      {
        "heading": "2023–2024: Riot removed the story's foundation",
        "paragraphs": [
          "In <a href=\"https://www.leagueoflegends.com/en-gb/news/dev/dev-searching-for-skarner-s-sting/\">March 2023</a>, Riot announced a fundamentally different approach. The new Brackern were ancient earth elementalists tied to Ixtal rather than crystals exploited by Piltover. Its designers explicitly chose to remove Skarner’s crystal theme, describing problems with thematic appeal and the character’s broader popularity and gameplay fantasy.",
          "In <a href=\"https://www.leagueoflegends.com/en-ph/news/dev/tl-dw-champs-lore-more-dev-update/\">October 2023</a>, Riot also confirmed a unified storytelling direction and said future updates would reconcile changes affecting champions including Skarner, Seraphine and Camille.",
          "The new Skarner arrived in <a href=\"https://www.leagueoflegends.com/en-us/news/game-updates/patch-14-7-notes/\">patch 14.7 in April 2024</a>. His <a href=\"https://www.leagueoflegends.com/en-sg/champions/skarner/\">current biography</a> places him as an ancient protector of Ixtal. His original purpose of rescuing Brackern life crystals stolen by humans no longer drives that characterisation.",
          "That was not a resolution of the old Brackern-exploitation storyline. Riot removed the original Brackern crystal-exploitation storyline in 2024, removing the foundation for further Seraphine–Skarner lore."
        ]
      },
      {
        "heading": "Hatred left unchecked — from the original lore to later commentary",
        "paragraphs": [
          "Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had SUNG an <strong>ELEGY</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>",
          "On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.",
          "On 11 October 2026, Craisze's retrospective reused historical influencer clips (12:32–13:25) and Reddit posts (15:52–16:02), then asserted (15:29–15:35) that Seraphine acts <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. At 20:17–20:26, the same essay condemns fandom hatred. This documents the recurrence of the earlier interpretation six years later.",
          "The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>",
          "Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I <strong>SING</strong> for my dead kin, so they know what they stole.</q> Seraphine's original 2020 <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is <strong>SING</strong> their <strong>ELEGY</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a>, 12 October 2020: <q><strong>SONG</strong> is important to the brackern, and that <strong>SONG</strong> continues from their crystals.</q>",
          "Champion Insights also records Riot's gameplay rationale of encouraging cooperation between teammates. Compare TBSkyen's own account of slurs and violent insults in his comments (Part 1, 00:35–00:39) and Craisze's condemnation of fandom hatred six years after release.",
          "The later reinterpretations document the persistence of the controversy.",
          "Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."
        ]
      },
      {
        "heading": "#JusticeForSkarner: the original Brackern storyline was removed, not resolved",
        "paragraphs": [
          "Under #JusticeForSkarner, critics accused Seraphine of exploiting Skarner’s people and failing to help them. Riot’s 12 October developer article had already established her ability to hear their souls, and Sidhu’s 29 October statement confirmed she would try to give them a voice if she discovered their situation.",
          "In the 2024 Skarner rewrite, Riot replaced the crystal-based Brackern exploitation storyline. It did not publish a resolution of the original plot in which the trapped Brackern were rescued and Skarner’s mission completed.",
          "The dated record is explicit: Riot's 2020 corrections followed the backlash; its April 2022 roadmap still considered continuing Skarner’s original lore; the March 2023 VGU update cited player-survey feedback; and the April 2024 release introduced the rewritten Skarner. The original shared crystal storyline no longer forms part of their current canon.",
          "<strong>#JusticeForSkarner demanded justice for the Brackern. Riot had established Seraphine’s ability to hear them and confirmed that she would try to give them a voice. Riot ultimately removed the original Brackern exploitation storyline rather than resolving it.</strong>"
        ]
      },
      {
        "heading": "Chronology: the story before and after",
        "table": {
          "headers": [
            "Date",
            "Evidence",
            "Consequence for the Skarner–Seraphine link"
          ],
          "rows": [
            [
              "May 2016",
              "Jellbug discusses Skarner’s dreamsong and a human intermediary",
              "Human communication was central to the Brackern plot."
            ],
            [
              "12 October 2020",
              "Riot publishes Champion Insights: Seraphine",
              "Seraphine can hear the Brackern souls, including Skarner’s family."
            ],
            [
              "29 October 2020",
              "Sidhu confirms Seraphine would try to GIVE THE BRACKERN A VOICE",
              "Intended moral direction is explicitly confirmed; future expansion is hoped for."
            ],
            [
              "January 2022",
              "Riot invites player votes for Skarner's VGU",
              "Skarner's crystal-scorpion theme and story are identified for a comprehensive rewrite."
            ],
            [
              "April 2022",
              "Riot concept art explores continuing old Skarner lore",
              "The original crystal-exploitation conflict remains a considered story option."
            ],
            [
              "March 2023",
              "Riot cites player surveys and confirms Ixtal/earth-elemental rewrite",
              "Player-survey results are cited as Riot announces the Ixtal Brackern rework."
            ],
            [
              "April 2024",
              "Skarner’s VGU launches",
              "The original rescue-the-life-crystals storyline is no longer his current canon."
            ]
          ]
        }
      }
    ],
    "references": [
      {
        "label": "2016 — Riot narrative writer Jellbug on Skarner, dreamsong and human intermediaries (archived developer Q&A)",
        "url": "https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html"
      },
      {
        "label": "12 October 2020 — Riot: Champion Insights: Seraphine",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "29 October 2020 — Jeevun Sidhu’s clarification on Seraphine and the Brackern",
        "url": "https://twitter.com/JeevunSidhu/status/1321936795597066241"
      },
      {
        "label": "29 October 2020 — Contemporary report preserving Sidhu’s clarification",
        "url": "https://www.dexerto.com/league-of-legends/riot-already-changing-seraphine-league-of-legends-fan-backlash-1442889/"
      },
      {
        "label": "April 2022 — Riot: Champion Roadmap (original-lore continuation explored)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-roadmap-april-2022/"
      },
      {
        "label": "March 2023 — Riot: Searching for Skarner’s Sting (VGU narrative direction)",
        "url": "https://www.leagueoflegends.com/en-gb/news/dev/dev-searching-for-skarner-s-sting/"
      },
      {
        "label": "October 2023 — Riot: Champs, Lore & More (canon alignment)",
        "url": "https://www.leagueoflegends.com/en-ph/news/dev/tl-dw-champs-lore-more-dev-update/"
      },
      {
        "label": "April 2024 — Riot: Patch 14.7 Notes",
        "url": "https://www.leagueoflegends.com/en-us/news/game-updates/patch-14-7-notes/"
      },
      {
        "label": "Riot — Skarner’s updated champion biography",
        "url": "https://www.leagueoflegends.com/en-sg/champions/skarner/"
      },
      {
        "label": "7 January 2022 — Riot: Choose a Champion Update (Skarner’s theme and story selected for the vote)",
        "url": "https://www.leagueoflegends.com/en-gb/news/community/choose-a-champion-update/"
      },
      {
        "label": "2022 — Riot: Skarner wins VGU poll; community-feedback-driven development",
        "url": "https://www.leagueoflegends.com/en-au/news/game-updates/voting-results-champion-update-thematic-revamp/"
      }
    ],
    "related": [
      "tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3",
      "craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong",
      "skarnerphine",
      "seraphine-helped-brackern-skarner",
      "seraphine-skarner",
      "seraphine-brackern",
      "seraphine-lore-changes",
      "seraphine-misinformation",
      "sources", "skarner-biography", "seraphine-champion-theme-song"]
  },
  {
    slug: 'seraphine-brackern',
    title: 'Seraphine and the Brackern: What Did the Hextech Crystal Actually Reveal?',
    description: 'Riot’s official 12 October League article explained Seraphine’s connection to Skarner’s family before YouTube accusations omitted that Brackern context.',
    eyebrow: 'THE BRACKERN CRYSTAL · 2020 CONTEXT',
    lead: 'Riot’s <em>official League of Legends website</em> explained on 12 October 2020 that Seraphine heard the Brackern souls and was intended to be deeply empathetic. Influencer accusations of deliberate exploitation failed to address that published explanation.',
    sections: [
      {"heading":"Clan Ferros — the historical exploitation of the Brackern","paragraphs":["<strong>Generations before Seraphine's birth, Clan Ferros amassed wealth by harvesting Brackern crystals.</strong> The <a href=\"https://universe.leagueoflegends.com/en_US/story/champion/camille/\">original Camille biography</a> and its <a href=\"https://www.surrenderat20.net/2016/11/piltover-story-page.html\">2016 archive</a> describe the early expeditions of Camille's great-great-aunt Elicia Ferros and the family's accumulated fortune. Skarner's <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html\">2016 biography</a> describes the mass killing and theft of Brackern life stones by human crystal thieves.","The historical Wiki chronology dates Camille's birth to 916 AN and Seraphine's to 979 AN, 63 years apart. Clan Ferros was already wealthy at Camille's birth. <a href=\"/seraphine-double-standards/\">Historical responsibility, original sources and the dated chronology</a>."]},
      { heading: 'The Brackern connection documented on Riot’s official League website', paragraphs: [
        'Seraphine was overwhelmed by the songs of other people’s emotions. Her parents obtained a Hextech crystal and built a dampening device to help her cope. The crystal also had a voice of its own.',
        'Riot’s original development article explained that <strong>the Brackern’s song mattered to them</strong> and that Seraphine learned from listening to a particular crystal. This contextualises the narrative role of the crystal before it became associated with her performance equipment.'
      ] },
      { heading: 'What the original crystal’s song did — and did not — establish', paragraphs: [
        'A Hextech crystal could contain an exploited Brackern soul, while the singer hearing it could still have been written as empathetic. Those propositions are not mutually exclusive. The question is whether the released story communicated the ethical conflict effectively.',
        'The October 2020 backlash frequently collapsed these separate issues into a simple character verdict. A more precise reading compares (1) the setting’s treatment of Brackern souls, (2) what Seraphine perceived, (3) what the dialogue implied, and (4) the developer explanation of her motives.'
      ] },
      {"heading":"The crystal's song versus the personal-gain interpretation","paragraphs":["Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had sung an <strong>elegy</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>","Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I <strong>sing</strong> for my dead kin, so they know what they stole.</q> Seraphine's original 2020 <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is <strong>sing</strong> their <strong>elegy</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a>, 12 October 2020: <q><strong>Song</strong> is important to the brackern, and that <strong>song</strong> continues from their crystals.</q>","The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>","On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.","On 11 October 2026, Craisze's retrospective reused historical influencer clips (12:32–13:25) and Reddit posts (15:52–16:02), then asserted (15:29–15:35) that Seraphine acts <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. At 20:17–20:26, the same essay condemns fandom hatred. This documents the recurrence of the earlier interpretation six years later.","Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."]},
      { heading: 'What changed', paragraphs: [
        'On 29 October 2020, Riot revised the biography to make the crystal’s communication less direct and to state Seraphine’s hope that the crystal’s voice would be among the voices she could hear. These changes are documented side by side in the biography revision analysis.',
        'The original material should remain the baseline for assessing videos and community posts published <em>before</em> those changes.',
        "On 29 October 2020, <a href=\"https://twitter.com/JeevunSidhu/status/1321936795597066241\">Jeevun Sidhu stated</a>: <q>She absolutely would do her best to GIVE THE BRACKERN A VOICE if she knew what she was dealing with.</q>"
      ] }
    ],
    references: [ {label:'Riot — Champion Insights: Seraphine',url:insights},{label:'Riot — Seraphine biography',url:biography},{label:'Riot — publication dates',url:riotArchive} ],
    related: ["seraphine-helped-brackern-skarner", 'seraphine-skarner', 'seraphine-lore-changes', 'sources', "skarner-biography", "seraphine-champion-theme-song"]
  },
  {
    slug: 'seraphine-lore-changes',
    title: 'Seraphine Lore Retcon: All 6 Original vs Revised Biography Changes (2020)',
    description: 'Interactive comparison of all six October 2020 Seraphine biography changes, with original and revised wording, Riot primary sources and influencer omissions.',
    eyebrow: 'THE OCTOBER 2020 REVISION RECORD',
    lead: 'Riot’s 29 October 2020 biography revision comprised <strong>six identified textual changes</strong>, rather than just the passages presented by some subsequent commentators. Its <em>official League of Legends article</em> had already established Seraphine’s empathy and Brackern connection on 12 October. The Skarner voice-line correction was separate.',
    sections: [
      {"heading":"League Wiki — community acknowledgement of historical lore corrections","paragraphs":["On 30 November 2026, the League of Legends Wiki sent an unsolicited notification that contributor 1Dawn2Dusk3 sent thanks for the edit to <em>Universe:The Starry-Eyed Songstress</em>. The edit summary identifies Dreamsong (2016), Rayla Heide’s narrative Q&A, Champion Insights, developer clarifications, all six biography revisions, original voice-over and Standing Room Only.","Evidence classification: positive independent community acknowledgement (social proof) of historical source remediation.","The 2020 changelog cited zero supporting sources for “ignorant rather than complicit”. Revisions 4091925 and 4098382 brought the total to ten, six years later. <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress?diff=prev&amp;oldid=4091925\">First historical lore correction — 4091925</a> · <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress?diff=prev&amp;oldid=4098382\">Second historical lore correction — 4098382</a> · <a href=\"/OSINT/Wikipedia/league-wiki-2026-historical-lore-corrections.md\">Permanent revision provenance</a>.","<a href=\"https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress?action=history\">League Wiki revision history</a> · <a href=\"/OSINT/Wikipedia/manifest.json\">Screenshot evidence manifest</a>."],"image":{"src":"/OSINT/Wikipedia/2026-11-30-league-wiki-historical-lore-edit-thanks.png","alt":"League of Legends Wiki email with thanks from 1Dawn2Dusk3 for the historical lore changelog edit.","caption":"League of Legends Wiki edit-thanks notification, 30 November 2026, 17:26 (UTC+7); screenshot captured at 17:31 (1000294468.png)."}},
      {"heading":"Related influencer cross-examinations","paragraphs":["Read the relevant individual cross-examinations: <a href=\"/seraphine-necrit/\">Necrit</a>, <a href=\"/seraphine-tbskyen/\">TBSkyen</a>."]},
      { heading: 'Six identified changes', paragraphs: [
        'The change register compares the biographies dated 13 and 29 October 2020. Ellipses denote surrounding text.'
      ], table: { headers: ['Change', 'Before', 'After'], rows: [
        ['1. Crystal voice', 'The voice was kind.', 'Though hard to hear, and harder to comprehend, the voice was kind.'],
        ['2. Clarity of speech', 'The voice helped Seraphine understand how to resonate with a crowd…', 'The voice rarely spoke clearly, but Seraphine felt its influence as it helped her understand how to resonate with a crowd…'],
        ['3. Warning about hatred', 'The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.', 'Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.'],
        ['4. Stage transformation', 'they repurposed the crystal to power its opposite', 'they gave the crystal a new home in its opposite'],
        ['5. Her hope for the crystal', 'No corresponding sentence.', 'Seraphine hoped the crystal’s voice would be among them.'],
        ['6. Final statement', 'because to her, everyone matters—especially those who are struggling.', 'because to her, everyone deserves to be heard—especially those who are struggling.']
      ] } },
      {"heading":"Hatred left unchecked — the revisions TBSkyen omitted","paragraphs":["The revised biography of 29 October 2020 states: <q>Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.</q>","On 27 January 2021, TBSkyen compared three of six changes, omitting #3, #5 and #6: the elegy, <q>Seraphine hoped the crystal’s voice would be among them.</q> and <q>because to her, everyone deserves to be heard—especially those who are struggling.</q> <strong>PLAUSIBLE DENIABILITY? Compare ALL SIX revisions.</strong> The review was published 90 days after the changes; its direct comparison leaves out precisely these three interconnected passages.","Part 1 (18 June 2021, 00:28–00:34): TBSkyen describes the lore as <q>accidentally implying that she's abusing the soul of one of skarner's people to power her career</q>.","Part 2, published the same day (00:26–00:31): <q>she starts performing hoping to heal the city she loves</q>.","The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q> Her original voice-over states: <q>The brackern fuel our city, our future... All I can do is SING their ELEGY.</q>","His Part 2 narration also calls her abilities <q>the world's most natural fit for a protest singer</q> (00:32–00:42), despite his earlier omission of the narrative foundations for that direction.","Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1 — The Seraphine hate is wildly disproportionate</a> and <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2 — Seraphine's lore makes her toothless</a>."]},
      {"heading":"The omitted revisions recur in six-year retrospectives","paragraphs":["Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had sung an <strong>elegy</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>","On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.","TBSkyen's January 2021 review omitted revisions #3, #5 and #6. Craisze narrates revision #3 as original lore at 15:03–15:21 whilst not presenting #5 and #6 in the timestamped transcript.","Revision #5: <q>Seraphine hoped the crystal’s voice would be among them.</q> Revision #6: <q>because to her, everyone deserves to be heard—especially those who are struggling.</q>","On 11 October 2026, Craisze's retrospective reused historical influencer clips (12:32–13:25) and Reddit posts (15:52–16:02), then asserted (15:29–15:35) that Seraphine acts <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. At 20:17–20:26, the same essay condemns fandom hatred. This documents the recurrence of the earlier interpretation six years later.","The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>","Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."]},
      { heading: 'What partial retcon comparisons leave out', paragraphs: [
        'Changes 1 and 2 limit how clearly Seraphine can comprehend the crystal. Change 3 reframes the warning as a song. Change 4 alters how the stage’s relationship to the crystal is described. Change 5 gives explicit expression to her continuing hope of hearing the crystal. Change 6 changes the closing statement about why she sings.',
        'These changes belong in their historical context: they cannot be retroactively used to judge a video published on 13 October, but they are directly relevant to videos evaluating the revisions after 29 October.'
      ] },
      { heading: 'The separate voice-line correction', paragraphs: [
        'The first-encounter line directed towards Skarner was removed separately.',
        "Contemporaneous statements from Marc Merrill and Jeevun Sidhu confirm that Riot recognised a mismatch between published/recorded material and the story the team intended. Merrill stated: <q>ah, that wasn't cool and was supposed to have been removed from the IP =p it will be fixed</q>. <a href=\"https://x.com/MarcMerrill/status/1321595282878996482\">Original statement, 28 October 2020</a>.",
        "On 29 October 2020, <a href=\"https://twitter.com/JeevunSidhu/status/1321936795597066241\">Jeevun Sidhu stated</a>: <q>She absolutely would do her best to GIVE THE BRACKERN A VOICE if she knew what she was dealing with.</q>"
      ] }
    ],
    references: [ {label:'Riot — 12 October developer explanation',url:insights},{label:'Riot — October 2020 Seraphine posts',url:riotArchive},{label:'League Wiki — Seraphine history',url:voiceHistory},{label:'Jeevun Sidhu — developer clarification',url:sidhu},{label:'Surrender at 20 — October 2020 developer posts',url:riotRedPosts} ],
    related: ["seraphine-helped-brackern-skarner", 'seraphine-original-lore', 'seraphine-skarner', 'sources', "seraphine-voice-lines", "seraphine-personality", "seraphine-champion-biography"]
  },
  {
    slug: 'seraphine-controversy',
    title: 'Why Is Seraphine Controversial? The Facts Behind the Misinformation',
    description: "Explore the Seraphine controversy and drama: 2020 release, Sona comparisons, K/DA marketing, false lore claims and Riot's original evidence.",
    eyebrow: 'RELEASE CONTROVERSY · 2020–2026 · FALSE NARRATIVES',
    lead: '<strong>18 VIDEOS. SIX INFLUENCERS. ~8,526,925 CUMULATIVE VIEWS. SIX YEARS.</strong> Read the original Riot evidence, the documented omissions and the <a href="/seraphine-player-abuse/">real-player harassment record</a>. Seraphine is controversial because her 2020 release combined criticism of K/DA marketing and her social-media campaign, the Sona-copy allegation and the accusation that she knowingly exploited Skarner’s people, the Brackern. That accusation is unsupported by Riot Games’ primary-source evidence and contradicts her documented characterisation. However, the lore accusations omitted crucial evidence Riot had already published on its <strong>official League of Legends website on 12 October 2020</strong>. Repeated influencer claims, cross-references and later search and AI source attribution helped sustain the misinformation beyond the original controversy. To understand the Seraphine drama, distinguish release criticism from specific factual accusations. Read the <a href="/seraphine-hate/">Seraphine hate fact-finding matrix — why do people hate Seraphine?</a> and the <a href="/seraphine-hate-train/">2020–2026 hate train chronology</a> for their respective evidence.',
    sections: [
      {"heading":"Six years later — October–December 2026","paragraphs":["<a href=\"/seraphine-lore-misinformation-six-years-later/\">Six-year lore misinformation chronology</a>: the October retrospective, November custom skin and FirstRespawn’s fair lore retelling with a false family-killing comment displaying 544 likes on 15 December 2026. Distinguish the influencer’s account from the comments and compare each exhibit with the original Riot sources."]},
      {"heading":"Related influencer cross-examinations","paragraphs":["Read the relevant individual cross-examinations: <a href=\"/seraphine-nickyboi/\">NickyBoi</a>, <a href=\"/seraphine-skooch/\">Skooch</a>, <a href=\"/seraphine-proguides/\">ProGuides</a>."]},
      { heading: 'Five threads of criticism', table: { headers: ['Issue', 'What was criticised', 'Relevant evidence'], rows: [
        ['Brackern / Skarner', 'A singer using Hextech associated with sentient Brackern souls.', 'The exact original lore, voice-over, developer intentions and subsequent edits.'],
        ['Sona-copy allegation', 'Riot identified Seraphine as its 2020 mid-lane release; Sona is an enchanter.', '<a href="https://www.leagueoflegends.com/en-gb/news/dev/dev-a-look-back-at-league-in-2020/">Riot’s 2020 retrospective</a>; <a href="https://www.leagueoflegends.com/en-gb/news/game-updates/patch-13-21-notes/">patch 13.21</a>; <a href="https://www.leagueoflegends.com/en-gb/news/game-updates/patch-10-2-notes/">patch 10.2</a>.'],
        ['K/DA marketing', 'Perception that a highly promoted skin overshadowed the Runeterra character.', 'Dates and volume of promotion versus published narrative material.'],
        ['Social-media persona', 'Claims that character accounts encouraged a parasocial relationship or exploited vulnerability.', 'The actual campaign posts, Riot responses and contemporary reporting.'],
        ['Stephanie likeness allegations', 'Claims that the champion resembled a real person linked to a Riot employee.', 'The claimant’s original account and Riot’s denial, with both attributed accurately.']
      ] } },
      { heading: 'The lore criticism is not a single question', paragraphs: [
        'Riot’s concept could establish a deeply empathetic singer while still producing a voice-over that undermined that intended characterisation. Criticism of how the result was delivered differs from a claim about what the original developers wanted her personality to be.',
        'The original 12 October 2020 article describes empathy and Brackern music explicitly. Any historical reconstruction of the lore criticism needs to take that source into account alongside the biography, first-encounter dialogue and 29 October revisions.'
      ] },
      {"heading":"Did Seraphine knowingly exploit Skarner and the Brackern?","paragraphs":["Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine</a> established her deep empathy, her ability to hear Brackern songs and her connection to souls in Hextech crystals, including Skarner’s family. It explicitly distinguished inability to save trapped souls from indifference.","Her original elegy voice line gives expression to Brackern suffering. The 29 October biography revisions establish the crystal’s elegy about unchecked hatred, her hope of hearing its voice and her principle that everyone deserves to be heard. Her efforts to reconcile Piltover and Zaun reflect the message communicated through that elegy.","Read <a href=\"/seraphine-helped-brackern-skarner/\">Seraphine Did Help the Brackern and Skarner — The Facts</a> for the interconnected evidence and its potential for future advocacy."]},
      {"heading":"How influencers fuelled Seraphine lore misinformation","table":{"headers":["Influencer","Documented finding"],"rows":[["Skooch","16 October: omitted Champion Insights from his comparison of K/DA and Runeterra material. 14 November: acknowledged generating views through repeated coverage and endorsed NickyBoi."],["NickyBoi","24 October: concept artwork at 10:07 (visual capture); sociopath characterisation at 10:47–11:32, without the relevant developer narrative context. 14 November: dismissed her elegy and claimed the Brackern aspect was removed entirely."],["Necrit","Repeatedly narrated evidence of struggle and motivation before discounting it. 4 November: compared only two of six biography revisions."],["TBSkyen","27 January 2021: 107 days after Champion Insights and 90 days after the biography revisions, compared only THREE of SIX changes whilst accusing Riot of introducing plausible deniability. Omitted #3 (ELEGY), #5 (HEARING the crystal) and #6 (EVERYONE DESERVES TO BE HEARD). On 18 June 2021, Part 3 displays concept artwork from Champion Insights without its crucial narrative explanation."],["ProGuides","Challenged the Sona-copy narrative and cited Riot’s design explanation, but omitted the same article’s inability-to-save explanation."]]},"paragraphs":["The <a href=\"/seraphine-lore-misinformation-investigation/\">full misinformation investigation</a> provides dated cross-examinations, exact timestamps, source comparisons and cumulative plausible-deniability assessments."]},
      {"heading":"Why is Seraphine still controversial years later?","paragraphs":["Influencers recommended one another’s videos & repeated the same claim. That can make one interpretation look like several independent accounts.","The November 2026 search and AI audit records prominent secondary commentary in results for Seraphine lore and controversy queries. <a href=\"https://en.wikipedia.org/wiki/Talk:Seraphine_(League_of_Legends)#h-Significant_problems_contaminating_SEO_over_6+_years.-20261120032500\" target=\"_blank\" rel=\"noopener noreferrer\">Wikipedia.org also went approximately six years without citing Riot’s original 12 October developer article.</a> These are subsequent mechanisms of propagation, not causes of the original 2020 backlash.","See <a href=\"/seraphine-misinformation/\">how Seraphine lore misinformation spread through influencer narratives, Google AI and Wikipedia</a> for the detailed evidence."]},
      {"heading":"Hatred left unchecked — the same-day contradiction","paragraphs":["The revised biography of 29 October 2020 states: <q>Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.</q>","Part 1 (18 June 2021, 00:28–00:34): TBSkyen describes the lore as <q>accidentally implying that she's abusing the soul of one of skarner's people to power her career</q>.","Part 2, published the same day (00:26–00:31): <q>she starts performing hoping to heal the city she loves</q>.","The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q> Her original voice-over states: <q>The brackern fuel our city, our future... All I can do is SING their ELEGY.</q>","In Part 1, TBSkyen acknowledges that <q>the discourse around her is frankly toxic</q> (00:00–00:07), and describes deleting comments containing slurs or violent insults (00:35–00:39). His acknowledgement of the hostility does not correct the career-exploitation accusation, which is unsupported by Riot Games’ primary-source evidence and contradicts her documented motivation. Both Shorts together reached approximately 1,267,000 views and 94,000 likes, captured 29 November 2026.","Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1 — The Seraphine hate is wildly disproportionate</a> and <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2 — Seraphine's lore makes her toothless</a>."]},
      {"heading":"From the 2021 trilogy to the 2026 retrospective","paragraphs":["Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had sung an <strong>elegy</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>","On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.","On 11 October 2026, Craisze's retrospective reused historical influencer clips (12:32–13:25) and Reddit posts (15:52–16:02), then asserted (15:29–15:35) that Seraphine acts <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. At 20:17–20:26, the same essay condemns fandom hatred. This documents the recurrence of the earlier interpretation six years later.","The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>","Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I <strong>sing</strong> for my dead kin, so they know what they stole.</q> Seraphine's original 2020 <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is <strong>sing</strong> their <strong>elegy</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a>, 12 October 2020: <q><strong>Song</strong> is important to the brackern, and that <strong>song</strong> continues from their crystals.</q>","Champion Insights also records Riot's gameplay rationale of encouraging cooperation between teammates. Compare TBSkyen's own account of slurs and violent insults in his comments (Part 1, 00:35–00:39) and Craisze's condemnation of fandom hatred six years after release.","Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."]},
      { heading: 'When several criticisms become one bandwagon narrative', paragraphs: [
        'Community backlash is an established part of Seraphine’s release history. The truth of every interpretation circulating within that backlash is a separate evidential question.',
        "In public posts dated 6 January 2022, NickyBoi described <q>a viscous cycle of hate for well over a year</q> and said he felt he had <q>helped encouraged</q> it. He urged readers to <q>leave her players alone, accept that there are people who like her</q>. He also stated: <q>The sheer amount of hatred festered from that video keeps me up at night sometimes</q>. <a href=\"https://x.com/NickyBoiYT/status/1478992366577012736\" rel=\"nofollow\">Original Twitter thread — 6 January 2022</a>.",
        'The investigation tests claims about her knowledge, motives and creators against dated evidence and distinguishes allegations from established facts.'
      ] }
    ],
    references: [{label:'Riot — Seraphine publication archive',url:riotArchive},{label:'Riot — original developer explanation',url:insights},{label:'Polygon — contemporary social-media campaign coverage',url:'https://www.polygon.com/interviews/2020/11/3/21548141/seraphine-controversy-league-of-legends-twitter/'}, {label:'Stephanie — The Problem With Seraphine',url:'https://step-nie.medium.com/the-problem-with-seraphine-58dc16c07e79'}, {label:'Wikipedia — Seraphine reception and sources',url:wikipedia}, {label:'Wikipedia talk page — Significant problems contaminating SEO over 6+ years',url:wikipediaTalk}],
    related: ["league-of-legends-business-model", "seraphine-marketing-controversy", "seraphine-release-controversy", "skarnerphine", 'seraphine-original-lore', 'seraphine-skarner', 'seraphine-misinformation', 'seraphine-helped-brackern-skarner', 'seraphine-lore-changes', 'seraphine-skarner-brackern-retcon']
  },
  {
    slug: 'seraphine-misinformation',
    title: 'How Seraphine Lore Misinformation Spread: Influencer Cherry-Picking, Google AI and Wikipedia',
    description: 'Riot published the contrary lore on the official League site before 2020 YouTube criticism. Examine named influencer omissions, Google AI source attributions and Wikipedia’s six-year gap.',
    eyebrow: 'CLAIM-BY-CLAIM AUDIT',
    lead: 'Riot’s <em>Champion Insights: Seraphine</em> appeared on the <strong>official League of Legends website on 12 October 2020</strong>. Skooch omitted it from his promotional comparison; NickyBoi used artwork originating in it but not its narrative explanation; T B Skyen and Necrit did not account for its contrary lore; and ProGuides cited the article for design but omitted its Brackern rescue explanation. The audit tracks influencer cross-references and later source attribution in Google and AI, while documenting <strong><a href="https://en.wikipedia.org/wiki/Talk:Seraphine_(League_of_Legends)#h-Significant_problems_contaminating_SEO_over_6+_years.-20261120032500" target="_blank" rel="noopener noreferrer">Wikipedia.org’s six-year failure to cite the Riot article</a></strong>.',
    sections: [
      {"heading":"Clan Ferros — the historical exploitation of the Brackern","paragraphs":["<strong>Generations before Seraphine's birth, Clan Ferros amassed wealth by harvesting Brackern crystals.</strong> The <a href=\"https://universe.leagueoflegends.com/en_US/story/champion/camille/\">original Camille biography</a> and its <a href=\"https://www.surrenderat20.net/2016/11/piltover-story-page.html\">2016 archive</a> describe the early expeditions of Camille's great-great-aunt Elicia Ferros and the family's accumulated fortune. Skarner's <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html\">2016 biography</a> describes the mass killing and theft of Brackern life stones by human crystal thieves.","The historical Wiki chronology dates Camille's birth to 916 AN and Seraphine's to 979 AN, 63 years apart. Clan Ferros was already wealthy at Camille's birth. <a href=\"/seraphine-double-standards/\">Historical responsibility, original sources and the dated chronology</a>."]},
      {"heading":"Six years later — October–December 2026","paragraphs":["<a href=\"/seraphine-lore-misinformation-six-years-later/\">Six-year lore misinformation chronology</a>: the October retrospective, November custom skin and FirstRespawn’s fair lore retelling with a false family-killing comment displaying 544 likes on 15 December 2026. Distinguish the influencer’s account from the comments and compare each exhibit with the original Riot sources."]},
      {"heading":"Horror imagery of a fictional feminine teenage girl — the 2021–2026 custom skin case","paragraphs":["A November 2026 Skarner custom skin, <em>It That Sings</em>, explicitly drew on a 2021 horror illustration of Seraphine, a fictional, feminine late-teen character. The earlier discussion included punitive interpretations of the artwork; the later Reddit post displayed a net score of +517 and 38 comments on 2 December 2026. The creator’s 16 November acknowledgement establishes the direct artistic source dependency. <a href=\"/seraphine-it-that-sings-skarner-custom-skin/\">Read the dated cultural-propagation case study</a>, including concerns for teenage girl fans, distinct from evidence of direct player harassment."]},
      {"heading":"League Wiki — community acknowledgement of historical lore corrections","paragraphs":["On 30 November 2026, the League of Legends Wiki sent an unsolicited notification that contributor 1Dawn2Dusk3 sent thanks for the edit to <em>Universe:The Starry-Eyed Songstress</em>. The edit summary identifies Dreamsong (2016), Rayla Heide’s narrative Q&A, Champion Insights, developer clarifications, all six biography revisions, original voice-over and Standing Room Only.","Evidence classification: positive independent community acknowledgement (social proof) of historical source remediation.","The 2020 changelog cited zero supporting sources for “ignorant rather than complicit”. Revisions 4091925 and 4098382 brought the total to ten, six years later. <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress?diff=prev&amp;oldid=4091925\">First historical lore correction — 4091925</a> · <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress?diff=prev&amp;oldid=4098382\">Second historical lore correction — 4098382</a> · <a href=\"/OSINT/Wikipedia/league-wiki-2026-historical-lore-corrections.md\">Permanent revision provenance</a>.","<a href=\"https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress?action=history\">League Wiki revision history</a> · <a href=\"/OSINT/Wikipedia/manifest.json\">Screenshot evidence manifest</a>."],"image":{"src":"/OSINT/Wikipedia/2026-11-30-league-wiki-historical-lore-edit-thanks.png","alt":"League of Legends Wiki email with thanks from 1Dawn2Dusk3 for the historical lore changelog edit.","caption":"League of Legends Wiki edit-thanks notification, 30 November 2026, 17:26 (UTC+7); screenshot captured at 17:31 (1000294468.png)."}},
      {"heading":"Related influencer cross-examinations","paragraphs":["Read the relevant individual cross-examinations: <a href=\"/seraphine-necrit/\">Necrit</a>, <a href=\"/seraphine-tbskyen/\">TBSkyen</a>, <a href=\"/seraphine-nickyboi/\">NickyBoi</a>, <a href=\"/seraphine-skooch/\">Skooch</a>, <a href=\"/seraphine-proguides/\">ProGuides</a>."]},
      { heading: 'The Riot article published on League’s official website — and omitted from the lore claims', paragraphs: [
        'Riot’s <a href="https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/">Champion Insights: Seraphine</a> was public on 12 October 2020. Rayla Heide described the intention to make Seraphine deeply empathetic. Daniel Couts explained her overwhelming perception of other people’s emotions, her special connection with a Brackern crystal and her use of music to connect with and uplift people.',
        'The omitted evidence was on <strong>Riot’s official League of Legends website</strong> before the influencer videos. Skooch did not include it in his promotional comparison; NickyBoi used its artwork but not its narrative explanations; T B Skyen and Necrit omitted its critical context; and ProGuides cited design passages without the explanation that inability to save the Brackern souls was not indifference. The dated evidence appears in the individual influencer audits below.'
      ] },
      {"heading":"Hatred left unchecked — the influencers' own words","paragraphs":["The revised biography of 29 October 2020 states: <q>Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.</q>","Part 1 (18 June 2021, 00:28–00:34): TBSkyen describes the lore as <q>accidentally implying that she's abusing the soul of one of skarner's people to power her career</q>.","Part 2, published the same day (00:26–00:31): <q>she starts performing hoping to heal the city she loves</q>.","The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q> Her original voice-over states: <q>The brackern fuel our city, our future... All I can do is SING their ELEGY.</q>","In Part 1 (00:35–00:39), TBSkyen acknowledges: <q>when i get comments about seraphine there's like an 80 percent chance that i have to delete them because they contain some kind of slur or violent insult</q>. In his own Part 2 narration, he acknowledges the altruistic motivation established by Riot’s primary sources and contradicted by the career-exploitation accusation.","On 14 November 2020 (09:58–10:13), Skooch stated: <q>I know that I have milked her for every single view I can</q>. On 12 October 2020 (07:38–10:18), TBSkyen acknowledged: <q>I leverage a parasocial relationship with my audience to get people to subscribe to my Patreon.</q>","The fictional character's alleged selfish motivation is unsupported by Riot Games’ primary-source evidence and contradicts her documented motivations. The commentators' audience incentives are documented in their own words.","Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1 — The Seraphine hate is wildly disproportionate</a> and <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2 — Seraphine's lore makes her toothless</a>."]},
      {"heading":"TBSkyen and NickyBoi — the same artwork-source pattern","image":{"src":"/OSINT/YouTube/images/2021-06-18-youtube-tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3.png","alt":"TBSkyen’s Part 3 Short paused at 00:27 of 00:59, displaying official Seraphine concept artwork and subtitles acknowledging love of her home cities as her driving motivation.","caption":"TBSkyen — 18 June 2021, Part 3 (00:27 / 00:59). Over EIGHT MONTHS after Riot published Champion Insights: Seraphine on 12 October 2020, TBSkyen displays official concept artwork originating from that article whilst omitting its crucial narrative explanations concerning Seraphine’s EMPATHY, the Brackern’s SONG and her inability to rescue them. His own subtitles explicitly acknowledge that LOVE for her home cities is her driving motivation, despite repeating the career-exploitation accusation in Part 1 of the SAME-DAY trilogy. SELECTIVE PRESENTATION OF PRIMARY-SOURCE EVIDENCE. His audience was shown the artwork, but not the accompanying narrative context that directly challenged the exploitation narrative. Approximately 825,000 views on this Short alone; 2.092 million across the trilogy, recorded 29 November 2026. To power whose career, exactly? Screenshot recorded 30 November 2026."},"paragraphs":["The 30 November 2026 capture (original file 1000294167.png) fixes both the official concept artwork and the acknowledgement of altruistic motivation to 00:27 / 00:59. The visible subtitle reads: “And when a love of the cities she calls her home is the driving force that motivates her, that's kinda disappointing.” The pictured design matches the left-hand concept exploration visible in NickyBoi’s 10:07 capture. This documents overlap in visual source material alongside the omitted narrative context.","Original biography, 13 October 2020: <q>The voice of her hextech crystal had spoken of what HATRED LEFT UNCHECKED could accomplish.</q> Revised biography, 29 October 2020: <q>Her hextech crystal had sung an <strong>elegy</strong> of what HATRED LEFT UNCHECKED could accomplish.</q>","On 18 June 2021, TBSkyen repeated the career-exploitation accusation in Part 1 (00:28–00:34), although Riot Games’ primary-source evidence does not support the accusation and directly contradicts the alleged motivation. In Part 2 (00:26–00:31), he said <q>she starts performing hoping to heal the city she loves</q>, and in Part 3 (subtitle at 00:27) identified <q>a love of the cities she calls her home</q> as her driving motivation. Part 3 also displays official concept artwork identified as originating in the same Riot developer article containing the omitted narrative explanations.","The original biography (13 October 2020) explicitly establishes her motivation: <q>because to her, everyone matters—especially those who are struggling.</q>","Skarner's 2016 <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a>: <q>I <strong>sing</strong> for my dead kin, so they know what they stole.</q> Seraphine's original 2020 <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">voice-over</a>: <q>The brackern fuel our city, our future... All I can do is <strong>sing</strong> their <strong>elegy</strong>.</q> Riot's <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a>, 12 October 2020: <q><strong>Song</strong> is important to the brackern, and that <strong>song</strong> continues from their crystals.</q>","Champion Insights also records Riot's gameplay rationale of encouraging cooperation between teammates. Compare TBSkyen's own account of slurs and violent insults in his comments (Part 1, 00:35–00:39) and Craisze's condemnation of fandom hatred six years after release.","Read <a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">Part 1</a>, <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Part 2</a>, <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Part 3</a> and <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Craisze's 2026 retrospective</a>."]},
      { heading: 'NickyBoi: concept art used, narrative context excluded', image: {"src":"/OSINT/YouTube/images/2020-10-24-youtube-nickyboi-why-seraphine-is-everything-wrong-with-modern-league-of-legends.png","alt":"NickyBoi’s video paused at 10:07 of 18:15, showing three Seraphine concept designs and platform explorations.","caption":"NickyBoi, 24 October 2020 · 10:07 / 18:15. He showed Riot’s concept art & called Seraphine selfish forty seconds later (10:47–11:32). Captured 30 November 2026."}, paragraphs: [
        'At <a href="/OSINT/YouTube/images/2020-10-24-youtube-nickyboi-why-seraphine-is-everything-wrong-with-modern-league-of-legends.png">10:07 of 18:15</a>, NickyBoi showed Riot’s concept art. At 10:47–11:32 he called Seraphine selfish. Screenshot 1000293780.png, captured 30 November 2026. Read the <a href="/nickyboi-why-seraphine-is-everything-wrong-with-modern-league-of-legends/">video transcript & analysis</a>.',
        'In his 24 October 2020 video, at approximately 10:47–11:32, NickyBoi characterises Seraphine as a “<span data-nosnippet="">narcissistic, selfish sociopath</span>”. The video also uses concept art originating in Riot’s 12 October <em>Champion Insights</em> article, yet does not represent its accompanying explanation of empathy, Brackern song and the distinction between inability to save trapped souls and not caring about them.',
        'That is a concrete same-document omission: material useful to a visual-design critique appears, while contrary narrative context published with it does not. The timestamped artwork and accompanying omissions strongly support selective presentation. NickyBoi, 24 October 2020 — YouTube ID: bDa0p_xx_KA.',
        "In public posts dated 6 January 2022, NickyBoi described <q>a viscous cycle of hate for well over a year</q> and said he felt he had <q>helped encouraged</q> it. He urged readers to <q>leave her players alone, accept that there are people who like her</q>. He also stated: <q>The sheer amount of hatred festered from that video keeps me up at night sometimes</q>. <a href=\"https://x.com/NickyBoiYT/status/1478992366577012736\" rel=\"nofollow\">Original Twitter thread — 6 January 2022</a>."
      ] },
      { heading: 'Necrit: narrating motivations, then denying them', paragraphs: [
        'In <em>Was Seraphine Forced Into Runeterra?</em> (18 October 2020), Necrit recounts Seraphine’s overwhelming emotional hearing and childhood distress at approximately 10:21–12:17, but subsequently argues that she has effectively no struggle. At approximately 14:26–15:24, he denies a clear motivation despite earlier narrating her wish to bridge Piltover and Zaun and give struggling people a voice.',
        'Those are source-to-conclusion inconsistencies within the same video, not merely a disagreement about the amount of character development. At approximately 15:44–16:34, he explicitly refers to T B Skyen’s analysis and endorses Skooch’s K/DA comparison. These are documented cross-references between commentators, relevant to the reinforcement of shared interpretations.'
      ] },
      { heading: 'T B Skyen: acknowledged intent versus repeated moral accusation', paragraphs: [
        'In the 13 October 2020 video <em>seraphine’s stage is canonically powered by the souls of the innocent</em>, T B Skyen reads the original biography and recognises Seraphine’s intended empathy, optimism and sympathy. At approximately 11:45–12:55 he nevertheless frames her as knowingly indifferent to Brackern exploitation, without accounting for the developer explanation published one day earlier.',
        'His 14 October follow-up repeats the allegation at approximately 00:42–01:05. Later in that video, around 03:54–04:54, he acknowledges Riot intended her as nice and wholesome and rejects a secret-villain theory. The audit distinguishes criticism of Riot’s awkward execution from the stronger assertion that deliberate cruelty was established as her characterisation. Research reference: 13 October video, YouTube ID xDl7-WITHNo.'
      ] },
      { heading: 'Skooch: short biography versus K/DA promotion', paragraphs: [
        'On 16 October 2020, Skooch compares extensive K/DA promotion against Seraphine’s shorter Runeterra biography at approximately 06:41–06:58 and argues the in-universe character looks like an afterthought. Riot’s separate <em>Champion Insights</em> had already been published four days before, explaining her Runeterra motivations, region, Brackern relationship and stage design.',
        'The video compares promotional volume and the length of the published biography. Research reference: YouTube ID mtDognO_CPM; comparison at approximately 06:41.'
      ] },
      { heading: 'ProGuides: Sona-copy allegation and source omission', paragraphs: [
        'ProGuides’ 24 October 2020 video explicitly challenges the Sona-copy bandwagon, compares gameplay differences, accepts that Seraphine’s positive personality was not itself the problem, and discusses Riot’s stage rationale.',
        'The same video uses <em>Champion Insights</em> for visual-design discussion but omits its explicit inability-to-save explanation when criticising the lack of a Brackern rescue arc at approximately 12:41–13:14. This is a source omission without an accompanying accusation that Seraphine was sociopathic.'
      ] },
      { heading: 'Influencer reinforcement, cherry-picking and bandwagon effects', paragraphs: [
        'Selective use of a published source can give a characterisation an apparent evidential basis while excluding passages that complicate it. Repeated presentations by popular commentators can create social proof, especially when a later narrator points approvingly to earlier critics. The documented Necrit–Skyen–Skooch cross-references are a concrete example of this reinforcement network.',
        'The dated cross-references document how emotionally charged claims propagate through selective framing, argument from popularity and information cascades.'
      ] },
      {"heading":"Six years later — Craisze's academic retrospective","paragraphs":["On 11 October 2026, Craisze published <em>Seraphine Six Years Later: An academic retrospective on how everything went wrong</em>, described as originating in a master's degree class. The video had approximately 61,000 views and 1,300 likes at the 29 November capture.","At 12:32–13:25 it uses historical influencer clips; at 14:58–15:02 it explicitly refers back to the influencers before narrating the lore; at 15:52–16:02 it quotes a Redditor. At 15:29–15:35 the influencer claims Seraphine uses the Brackern <q><span data-nosnippet=\"\">to build her own fame and success</span></q>. Compare the original biography: <q>because to her, everyone matters—especially those who are struggling.</q>","The essay narrates the crystal's elegy about hatred left unchecked at 15:14–15:21 whilst describing the revised text as original lore. At 20:17–20:26, Craisze states: <q>I despise the hatred that this fandom has ingrained in them.</q> This is a documented downstream example of recurring lore claims and acknowledged toxicity, separate from the original 2020 release controversy.","<a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Read the complete Craisze retrospective cross-examination</a>.","On 31 December, <a href=\"/seraphine-gemini/#google-ai-cites-our-craisze-investigation\">Google’s AI Overview cited the fact-check</a> and described the discrepancy between Craisze’s account and Riot’s original explanation."]},
      { heading: 'Further reading — AI misinformation and source provenance', paragraphs: ["The <a href=\"/seraphine-gemini/#google-ai-cites-our-deicideares-investigation\">DeicideAres fact-check</a> ranked #1 for <code>deicideares seraphine</code> on 31 December. Google’s AI Overview cited both project pages and explained the connection between DreamSONG and Champion Insights.", 'Google AI Overview captures from 26 November 2026 and Claude’s 29 November acknowledgement document the recurrence of secondary interpretations in AI outputs.', '<a href="/seraphine-ai-misinformation/">Explore the dedicated AI evidence index, four search queries, Claude’s acknowledgement and original-source comparisons.</a>'] },
      {
        "heading": "Further reading — Reddit shadowban and correction visibility",
        "paragraphs": [
          "The moderation log records two Reddit account restrictions in November 2026, separated by a reported restoration. The evidence includes a High Contributor Quality Score, prior community engagement and removal indicators on research-related and unrelated posts, including the request for independent proofreading. The restriction interrupted dissemination of the source-based corrections.",
          "<a href=\"/seraphine-reddit-shadowban/\">Read the dedicated Reddit shadowban case study and all 15 screenshot records.</a>"
        ]
      },
      { heading: 'Read the complete cross-examination', paragraphs: [
        'The <a href="/seraphine-lore-misinformation-investigation/">full Seraphine lore misinformation investigation</a> contains the individual influencer audit sections, date-by-date evidence comparisons, video timecodes, revisions, source-dependency analysis, Wikipedia findings and original conclusion.',
        'See also the <a href="/seraphine-original-lore/">original 2020 source chronology</a> and the <a href="/seraphine-lore-changes/">six biography changes</a> for the underlying record.'
      ] }
    ],
    references: [
      { label: 'Riot — Champion Insights: Seraphine (12 October 2020)', url: insights },
      { label: 'Riot — dated Seraphine publications', url: riotArchive },
      { label: 'Jeevun Sidhu — 29 October 2020 clarification', url: sidhu },
      { label: 'Wikipedia — Seraphine article and revisions', url: wikipedia }, {label:'Wikipedia talk page — Significant problems contaminating SEO over 6+ years',url:wikipediaTalk}
    ],
    related: ["league-of-legends-business-model", "seraphine-marketing-controversy", "seraphine-release-controversy", "skarnerphine", "seraphine-helped-brackern-skarner", 'seraphine-original-lore', 'seraphine-lore-changes', 'sources', "seraphine-champion-insights"]
  },
  {
    slug: 'sources',
    title: 'Seraphine Original Lore Sources: Riot Games, Skarner & Brackern Evidence',
    description: 'Explore original Riot Games Seraphine and Skarner lore, Dreamsong, Brackern evidence, developer statements, historical biography revisions and source provenance.',
    eyebrow: 'PRIMARY SOURCES · 2016–2020',
    lead: '<strong>PRIMARY SOURCES, NOT POPULARITY.</strong> Original Riot publications, dated statements, six historical biography revisions and the source archive underpin the 18-video investigation. On <strong>12 October 2020</strong>, the <strong>official League of Legends website</strong> published <em>Champion Insights: Seraphine</em>, establishing empathy and her connection to the Brackern. Influential videos failed to present its crucial explanations; <strong><a href="https://en.wikipedia.org/wiki/Talk:Seraphine_(League_of_Legends)#h-Significant_problems_contaminating_SEO_over_6+_years.-20261120032500" target="_blank" rel="noopener noreferrer">Wikipedia.org did not cite the article for six years</a></strong>. This source register provides the contemporaneous Riot documents and revision history used to check those claims.',
    sections: [
      {"heading":"Seraphine misogyny — six years of gendered abuse","paragraphs":["Dated community discussions identify misogynistic language before Seraphine’s October 2020 release, including an objection from within SkarnerMains itself. Later player accounts describe sexist harassment; a late November 2026 screenshot records a recurring sexualised insult. <a href=\"/seraphine-misogyny/\">Read the dedicated evidence register</a>."]},
      {"heading":"Horror imagery of a fictional feminine teenage girl — the 2021–2026 custom skin case","paragraphs":["A November 2026 Skarner custom skin, <em>It That Sings</em>, explicitly drew on a 2021 horror illustration of Seraphine, a fictional, feminine late-teen character. The earlier discussion included punitive interpretations of the artwork; the later Reddit post displayed a net score of +517 and 38 comments on 2 December 2026. The creator’s 16 November acknowledgement establishes the direct artistic source dependency. <a href=\"/seraphine-it-that-sings-skarner-custom-skin/\">Read the dated cultural-propagation case study</a>, including concerns for teenage girl fans, distinct from evidence of direct player harassment."]},
      {"heading":"Seraphine’s official champion theme — 29 October 2020","paragraphs":["Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/tags/seraphine/\">official publication chronology</a> records the champion theme and Standing Room Only at the same time: 29 October 2020, 20:00 UTC. <a href=\"https://www.youtube.com/watch?v=O11UcwRctAE\">The Starry-Eyed Songstress</a>, performed by Jasmine Clarke, has music and lyrics credited to Riot Music Team. Its lyrics address isolation, vulnerability, perseverance and acceptance of imperfection.","Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/dev-composing-caitlyn-s-theme/\">2021 Caitlyn composition article</a> specifically identifies Seraphine’s theme as an example of Piltover’s musical identity. Its <a href=\"https://www.riotgames.com/en/news/creating-champion-themes-riot-games-music\">2023 champion-theme development article</a> documents collaboration between music, narrative, design and art teams. Champion themes are official characterisation evidence. <a href=\"/seraphine-champion-theme-song/\">Read the theme and Riot Music source examination</a>."]},
      {"heading":"League Wiki — community acknowledgement of historical lore corrections","paragraphs":["On 30 November 2026, the League of Legends Wiki sent an unsolicited notification that contributor 1Dawn2Dusk3 sent thanks for the edit to <em>Universe:The Starry-Eyed Songstress</em>. The edit summary identifies Dreamsong (2016), Rayla Heide’s narrative Q&A, Champion Insights, developer clarifications, all six biography revisions, original voice-over and Standing Room Only.","Evidence classification: positive independent community acknowledgement (social proof) of historical source remediation.","The 2020 changelog cited zero supporting sources for “ignorant rather than complicit”. Revisions 4091925 and 4098382 brought the total to ten, six years later. <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress?diff=prev&amp;oldid=4091925\">First historical lore correction — 4091925</a> · <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress?diff=prev&amp;oldid=4098382\">Second historical lore correction — 4098382</a> · <a href=\"/OSINT/Wikipedia/league-wiki-2026-historical-lore-corrections.md\">Permanent revision provenance</a>.","<a href=\"https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress?action=history\">League Wiki revision history</a> · <a href=\"/OSINT/Wikipedia/manifest.json\">Screenshot evidence manifest</a>."],"image":{"src":"/OSINT/Wikipedia/2026-11-30-league-wiki-historical-lore-edit-thanks.png","alt":"League of Legends Wiki email with thanks from 1Dawn2Dusk3 for the historical lore changelog edit.","caption":"League of Legends Wiki edit-thanks notification, 30 November 2026, 17:26 (UTC+7); screenshot captured at 17:31 (1000294468.png)."}},
      {"heading":"Related influencer cross-examinations","paragraphs":["Read the relevant individual cross-examinations: <a href=\"/seraphine-necrit/\">Necrit</a>, <a href=\"/seraphine-tbskyen/\">TBSkyen</a>, <a href=\"/seraphine-nickyboi/\">NickyBoi</a>, <a href=\"/seraphine-skooch/\">Skooch</a>, <a href=\"/seraphine-proguides/\">ProGuides</a>."]},
      { heading: 'Official League of Legends developer sources omitted from influencer narratives', table: { headers: ['Published', 'Source', 'What it establishes'], rows: [
        ['12 Oct 2020', 'Champion Insights: Seraphine', 'Narrative intention, empathy, magical hearing, Brackern songs and concept art.'],
        ['13 Oct 2020', 'Seraphine Champion Bio', 'Historical wording preserved in the biography change log; the official URL hosts the revised biography.'],
        ['28–29 Oct 2020', 'Developer clarifications', 'Responses concerning material removed from the story and dialogue.'],
        ['29 Oct 2020', 'Standing Room Only', 'Official colour story showing Seraphine, audience experiences and limits of her ambitions.']
      ] } },
      {"heading":"Complete YouTube video evidence register","paragraphs":["The <a href=\"/seraphine-youtube/\">YouTube evidence index</a> links to all 18 examined videos, all included in the quantified audience sample. Each individual page records the title, publication date, available engagement figures and the corresponding cross-examination. The January 2021 review contributes ~318,790 views (21 November 2026 capture); the December 2022 Necrit examination contributes ~315,875 views (search observation consulted 20 December 2026)."]},
      { heading: 'Historical comparison rules', paragraphs: [
        'Use publication dates, original wording and archived versions wherever possible. A current biography is not a historical snapshot of its October 2020 predecessor. Nor should a later retcon be treated as if it were available to a commentator writing before the revision.',
        'When evaluating disputed interpretations, distinguish an original developer statement, an in-universe biography, recorded voice-over, contemporary criticism and a later retelling. These are different categories of evidence.'
      ] },
      {"heading":"Supplementary video evidence — 18 June 2021 trilogy","paragraphs":["<a href=\"/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/\">The Seraphine hate is wildly disproportionate (Part 1)</a> — approximately 936,000 views and 70,000 likes; <a href=\"/tbskyen-seraphines-lore-makes-her-toothless-part-2/\">Seraphine's lore makes her toothless (Part 2)</a> — approximately 331,000 views and 24,000 likes; <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Seraphine looks out of place in Piltover and Zaun (Part 3)</a> — approximately 825,000 views and 41,000 likes. Captured 29 November 2026.","Part 3 visual evidence: screenshot at 00:27, with official concept art and the on-screen acknowledgement of her altruistic motivation."]},
      {"heading":"Downstream evidence — October 2026 retrospective","paragraphs":["Craisze, <em>Seraphine Six Years Later: An academic retrospective on how everything went wrong</em>, published 11 October 2026; duration 22:38; approximately 61,000 views and 1,300 likes on 29 November 2026. <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">Timestamped examination</a>.","Evidence: metadata screenshot and transcript covering the video through 22:37. Video evidence: <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/#finding-video-evidence-11-october-2026\">Craisze (11 October 2026)</a>. The original historical clip attributions remain unidentified."]},
      {"heading":"Visual source evidence — NickyBoi, 24 October 2020","image":{"src":"/OSINT/YouTube/images/2020-10-24-youtube-nickyboi-why-seraphine-is-everything-wrong-with-modern-league-of-legends.png","alt":"NickyBoi’s video paused at 10:07 of 18:15, showing three Seraphine concept designs and platform explorations.","caption":"NickyBoi, 24 October 2020 · 10:07 / 18:15. He showed Riot’s concept art & called Seraphine selfish forty seconds later (10:47–11:32). Captured 30 November 2026."},"paragraphs":["Screenshot 1000293780.png, recorded 30 November 2026. The frame at 10:07 / 18:15 displays three Seraphine concept designs and platform explorations; chapter label: LiterallyNoOne - Boondogglery. <a href=\"/OSINT/YouTube/images/2020-10-24-youtube-nickyboi-why-seraphine-is-everything-wrong-with-modern-league-of-legends.png\">Archived frame at 10:07</a> · <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Riot developer article</a>.","Evidence classification: timestamped visual source overlap."]},
      {"heading":"Visual source evidence — TBSkyen Part 3, 18 June 2021","image":{"src":"/OSINT/YouTube/images/2021-06-18-youtube-tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3.png","alt":"TBSkyen’s Part 3 Short paused at 00:27 of 00:59, displaying official Seraphine concept artwork and subtitles acknowledging love of her home cities as her driving motivation.","caption":"TBSkyen — 18 June 2021, Part 3 (00:27 / 00:59). Over EIGHT MONTHS after Riot published Champion Insights: Seraphine on 12 October 2020, TBSkyen displays official concept artwork originating from that article whilst omitting its crucial narrative explanations concerning Seraphine’s EMPATHY, the Brackern’s SONG and her inability to rescue them. His own subtitles explicitly acknowledge that LOVE for her home cities is her driving motivation, despite repeating the career-exploitation accusation in Part 1 of the SAME-DAY trilogy. SELECTIVE PRESENTATION OF PRIMARY-SOURCE EVIDENCE. His audience was shown the artwork, but not the accompanying narrative context that directly challenged the exploitation narrative. Approximately 825,000 views on this Short alone; 2.092 million across the trilogy, recorded 29 November 2026. To power whose career, exactly? Screenshot recorded 30 November 2026."},"paragraphs":["The 30 November 2026 capture (original file 1000294167.png) fixes both the official concept artwork and the acknowledgement of altruistic motivation to 00:27 / 00:59. The visible subtitle reads: “And when a love of the cities she calls her home is the driving force that motivates her, that's kinda disappointing.” The pictured design matches the left-hand concept exploration visible in NickyBoi’s 10:07 capture. This documents overlap in visual source material alongside the omitted narrative context.","Evidence classification: timestamped visual source overlap and acknowledged motivation. <a href=\"/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/\">Individual video examination</a> · <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Riot developer article</a>."]},
      {"heading":"Dreamsong — official archive and 2016 developer clarification","paragraphs":["<a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Riot’s official archived story</a> · <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html\">May 2016 developer Q&A</a> · <a href=\"/skarner-dreamsong/\">Expanded narrative comparison</a>. The source record includes the unnamed survivor, emotional interconnectedness, reciprocal song, healing and hatred.","A <a href=\"https://www.reddit.com/r/loreofleague/comments/jb3jfb\">14 October 2020 r/loreofleague discussion</a> explicitly invokes Dreamsong and the Brackern’s shared singing during debate about Seraphine’s characterisation. It predates several examined influencer videos. The archived search excerpt documents the Dreamsong reference in contemporary community discussion."]},
      {"heading":"AI output evidence — Claude, 29 November 2026","paragraphs":["Screenshot 1000293688.png, recorded 29 November 2026. Claude acknowledges treating a secondary description of Seraphine's stage as a checkable fact and relaying an unsourced wiki formulation as if it resolved the issue.","Evidence category: captured AI output and acknowledgement of earlier errors. The capture records the visible response.","See <a href=\"/seraphine-ai-misinformation/\">the AI misinformation evidence index</a>."]},
      {
        "heading": "Player harassment — public testimony and Reddit chronology",
        "paragraphs": [
          "30 November 2026: screenshot 1000294381.png records a report of bullying in the comments of <a href=\"/OSINT/YouTube/images/2026-11-30-youtube-craisze-seraphine-six-years-later-player-harassment-comment.png\">Craisze’s video</a>. <a href=\"/seraphine-player-harassment/\">Full player harassment evidence register</a>."
        ],
        "points": [
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/jl4et7/\">30 October 2020 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/ujo0k0/\">6 May 2022 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/11vff99/\">19 March 2023 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1b9tpnk/\">8 March 2024 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1m5ro9v/\">21 July 2025 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1pvy3d7/\">26 December 2025 — original Reddit discussion</a>",
          "<a href=\"https://www.reddit.com/r/SeraphineMains/comments/1s7zd7s/\">30 March 2026 — original Reddit discussion</a>"
        ],
        "image": {
          "src": "/OSINT/YouTube/images/2026-11-30-youtube-craisze-seraphine-six-years-later-player-harassment-comment.png",
          "alt": "YouTube comment describing bullying for liking Seraphine.",
          "caption": "Player account under Craisze’s October 2026 retrospective. Screenshot recorded 30 November 2026 (1000294381.png)."
        }
      },
      {
        "heading": "YouTube correction dissemination — 30 November 2026",
        "paragraphs": [
          "Six captures document the repeated disappearance of the wiki correction list under <a href=\"/OSINT/YouTube/images/2026-11-30-youtube-craisze-correction-list-introduction-01.png\">Craisze’s retrospective</a>. See the <a href=\"/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/\">complete incident chronology and exhibits</a>."
        ],
        "points": [
          "2026-11-30-youtube-craisze-correction-list-introduction-01.png — 15:37: Newest comments: @typicalphathom criticises the retrospective; the newly posted reply reports comments being deleted and begins the wiki correction list.",
          "2026-11-30-youtube-craisze-correction-list-canonical-history-02.png — 15:37: Continuation: biography revisions, unsupported complicity framing, original elegy, Standing Room Only, Clan Ferros and accuser employment correction.",
          "2026-11-30-youtube-craisze-correction-list-likeness-chronology-03.png — 15:37: Continuation: 2019/2020 dating correction, Sidhu’s earlier acknowledgement, Riot response and regional reception.",
          "2026-11-30-youtube-craisze-correction-list-ending-04.png — 15:37: End of the correction list and the earlier edited comment challenging the retrospective’s historical analysis.",
          "2026-11-30-youtube-craisze-correction-list-ending-newest-05.png — 15:37: Newest comments view showing the final two corrections and the earlier edited comment.",
          "2026-11-30-youtube-craisze-comment-visibility-incident-06.png — 15:38: Newest comments: a new short reply reads “My comments keep getting deleted. Log.” with the Reply added confirmation; the long correction-list reply is absent from this visible view."
        ]
      },
      {
        "heading": "Reddit shadowban — dedicated incident register",
        "paragraphs": [
          "<a href=\"/seraphine-reddit-shadowban/\">Full case study and 15 screenshot records</a> · <a href=\"/OSINT/reddit-shadowban/manifest.json\">Manifest and checksums for the ten later captures</a>."
        ]
      },
      { heading: 'Video claims, primary-source gaps and Wikipedia revisions', paragraphs: [
        'Compare the video timestamps with the League Wiki & Wikipedia revisions. Which source first made the claim? What changed when others repeated it?',
        '<a href="/seraphine-original-lore/">Original lore</a> · <a href="/seraphine-lore-changes/">Six biography revisions</a> · <a href="/seraphine-misinformation/">False narratives and source omissions</a>'
      ] }
    ],
    references: [{label:'6 January 2022 — NickyBoi on hostility following his Seraphine video',url:'https://x.com/NickyBoiYT/status/1478992366577012736'},{label:'12 October 2020 — Champion Insights: Seraphine',url:insights},{label:'13 October 2020 — official publication archive',url:riotArchive},{label:'Seraphine biography — official Riot URL',url:biography},{label:'29 October 2020 — Standing Room Only',url:standing},{label:'29 October 2020 — Jeevun Sidhu statement',url:sidhu},{label:'October 2020 — Riot statement collection',url:riotRedPosts},{label:'Historical Seraphine voice lines',url:voiceHistory},{label:'Wikipedia — Seraphine article and edit history',url:wikipedia}, {label:'Wikipedia talk page — Significant problems contaminating SEO over 6+ years',url:wikipediaTalk}],
    related: ['seraphine-original-lore', 'seraphine-lore-changes', 'seraphine-misinformation', "seraphine-champion-insights", "seraphine-voice-lines", "seraphine-champion-biography", "seraphine-champion-theme-song", "skarner-biography"]
  },
  {
    "slug": "seraphine-champion-insights",
    "title": "Champion Insights: Seraphine — Riot’s Original Developer Explanation (2020)",
    "description": "Riot’s 12 October 2020 Champion Insights: Seraphine establishes her empathy, Brackern song, regional design and cooperative gameplay before the release controversy.",
    "eyebrow": "PRIMARY SOURCE · 12 OCTOBER 2020",
    "lead": "Riot published <em>Champion Insights: Seraphine</em> on its official League of Legends website on 12 October 2020, before the original biography and playable release. The article establishes her empathy, relationship with Brackern song and cooperative gameplay design, contradicting the accusation of knowing exploitation for personal fame.",
    "sections": [
      {"heading":"Clan Ferros — the historical exploitation of the Brackern","paragraphs":["<strong>Generations before Seraphine's birth, Clan Ferros amassed wealth by harvesting Brackern crystals.</strong> The <a href=\"https://universe.leagueoflegends.com/en_US/story/champion/camille/\">original Camille biography</a> and its <a href=\"https://www.surrenderat20.net/2016/11/piltover-story-page.html\">2016 archive</a> describe the early expeditions of Camille's great-great-aunt Elicia Ferros and the family's accumulated fortune. Skarner's <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html\">2016 biography</a> describes the mass killing and theft of Brackern life stones by human crystal thieves.","The historical Wiki chronology dates Camille's birth to 916 AN and Seraphine's to 979 AN, 63 years apart. Clan Ferros was already wealthy at Camille's birth. <a href=\"/seraphine-double-standards/\">Historical responsibility, original sources and the dated chronology</a>."]},
      {
        "heading": "Publication date and development team",
        "paragraphs": [
          "Riot Cashmiir published the article on 12 October 2020 at 20:00 UTC. It records contributions from narrative writers Rayla Heide and Daniel Couts, concept artist Anna Nikonova, gameplay designer Jeevun Sidhu and sound designer Jayvon Rymer.",
          "Read the <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">original Riot publication</a> and the <a href=\"/primary-source-archive/#archive-champion-insights\">historical source archive</a>."
        ]
      },
      {
        "heading": "A Piltovan Pop Star — Runeterra and K/DA",
        "paragraphs": [
          "The article opens by distinguishing the K/DA promotional persona from the Runeterra character. Heide describes her initial pitch as a singer from Piltover and Zaun. Nikonova explains the region’s technology and the platform’s role in making Seraphine’s silhouette distinct and enabling expressive animations.",
          "<a href=\"/seraphine-kda/\">K/DA and Runeterra — the two settings</a>."
        ]
      },
      {
        "heading": "Sing Your Soul’s Song — empathy and the Brackern",
        "paragraphs": [
          "Heide establishes empathy as the design premise. Couts explains that Seraphine hears Brackern souls through their crystals, connects with one crystal’s song and learns to manage her abilities. Riot explicitly distinguishes her inability to rescue trapped souls from indifference to their suffering.",
          "The article describes her use of music to connect with others and uplift them. The accusation of knowingly exploiting Brackern suffering for personal fame is unsupported by Riot Games’ primary-source evidence and contradicts the documented characterisation.",
          "<a href=\"/skarner-dreamsong/\">Dreamsong (2016)</a> · <a href=\"/seraphine-helped-brackern-skarner/\">Brackern advocacy</a>."
        ]
      },
      {
        "heading": "Music in Action — gameplay cooperation",
        "paragraphs": [
          "Sidhu describes designing abilities to encourage teammates to cooperate. Surround Sound benefits nearby allies, while Encore extends when it hits champions, including allies. Riot subsequently confirmed in its 13.21 patch notes that Seraphine was designed for mid lane.",
          "<a href=\"/seraphine-personality/\">Canonical personality and motivations</a>."
        ]
      },
      {
        "heading": "Influencer coverage of Champion Insights",
        "table": {
          "headers": [
            "Influencer",
            "Documented source treatment"
          ],
          "rows": [
            [
              "Skooch — 16 October 2020",
              "Omitted the article from the K/DA versus Runeterra comparison."
            ],
            [
              "NickyBoi — 24 October 2020",
              "Displayed concept artwork at 10:07; the characterisation at 10:47–11:32 omitted the article’s empathy and Brackern explanations."
            ],
            [
              "Necrit — October–November 2020",
              "The lore examinations omit the developer explanation."
            ],
            [
              "TBSkyen — October 2020 and June 2021",
              "13 October 2020: the indifference inference omits Riot’s 12 October developer explanation. 18 June 2021, Part 3, 00:27: the official concept artwork is shown without that same article’s empathy and Brackern SONG explanation. The visible subtitle acknowledges love of her home cities as her driving motivation."
            ],
            [
              "ProGuides — 24 October 2020",
              "Used design material but omitted the explanation concerning the trapped souls."
            ]
          ]
        },
        "paragraphs": [
          "<a href=\"/seraphine-youtube/#influencer-evidence-matrix\">Compare all 18 videos in the eight-pillar evidence matrix</a>."
        ]
      },
      {
        "heading": "Wikipedia, search and AI source provenance",
        "paragraphs": [
          "The investigation documents <a href=\"https://en.wikipedia.org/wiki/Talk:Seraphine_(League_of_Legends)#h-Significant_problems_contaminating_SEO_over_6+_years.-20261120032500\" target=\"_blank\" rel=\"noopener noreferrer\">the historical six-year omission of Champion Insights from Wikipedia’s article on Seraphine</a>. November 2026 search and AI captures record the visibility of secondary interpretations.",
          "<a href=\"/seraphine-misinformation/\">Six-year misinformation chronology</a> · <a href=\"/seraphine-ai-misinformation/\">AI evidence index</a>."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Champion Insights: Seraphine (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Original and revised biography — historical League Wiki record",
        "url": "https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress#Change_log"
      },
      {
        "label": "Original voice-over — historical League Wiki record",
        "url": "https://wiki.leagueoflegends.com/en-us/Seraphine/History"
      },
      {
        "label": "Riot — Standing Room Only (29 October 2020)",
        "url": "https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/"
      },
      {
        "label": "Jeevun Sidhu — 29 October 2020 clarification",
        "url": "https://twitter.com/JeevunSidhu/status/1321936795597066241"
      },
      {
        "label": "Jeevun Sidhu — Reddit dissemination",
        "url": "https://www.reddit.com/r/SeraphineMains/comments/jkk42b"
      },
      {
        "label": "Riot — Patch 13.21 (24 October 2023)",
        "url": "https://www.leagueoflegends.com/en-gb/news/game-updates/patch-13-21-notes/"
      },
      {
        "label": "Riot — Dreamsong (2016)",
        "url": "https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/"
      },
      {
        "label": "Rayla Heide — May 2016 narrative Q&A",
        "url": "https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html"
      }
    ],
    "related": [
      "seraphine-original-lore",
      "seraphine-personality",
      "seraphine-voice-lines",
      "seraphine-kda",
      "seraphine-misinformation",
      "sources", "seraphine-champion-biography", "seraphine-champion-theme-song"]
  },
  {
    "slug": "seraphine-voice-lines",
    "title": "Seraphine’s Original Voice Lines — Skarner, Brackern Elegy and the 2020 QA Failure",
    "description": "Historical Seraphine voice-over, original Brackern elegy, Skarner encounter dialogue and Riot’s October 2020 developer clarifications.",
    "eyebrow": "HISTORICAL VOICE-OVER · OCTOBER 2020",
    "lead": "Seraphine’s original dialogue included an elegy for the Brackern and an encounter line offering Skarner their song. Riot acknowledged a QA failure in the released material and clarified the distinction between player knowledge and Seraphine’s understanding.",
    "sections": [
      {
        "heading": "Original Brackern voice lines",
        "paragraphs": [
          "For current voice-over sets, Wild Rift and Legends of Runeterra, see the <a href=\"/seraphine-audio/\">Seraphine audio and voice-lines reference</a>. The historical <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">League Wiki voice-over record</a> preserves the original dialogue: <q>The brackern fuel our city, our future... All I can do is SING their ELEGY.</q>",
          "The original Skarner encounter line reads: <q>I miss your kind too, Skarner. Would you like to HEAR their SONG?</q> How does that offer square with the “Justice” celebrated under <a href=\"/mrtalkingtree/\">“Seraphine is so pretty”</a>?"
        ]
      },
      {
        "heading": "Dreamsong — the meaning of song and elegy",
        "paragraphs": [
          "Skarner’s 2016 story records his singing for his dead kin and his attempts to communicate their suffering to humans. Rayla Heide’s contemporary Q&A explains the role of the surviving human listener. Champion Insights subsequently establishes Seraphine’s ability to hear Brackern souls and their song.",
          "<a href=\"/skarner-dreamsong/\">Read the nine-theme Dreamsong comparison</a>."
        ]
      },
      {
        "heading": "28–29 October 2020 — Riot’s documented QA failure",
        "paragraphs": [
          "On 28 October, Marc Merrill acknowledged that disputed material should have been removed from the IP. On 29 October, Jeevun Sidhu explained the difference between the player’s knowledge and the character’s understanding, and stated that Seraphine would try to GIVE THE BRACKERN A VOICE if she knew what she was dealing with.",
          "Sidhu also shared the clarification on <a href=\"https://www.reddit.com/r/SeraphineMains/comments/jkk42b\">Reddit</a>. The historical voice-over record documents removal of both lines in patch 10.24. The biography changes on 29 October are a separate record.",
          "<a href=\"/seraphine-lore-changes/\">Compare all six biography revisions</a>."
        ]
      },
      {
        "heading": "Voice delivery and original narrative intent",
        "paragraphs": [
          "Compare the <a href=\"/seraphine-lore-misinformation-investigation/\">delivery of Seraphine’s line to Skarner</a> with Riot’s earlier account of her empathy & the Brackern’s SONG.",
          "The accusation of knowingly exploiting the Brackern for personal fame is unsupported by Riot Games’ primary-source evidence and contradicts the documented motivation."
        ]
      },
      {
        "heading": "Influencer cross-examination",
        "paragraphs": [
          "The original TBSkyen video reframes the Skarner encounter dialogue at 18:08–18:29. Compare the <a href=\"/tbskyen-seraphines-stage-is-canonically-powered-by-the-souls-of-the-innocent/\">13 October 2020 video examination</a>, the <a href=\"/seraphine-tbskyen/\">consolidated TBSkyen audit</a> and the <a href=\"/seraphine-youtube/#influencer-evidence-matrix\">evidence matrix</a>."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Champion Insights: Seraphine (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Original and revised biography — historical League Wiki record",
        "url": "https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress#Change_log"
      },
      {
        "label": "Original voice-over — historical League Wiki record",
        "url": "https://wiki.leagueoflegends.com/en-us/Seraphine/History"
      },
      {
        "label": "Riot — Standing Room Only (29 October 2020)",
        "url": "https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/"
      },
      {
        "label": "Jeevun Sidhu — 29 October 2020 clarification",
        "url": "https://twitter.com/JeevunSidhu/status/1321936795597066241"
      },
      {
        "label": "Jeevun Sidhu — Reddit dissemination",
        "url": "https://www.reddit.com/r/SeraphineMains/comments/jkk42b"
      },
      {
        "label": "Marc Merrill — 28 October 2020 statement",
        "url": "https://x.com/MarcMerrill/status/1321595282878996482"
      },
      {
        "label": "Riot — Dreamsong (2016)",
        "url": "https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/"
      },
      {
        "label": "Rayla Heide — May 2016 narrative Q&A",
        "url": "https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html"
      },
      {
        "label": "October 2020 archived developer statements",
        "url": "https://www.surrenderat20.net/2020/10/red-post-collection-client-cleanup.html"
      }
    ],
    "related": [
      "seraphine-champion-insights",
      "seraphine-lore-changes",
      "seraphine-helped-brackern-skarner",
      "seraphine-skarner",
      "seraphine-personality",
      "skarner-dreamsong"
    ]
  },
  {
    "slug": "seraphine-personality",
    "title": "Seraphine’s Personality and Motivations — Original League of Legends Characterisation",
    "description": "Seraphine’s canonical empathy, emotional hearing, personal struggles and motivations from Riot’s developer article, original biography and Standing Room Only.",
    "eyebrow": "CHARACTERISATION · PRIMARY SOURCES",
    "lead": "Deep empathy is the original design premise of Seraphine’s Runeterra characterisation. Riot’s developer article, biography, dialogue and colour story document her emotional hearing, personal struggles and desire to help others. Accusations of selfishness and knowing Brackern exploitation for personal fame contradict these sources.",
    "sections": [
      {"heading":"Seraphine’s official champion theme — 29 October 2020","paragraphs":["Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/tags/seraphine/\">official publication chronology</a> records the champion theme and Standing Room Only at the same time: 29 October 2020, 20:00 UTC. <a href=\"https://www.youtube.com/watch?v=O11UcwRctAE\">The Starry-Eyed Songstress</a>, performed by Jasmine Clarke, has music and lyrics credited to Riot Music Team. Its lyrics address isolation, vulnerability, perseverance and acceptance of imperfection.","Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/dev-composing-caitlyn-s-theme/\">2021 Caitlyn composition article</a> specifically identifies Seraphine’s theme as an example of Piltover’s musical identity. Its <a href=\"https://www.riotgames.com/en/news/creating-champion-themes-riot-games-music\">2023 champion-theme development article</a> documents collaboration between music, narrative, design and art teams. Champion themes are official characterisation evidence. <a href=\"/seraphine-champion-theme-song/\">Read the theme and Riot Music source examination</a>."]},
      {
        "heading": "Empathy — the original design premise",
        "paragraphs": [
          "Rayla Heide’s 12 October 2020 <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a> explains that the team designed Seraphine to experience other people’s emotions as music. The article describes her desire to connect with and uplift others.",
          "<a href=\"/seraphine-champion-insights/\">Read the developer article examination</a>."
        ]
      },
      {
        "heading": "Original motivation — 13 October 2020",
        "paragraphs": [
          "The original biography closes with <q>because to her, everyone matters—especially those who are struggling.</q> The 29 October revision concludes <q>because to her, everyone deserves to be heard—especially those who are struggling.</q>",
          "<a href=\"/seraphine-lore-changes/\">Read the original and revised biography comparison</a>."
        ]
      },
      {
        "heading": "Personal struggle and emotional hearing",
        "paragraphs": [
          "The original biography establishes childhood distress resulting from overwhelming emotional hearing. Standing Room Only depicts her distress at the divided audience, stage fright and the renewed determination she gains from listening to others.",
          "<a href=\"/seraphine-standing-room-only/\">Read the colour story examination</a>."
        ]
      },
      {
        "heading": "Her relationship with the Brackern",
        "paragraphs": [
          "Champion Insights describes her connection with a crystal’s song and distinguishes inability to rescue the trapped souls from indifference. Her original dialogue gives expression to their suffering through an elegy. Standing Room Only records reciprocal contact with the crystal and her determination to continue listening.",
          "Sidhu’s 29 October clarification states that she would try to GIVE THE BRACKERN A VOICE if she knew their situation.",
          "<a href=\"/seraphine-helped-brackern-skarner/\">Read the Brackern advocacy evidence</a>."
        ]
      },
      {
        "heading": "Canonical evidence versus influencer accusations",
        "table": {
          "headers": [
            "Accusation",
            "Documented source evidence"
          ],
          "rows": [
            [
              "Selfish sociopath — NickyBoi, 24 October 2020",
              "Riot’s 12 October developer explanation establishes deep empathy."
            ],
            [
              "No motivation or personal struggle — Necrit, 14 and 18 October 2020",
              "The original biography establishes emotional distress and an altruistic purpose."
            ],
            [
              "Exploits a Brackern soul to advance her career — TBSkyen and later Craisze",
              "Original developer explanation, biography, elegy and colour story establish her concern for others and the Brackern."
            ]
          ]
        },
        "paragraphs": [
          "<a href=\"/seraphine-nickyboi/\">NickyBoi cross-examination</a> · <a href=\"/seraphine-necrit/\">Necrit cross-examination</a> · <a href=\"/seraphine-tbskyen/\">TBSkyen cross-examination</a>."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Champion Insights: Seraphine (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Original and revised biography — historical League Wiki record",
        "url": "https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress#Change_log"
      },
      {
        "label": "Original voice-over — historical League Wiki record",
        "url": "https://wiki.leagueoflegends.com/en-us/Seraphine/History"
      },
      {
        "label": "Riot — Standing Room Only (29 October 2020)",
        "url": "https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/"
      },
      {
        "label": "Jeevun Sidhu — 29 October 2020 clarification",
        "url": "https://twitter.com/JeevunSidhu/status/1321936795597066241"
      },
      {
        "label": "Jeevun Sidhu — Reddit dissemination",
        "url": "https://www.reddit.com/r/SeraphineMains/comments/jkk42b"
      }
    ],
    "related": [
      "seraphine-champion-insights",
      "seraphine-original-lore",
      "seraphine-voice-lines",
      "seraphine-standing-room-only",
      "seraphine-helped-brackern-skarner",
      "seraphine-misinformation", "seraphine-champion-biography", "seraphine-champion-theme-song"]
  },
  {
    "slug": "seraphine-kda",
    "title": "K/DA Seraphine — ALL OUT Skin, Forms, Songs & Lore",
    "description": "K/DA Seraphine: the 3,250 RP Ultimate skin, Indie, Rising Star and Superstar unlock missions, MORE, Lexie Liu and the original music campaign.",
    "eyebrow": "PRODUCT AND MARKETING · OCTOBER 2020",
    "lead": "K/DA Seraphine is the guest artist who joins Ahri, Akali, Evelynn and Kai'Sa on MORE. Her 3,250 RP ALL OUT Ultimate skin follows her career through Indie, Rising Star and Superstar, with the later two forms unlocked through missions. This music persona is separate from the original Runeterra champion.",
    "sections": [
      {
        "heading": "SONG, childhood and safeguarding",
        "paragraphs": [
          "The <a href=\"/seraphine-childhood-dreams/\">Childhood Dreams cover</a> portrays Seraphine as a child with a guitar. <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:Seraphine#Trivia\">League Wiki attributes her historical Runeterra age of 17 in 996 AN to Riot Reav3</a>. The <a href=\"/seraphine-songs/\">SONG catalogue</a> contrasts her musical identity with the <a href=\"/seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin/\">2021 artwork depicting fictional dismemberment</a> and its acknowledged reference relationship to the <a href=\"/seraphine-it-that-sings-skarner-custom-skin/\">2026 custom skin</a>. See the distinct evidence of <a href=\"/seraphine-player-harassment/\">player harassment and sexual harassment research</a>, <a href=\"/seraphine-misogyny/\">community MISOGYNY</a>, <a href=\"/seraphine-parasocial-hatred/\">parasocial hatred</a> and <a href=\"/seraphine-child-safeguarding/\">MINORS safeguarding</a>."
        ]
      },
      {
        "heading": "K/DA Seraphine versus Runeterra Seraphine",
        "paragraphs": [
          "Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a> distinguishes the musician seen in the social media campaign from the Piltovan singer. The Runeterra narrative establishes emotional hearing, empathy and connection with Brackern song; the K/DA campaign follows a musician’s career from bedroom producer to collaborator with the virtual pop group."
        ]
      },
      {
        "heading": "K/DA ALL OUT — Ultimate skin and mission progression",
        "paragraphs": [
          "Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/game-updates/k-da-all-out-seraphine-ultimate-skin-explainer/\">12 October 2020 skin explainer</a> announced the 3,250 RP Ultimate skin. The purchase starts with the Indie form; completing three missions unlocks Rising Star, followed by two further missions to unlock Superstar. Once unlocked, the forms can be selected at champion selection. The purchase also includes earnable profile cosmetics."
        ]
      },
      {
        "heading": "October 2020 — PC, music and mobile chronology",
        "table": {
          "headers": [
            "Date",
            "Event"
          ],
          "rows": [
            [
              "12 October",
              "Champion Insights and Ultimate skin explainer published."
            ],
            [
              "13 October",
              "Original Runeterra biography published."
            ],
            [
              "22–27 October (PT)",
              "Wild Rift temporary champion test includes Seraphine."
            ],
            [
              "27–28 October",
              "Wild Rift regional open beta in seven Asian markets."
            ],
            [
              "28 October",
              "K/DA MORE music video."
            ],
            [
              "29 October",
              "PC champion release and Wild Rift champion overview."
            ],
            [
              "30 October (UTC)",
              "Wild Rift K/DA ALL OUT event begins."
            ]
          ]
        },
        "paragraphs": [
          "<a href=\"/seraphine-wild-rift/\">Wild Rift and Mobile Legends market context</a> · <a href=\"/seraphine-more/\">MORE SONG analysis and Mandarin bridge</a> · <a href=\"/seraphine-childhood-dreams/\">Childhood Dreams SONG and Indie origins</a> · <a href=\"/seraphine-all-the-things-she-said/\">All the Things She Said — SONG and LGBT representation</a> · <a href=\"/seraphine-pop-stars/\">POP/STARS SONG and K/DA cover</a>."
        ]
      },
      {
        "heading": "Mobile Legends and the Asian mobile MOBA market",
        "paragraphs": [
          "Wild Rift entered a market in which Mobile Legends: Bang Bang already had an established audience. Moonton’s company history records one billion cumulative downloads and peak monthly active users exceeding 100 million in October 2020.",
          "<a href=\"/seraphine-wild-rift/\">Read the regional launch and competition evidence</a> · <a href=\"/league-of-legends-business-model/\">League’s free-to-play business model</a>."
        ]
      },
      {
        "heading": "The marketing controversy and historical lore",
        "paragraphs": [
          "Players criticised the campaign & launch skin. The claim that Seraphine knowingly exploited the Brackern contradicts Riot’s explanation of her empathy. Skooch omitted that explanation on 16 October, four days after Riot published it.",
          "<a href=\"/skooch-how-seraphine-got-worse/\">Read Skooch’s 16 October cross-examination</a> · <a href=\"/seraphine-marketing-controversy/\">Marketing controversy evidence</a>."
        ]
      },
      {
        "heading": "K/DA Seraphine forms — price and what you get",
        "paragraphs": [
          "<strong>One purchase, three forms, 3,250 RP.</strong> K/DA ALL OUT is the most complete Seraphine cosmetic for fans of the 2020 music campaign. Indie is the intimate bedroom-musician look, Rising Star is the emerging performer, and Superstar is the finished concert identity. They are three chapters of one product, not separate purchases.",
          "<a href=\"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Seraphine_1.jpg\">Indie splash art</a> · <a href=\"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Seraphine_2.jpg\">Rising Star splash art</a> · <a href=\"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Seraphine_3.jpg\">Superstar splash art</a> · <a href=\"/seraphine-wallpaper/\">Complete wallpaper gallery</a>."
        ],
        "table": {
          "headers": [
            "Form",
            "Unlock",
            "Best reason to use it"
          ],
          "rows": [
            [
              "Indie",
              "Available after purchase",
              "The original independent musician, before the fame."
            ],
            [
              "Rising Star",
              "Complete the first three missions",
              "The transition from home studio to larger performances."
            ],
            [
              "Superstar",
              "Complete two further missions",
              "The full K/DA concert fantasy."
            ]
          ]
        }
      },
      {
        "heading": "How to unlock Rising Star and Superstar",
        "paragraphs": [
          "Riot's 12 October 2020 announcement established the three-form mission structure. The <a href=\"https://wiki.leagueoflegends.com/en-us/Missions\">League Wiki mission archive</a> preserves the individual objectives and rewards. Each mission follows the previous one; the original point-based objectives award double progress for playing Seraphine.",
          "World Tour follows the form unlocks and awards the remaining icon and border. The original mission records list a maximum of 20 points per match as Seraphine and 10 as another champion for the earlier points-based missions. World Tour uses its own win-based rules. Check the live client mission panel for progress and any later changes."
        ],
        "table": {
          "headers": [
            "Mission",
            "Original objective",
            "Reward"
          ],
          "rows": [
            [
              "Introduction",
              "Play one game as Seraphine",
              "250 Blue Essence"
            ],
            [
              "Write Your Lyrics",
              "45 points from gold earned",
              "Indie icon"
            ],
            [
              "Record Your Song",
              "45 points from takedowns",
              "Rising Star form"
            ],
            [
              "Excite Your Fans",
              "45 points from magic damage to champions",
              "Crazy A-Bao You emote"
            ],
            [
              "Perform Live",
              "45 points from destroying turrets",
              "Superstar form"
            ],
            [
              "World Tour",
              "45 points from wins; 6 per Seraphine win, 3 with other champions",
              "Superstar icon and border"
            ]
          ]
        }
      },
      {
        "heading": "K/DA Seraphine songs and the MORE collaboration",
        "paragraphs": [
          "The <a href=\"https://www.leagueoflegends.com/en-us/event/kda-official-fan-club/\">official K/DA fan club</a> identifies Seraphine as a guest collaborator rather than one of the four founding performers. Riot released MORE on 28 October 2020 and the ALL OUT EP on 6 November. Lexie Liu performs Seraphine's contribution to MORE; Jasmine Clarke is credited in the separate solo recordings and champion theme.",
          "The campaign's artistic progression works because the bedroom recordings establish an individual musician before the ensemble performance. MORE is the culmination of that progression, not a replacement for her original Runeterra theme. <a href=\"https://www.youtube.com/watch?v=3VTkBuxU4yk\">Official MORE music video</a> · <a href=\"/seraphine-songs/\">All Seraphine songs</a>."
        ],
        "table": {
          "headers": [
            "Release",
            "Date or context",
            "Role"
          ],
          "rows": [
            [
              "Childhood Dreams",
              "25 September 2020 distributed single",
              "ARY cover; earlier social-media performance."
            ],
            [
              "POP/STARS",
              "25 September 2020",
              "Cover of K/DA's debut song."
            ],
            [
              "All the Things She Said",
              "25 September 2020",
              "Cover of t.A.T.u."
            ],
            [
              "Made Me This Way",
              "16 October 2020",
              "Original solo single."
            ],
            [
              "MORE",
              "28 October 2020",
              "K/DA collaboration."
            ],
            [
              "The Starry-Eyed Songstress",
              "29 October 2020",
              "Official Runeterra champion theme; separate from K/DA."
            ]
          ]
        }
      },
      {
        "heading": "K/DA Seraphine in Wild Rift, cosplay and fanart",
        "paragraphs": [
          "Wild Rift's K/DA ALL OUT version belongs to the mobile cosmetic catalogue. The PC mission structure and RP price are not automatically the mobile unlock requirements or price. See <a href=\"https://wildrift.leagueoflegends.com/en-us/champions/seraphine/\">Riot's mobile champion profile</a> and <a href=\"/seraphine-wild-rift-skins/\">Wild Rift skins</a>.",
          "For a first cosplay, start with Indie. Superstar suits a full K/DA group performance. <a href=\"/seraphine-cosplay/\">Costume construction guide</a> · <a href=\"/seraphine-fanart/\">Original fan artists</a> · <a href=\"/seraphine-age/\">Age and fictional chronology</a>."
        ]
      },
      {
        "heading": "K/DA Seraphine frequently asked questions",
        "points": [
          "<strong>Is Seraphine a member of K/DA?</strong> Riot identifies her as a guest artist on the ALL OUT collaboration.",
          "<strong>Can you switch between all three forms in a match?</strong> Riot's original explainer places form selection in champion select once unlocked, not a mid-match transformation.",
          "<strong>Who sings as Seraphine in MORE?</strong> Lexie Liu. The virtual character is distinct from the recording artist.",
          "<strong>Is K/DA Seraphine's story the original League of Legends lore?</strong> No. Champion Insights distinguishes the contemporary music persona from the original Piltovan musician.",
          "<strong>Is the Ultimate skin worth 3,250 RP?</strong> Choose it for the full musical career and all three forms. Star Guardian is the better lower-cost purchase if you only want a single fantasy appearance. <a href=\"/seraphine-skins/\">Compare skin prices and themes</a>."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Champion Insights (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Riot — K/DA ALL OUT Ultimate skin explainer (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/game-updates/k-da-all-out-seraphine-ultimate-skin-explainer/"
      },
      {
        "label": "Riot — Wild Rift regional open beta",
        "url": "https://wildrift.leagueoflegends.com/en-us/news/game-updates/welcome-to-regional-open-beta/"
      },
      {
        "label": "Riot — Wild Rift patch 1.0",
        "url": "https://wildrift.leagueoflegends.com/en-us/news/game-updates/wild-rift-patch-notes-1-0/"
      },
      {
        "label": "Riot — Wild Rift K/DA ALL OUT event trailer",
        "url": "https://www.youtube.com/watch?v=7ou1SsXl2D4"
      },
      {
        "label": "Moonton — company history",
        "url": "https://en.moonton.com/about/index.html"
      },
      {
        "label": "Riot — Seraphine publication chronology",
        "url": "https://www.leagueoflegends.com/en-us/news/tags/seraphine/"
      },
      {
        "label": "Riot — K/DA Official Fan Club",
        "url": "https://www.leagueoflegends.com/en-us/event/kda-official-fan-club/"
      },
      {
        "label": "League Wiki — archived K/DA mission progression",
        "url": "https://wiki.leagueoflegends.com/en-us/Missions"
      },
      {
        "label": "Riot — MORE official video",
        "url": "https://www.youtube.com/watch?v=3VTkBuxU4yk"
      },
      {
        "label": "Riot — Wild Rift Seraphine catalogue",
        "url": "https://wildrift.leagueoflegends.com/en-us/champions/seraphine/"
      }
    ],
    "related": [
      "seraphine-champion-insights",
      "seraphine-personality",
      "seraphine-wild-rift",
      "seraphine-marketing-controversy",
      "league-of-legends-business-model",
      "seraphine-release-controversy",
      "seraphine-champion-theme-song"
    ]
  },
  {
    "slug": "seraphine-champion-biography",
    "title": "Seraphine Champion Biography — The Starry-Eyed Songstress (Original 2020 Lore)",
    "description": "Seraphine’s original champion biography, childhood, emotional hearing, Brackern connection, motivations and six October 2020 revisions, with Riot’s historical source chronology.",
    "eyebrow": "ORIGINAL BIOGRAPHY · 13 OCTOBER 2020",
    "lead": "Riot published Seraphine’s original Runeterra biography, The Starry-Eyed Songstress, on 13 October 2020. Her childhood struggle, emotional hearing and desire to help others are established in the original text and the developer explanation published the preceding day.",
    "sections": [
      {
        "heading": "Original publication and historical versions",
        "paragraphs": [
          "<a href=\"/seraphine-skarner-champion-biography/\" target=\"_blank\" rel=\"noopener\">Read Skarner’s and Seraphine’s champion biographies side by side</a>.",
          "Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/tags/seraphine/\">official publication record</a> dates the biography to 13 October 2020, 15:00 UTC. The <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress#Change_log\">historical biography changelog</a> preserves the original and revised wording. The <a href=\"https://universe.leagueoflegends.com/en_US/story/champion/seraphine/\">official Universe biography URL</a> and the historical changelog form the publication and version record.",
          "<a href=\"/seraphine-lore-changes/\">Interactive original-versus-revised comparison</a>."
        ]
      },
      {
        "heading": "Childhood, Piltover and Zaun",
        "paragraphs": [
          "Seraphine was born in Piltover to parents from Zaun. Her magical hearing exposed her to the emotions of those around her, overwhelming her during childhood. Her parents provided a device containing a Hextech crystal to help manage the experience.",
          "The preceding day’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights</a> explains that empathy is the design premise and describes her connection with the crystal’s song."
        ]
      },
      {
        "heading": "Brackern song and her purpose",
        "paragraphs": [
          "The original narrative establishes a kind crystal voice and its role in helping Seraphine understand how to resonate with a crowd. The crystal’s warning concerns the consequences of unchecked hatred. Her performances seek to bridge the divisions between Piltover and Zaun.",
          "The original biography explicitly states her motivation: <q>because to her, everyone matters—especially those who are struggling.</q> The accusation of knowing Brackern exploitation for personal fame lacks support in Riot Games’ primary-source evidence and contradicts this motivation.",
          "<a href=\"/seraphine-helped-brackern-skarner/\">Brackern advocacy and the 2016 Dreamsong narrative</a>."
        ]
      },
      {
        "heading": "All six biography changes — 29 October 2020",
        "table": {
          "headers": [
            "Change",
            "Historical comparison"
          ],
          "rows": [
            [
              "1. Crystal voice",
              "The kind voice is described as difficult to hear and comprehend."
            ],
            [
              "2. Clarity of speech",
              "The voice rarely speaks clearly; Seraphine feels its influence."
            ],
            [
              "3. Warning against hatred",
              "The spoken warning becomes a sung elegy."
            ],
            [
              "4. Stage transformation",
              "Repurposing the crystal becomes giving it a new home."
            ],
            [
              "5. Hope for the crystal",
              "Her hope of hearing its voice is explicitly added."
            ],
            [
              "6. Inclusive motivation",
              "Everyone mattering becomes everyone deserving to be heard."
            ]
          ]
        },
        "paragraphs": [
          "<a href=\"/seraphine-lore-changes/\">Full original and revised wording, with influencer coverage</a>."
        ]
      },
      {
        "heading": "Standing Room Only and the original voice-over",
        "paragraphs": [
          "<a href=\"https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/\">Standing Room Only</a> was published on 29 October 2020 and depicts emotional struggle, reciprocal listening and Seraphine’s resolve to continue listening to the crystal. Her <a href=\"https://wiki.leagueoflegends.com/en-us/Seraphine/History\">original elegy voice-over</a> gives expression to Brackern suffering. <a href=\"https://twitter.com/JeevunSidhu/status/1321936795597066241\">Jeevun Sidhu’s clarification</a> establishes her intended advocacy.",
          "<a href=\"/seraphine-personality/\">Canonical characterisation</a> · <a href=\"/seraphine-voice-lines/\">Original voice-over</a>."
        ]
      },
      {
        "heading": "Seraphine’s official champion theme — 29 October 2020",
        "paragraphs": [
          "Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/tags/seraphine/\">official publication chronology</a> records the champion theme and Standing Room Only at the same time: 29 October 2020, 20:00 UTC. <a href=\"https://www.youtube.com/watch?v=O11UcwRctAE\">The Starry-Eyed Songstress</a>, performed by Jasmine Clarke, has music and lyrics credited to Riot Music Team. Its lyrics address isolation, vulnerability, perseverance and acceptance of imperfection.",
          "Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/dev-composing-caitlyn-s-theme/\">2021 Caitlyn composition article</a> specifically identifies Seraphine’s theme as an example of Piltover’s musical identity. Its <a href=\"https://www.riotgames.com/en/news/creating-champion-themes-riot-games-music\">2023 champion-theme development article</a> documents collaboration between music, narrative, design and art teams. Champion themes are official characterisation evidence. <a href=\"/seraphine-champion-theme-song/\">Read the theme and Riot Music source examination</a>."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — official Seraphine publication record",
        "url": "https://www.leagueoflegends.com/en-us/news/tags/seraphine/"
      },
      {
        "label": "Riot — Seraphine biography",
        "url": "https://universe.leagueoflegends.com/en_US/story/champion/seraphine/"
      },
      {
        "label": "Historical original and revised biography",
        "url": "https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress#Change_log"
      },
      {
        "label": "Riot — Champion Insights (12 October 2020)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Riot — Standing Room Only",
        "url": "https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/"
      },
      {
        "label": "Historical voice-over",
        "url": "https://wiki.leagueoflegends.com/en-us/Seraphine/History"
      },
      {
        "label": "Jeevun Sidhu — 29 October clarification",
        "url": "https://twitter.com/JeevunSidhu/status/1321936795597066241"
      },
      {
        "label": "Riot — Seraphine Champion Theme (29 October 2020)",
        "url": "https://www.youtube.com/watch?v=O11UcwRctAE"
      },
      {
        "label": "Riot — Composing Caitlyn’s Theme (30 October 2021)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/dev-composing-caitlyn-s-theme/"
      },
      {
        "label": "Riot Games Music — The Making of a League of Legends Champion Theme (13 June 2023)",
        "url": "https://www.riotgames.com/en/news/creating-champion-themes-riot-games-music"
      }
    ],
    "related": [
      "seraphine-original-lore",
      "seraphine-lore-changes",
      "seraphine-champion-insights",
      "seraphine-personality",
      "seraphine-voice-lines",
      "seraphine-champion-theme-song",
      "seraphine-standing-room-only", "skarner-biography"]
  },
  {
    "slug": "seraphine-champion-theme-song",
    "title": "Seraphine Champion Theme Song — Riot Music, Lyrics and Original Characterisation",
    "description": "Seraphine’s official 29 October 2020 champion theme, Riot Music’s narrative-led composition process, lyrics, canonical relevance, DreamSONG, Piltover’s musical identity and documented influencer omissions.",
    "eyebrow": "RIOT MUSIC · ORIGINAL CHARACTERISATION · 29 OCTOBER 2020",
    "lead": "Seraphine, The Starry-Eyed Songstress is Riot’s official champion theme, featuring Jasmine Clarke and music and lyrics by Riot Music Team. Riot’s own documentation establishes that champion themes are developed from character narrative, lore, design and regional identity.",
    "sections": [
      {"heading": "SONG, childhood and safeguarding", "paragraphs": ["The <a href=\"/seraphine-childhood-dreams/\">Childhood Dreams cover</a> portrays Seraphine as a child with a guitar. <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:Seraphine#Trivia\">League Wiki attributes her historical Runeterra age of 17 in 996 AN to Riot Reav3</a>. The <a href=\"/seraphine-songs/\">SONG catalogue</a> contrasts her musical identity with the <a href=\"/seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin/\">2021 artwork depicting fictional dismemberment</a> and its acknowledged reference relationship to the <a href=\"/seraphine-it-that-sings-skarner-custom-skin/\">2026 custom skin</a>. See the distinct evidence of <a href=\"/seraphine-player-harassment/\">player harassment and sexual harassment research</a>, <a href=\"/seraphine-misogyny/\">community MISOGYNY</a>, <a href=\"/seraphine-parasocial-hatred/\">parasocial hatred</a> and <a href=\"/seraphine-child-safeguarding/\">MINORS safeguarding</a>."]},
      {
        "heading": "Official champion theme — publication and credits",
        "paragraphs": [
          "<a href=\"https://www.youtube.com/watch?v=O11UcwRctAE\">Listen to Seraphine, The Starry-Eyed Songstress — official champion theme</a>. Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/tags/seraphine/\">publication record</a> dates the theme to 29 October 2020, 20:00 UTC, the same time as Standing Room Only. The video credits Jasmine Clarke as featured singer, Cameron Stone on cello, Paul Cartwright on violin and Riot Music Team for music and lyrics.",
          "Riot’s official <a href=\"https://www.leagueoflegends.com/en-us/news/tags/seraphine/\">publication index</a> lists the champion theme, Champion Spotlight and Standing Room Only at 29 October 2020, 20:00 UTC. The <a href=\"https://www.youtube.com/watch?v=hiNN2WKkR3Q\">Champion Spotlight</a> description also lists the official champion theme.",
          "The <a href=\"https://www.youtube.com/watch?v=O11UcwRctAE\">official champion theme video</a> reciprocally links to Champion Spotlight, Champion Insights, the champion biography and the short story in its description. Riot therefore explicitly connects the theme with its original characterisation publications.",
          "<a href=\"https://wiki.leagueoflegends.com/en-us/Universe:Seraphine#References\">League Wiki, references 5 and 6</a>, attributes two further statements to narrative writer Daniel “Istogaiden” Couts: the performance in Standing Room Only is implied to be Seraphine’s champion theme, and the themes of nearby champions represent what she hears, with her own renditions differing from the official compositions. These are documented here as wiki-attributed developer statements; the underlying originals have not been independently retrieved."
        ]
      },
      {
        "heading": "Riot Music — how champion themes encode characterisation",
        "paragraphs": [
          "Riot’s <a href=\"https://www.riotgames.com/en/news/creating-champion-themes-riot-games-music\">The Making of a League of Legends Champion Theme</a> (13 June 2023) documents how composers work with the League teams to incorporate narrative, gameplay, visual design, lore and relationships into each champion’s music. Senior composer Brendon Williams describes music as adding emotional depth to characters and their world. The process draws on a champion’s Runeterra origins and intended identity.",
          "The official theme is part of Riot’s published characterisation material, alongside the biography, short story, developer article and voice-over."
        ]
      },
      {
        "heading": "Riot explicitly identifies Seraphine’s theme with Piltover",
        "paragraphs": [
          "In <a href=\"https://www.leagueoflegends.com/en-us/news/dev/dev-composing-caitlyn-s-theme/\">Composing Caitlyn’s Theme</a> (30 October 2021), senior composer Alexander Temple discusses Piltover’s established orchestral musical language, citing Camille and Seraphine’s themes. He explains how a champion’s regional identity and individual personality shape the composition. The reference directly places Seraphine’s theme within Riot’s Runeterra musical worldbuilding."
        ]
      },
      {
        "heading": "Lyrics and the original narrative",
        "table": {
          "headers": [
            "Theme in Riot’s lyrics",
            "Corresponding original narrative evidence"
          ],
          "rows": [
            [
              "Isolation and missed opportunities",
              "Original biography — childhood isolation and overwhelming emotional hearing."
            ],
            [
              "Vulnerability and accepting imperfection",
              "Standing Room Only — self-doubt and the limits of what Seraphine can solve."
            ],
            [
              "Letting go of what holds people back",
              "The colour story’s divided audience and the biography’s warning about unchecked hatred."
            ],
            [
              "Perseverance",
              "Standing Room Only — renewed determination and continuing to listen to the crystal."
            ]
          ]
        },
        "paragraphs": [
          "The official song’s message is one of reassurance and acceptance, consistent with Riot’s documented empathetic characterisation.",
          "<a href=\"/seraphine-champion-biography/\">Original biography</a> · <a href=\"/seraphine-personality/\">Personality and motivations</a> · <a href=\"/seraphine-standing-room-only/\">Standing Room Only</a>."
        ]
      },
      {
        "heading": "Is Seraphine’s Champion Theme Canon?",
        "paragraphs": [
          "Yes, in the sense that it is official Runeterra characterisation material published by Riot alongside the original narrative. It is not a fan interpretation or a K/DA song. Official publication and narrative relevance are distinct from proving that every lyric describes a literal event in Runeterra.",
          "The strongest evidence for an in-world performance is the League Wiki’s attribution to Daniel Couts, discussed above. Until the original statement is recovered, the exact identity of the composition performed in Standing Room Only remains a secondary-source attribution. This does not diminish the theme’s status as official characterisation evidence."
        ]
      },
      {
        "heading": "DreamSONG, elegy and the meaning of the music",
        "paragraphs": [
          "The theme’s movement from isolation and vulnerability towards reassurance and perseverance complements the original biography and Standing Room Only. The emotional focus is connection rather than conquest or personal prestige. Read alongside the original Brackern narrative, this is a coherent artistic expression of listening and responding to suffering.",
          "In <a href=\"/skarner-dreamsong/\">DreamSONG</a>, Skarner struggles to communicate grief to humanity. Seraphine’s historical biography depicts her listening to the crystal and learning its elegy. These are complementary narrative motifs, not proof that the champion theme is literally the Brackern elegy or that the characters met.",
          "The musical evidence reinforces the developer explanation of empathy; it does not independently settle the ethics of Hextech. Compare <a href=\"/seraphine-selfish/\">Is Seraphine selfish?</a>, <a href=\"/seraphine-narcissist/\">Is Seraphine a narcissist?</a>, <a href=\"/seraphine-sociopath/\">Is Seraphine a sociopath?</a> and <a href=\"/seraphine-villain/\">Is Seraphine a villain?</a>."
        ]
      },
      {
        "heading": "Champion theme omission matrix — publication dates matter",
        "table": {
          "headers": [
            "Audited commentary",
            "Availability and documented coverage"
          ],
          "rows": [
            [
              "<a href=\"/necrit-they-changed-seraphines-lore-is-it-better/\">Necrit — 4 November 2020</a>",
              "Theme available; archived spoken transcript omits it while narrating the simultaneously released short story."
            ],
            [
              "<a href=\"/skooch-my-final-thoughts-on-seraphine/\">Skooch — 6 November 2020</a>",
              "Theme available; archived spoken transcript discusses covers and MORE but omits the Runeterra theme."
            ],
            [
              "<a href=\"/tbskyen-whats-the-deal-with-seraphine-character-review-league-of-legends/\">TBSkyen — 27 January 2021</a>",
              "Theme available; archived spoken transcript discusses MORE and vocal performance without explicitly discussing the Runeterra theme."
            ],
            [
              "Five other post-publication examinations",
              "No citation documented in the existing audit; not equivalent to a verified transcript omission."
            ],
            [
              "Nine pre-publication videos",
              "Theme not yet published; omission cannot be attributed to these videos."
            ]
          ]
        },
        "paragraphs": [
          "Three reviewers discussed Seraphine’s character or music without mentioning her official theme. Whether they listened to it privately is unknown. See the <a href=\"/seraphine-youtube/#influencer-evidence-matrix\">eight-pillar matrix</a>."
        ]
      },
      {
        "heading": "Original release chronology",
        "table": {
          "headers": [
            "Date and time (UTC)",
            "Official material"
          ],
          "rows": [
            [
              "12 October 2020, 20:00",
              "Champion Insights: Seraphine."
            ],
            [
              "13 October 2020, 15:00",
              "Seraphine Champion Bio."
            ],
            [
              "28 October 2020, 14:00",
              "K/DA MORE music video."
            ],
            [
              "29 October 2020, 20:00",
              "Seraphine Champion Theme, Standing Room Only and Champion Spotlight."
            ]
          ]
        },
        "paragraphs": [
          "<a href=\"/seraphine-kda/\">K/DA and Runeterra — separate settings</a>. The champion theme is original Runeterra characterisation material, distinct from the K/DA campaign."
        ]
      },
      {
        "heading": "Primary-source relevance to the misinformation investigation",
        "paragraphs": [
          "The theme belongs to the official release-period source record from 29 October 2020 onwards. Its publication date is preserved separately from the earlier developer article and biography. Riot’s 2021 and 2023 composer articles document the relationship between music and characterisation.",
          "<a href=\"/seraphine-champion-insights/\">Champion Insights evidence</a> · <a href=\"/seraphine-misinformation/\">Six-year misinformation investigation</a> · <a href=\"/seraphine-youtube/#influencer-evidence-matrix\">Existing eight-pillar influencer evidence matrix</a>.",
          "Nine of the 18 examined videos predate the theme. Four supplied spoken transcripts omit it: Necrit (4 November 2020 and 22 December 2022), Skooch (6 November 2020) and TBSkyen (27 January 2021), with ~1,210,761 combined views. Five later examinations contain no documented citation. The nine post-publication videos have ~4,283,761 combined views. <a href=\"/seraphine-youtube/#influencer-evidence-matrix\">Compare the eighth evidence pillar</a>.",
          "<a href=\"/necrit-they-changed-seraphines-lore-is-it-better/\">Necrit — They Changed Seraphine's Lore - Is it Better?</a>: The saved transcript (249 lines, 00:00–14:44) contains no reference to the official champion theme. At 05:01–13:16 Necrit narrates Standing Room Only, published at the same time as the theme; at 13:17–14:44 he questions the additional characterisation and motivation.",
          "<a href=\"/skooch-my-final-thoughts-on-seraphine/\">Skooch — My Final Thoughts On Seraphine</a>: The saved transcript (323 lines, 00:00–24:15) contains no reference to the official Runeterra champion theme. It discusses K/DA and Runeterra characterisation at approximately 04:31–04:49, recommends NickyBoi at 13:38–14:00 and discusses covers and MORE at 17:54–20:13.",
          "<a href=\"/tbskyen-whats-the-deal-with-seraphine-character-review-league-of-legends/\">TBSkyen — What's the deal with Seraphine? || character review (League of Legends)</a>: The saved transcript (1,009 lines, 00:00–1:15:52) contains no explicit discussion of the official champion theme, its lyrics or Jasmine Clarke's performance. The review examines Brackern song and personality at 03:44–05:07, the proposed protest-singer direction at 25:32–29:10 and K/DA's MORE, including lyrics and vocal performance, at 40:23–44:00. <strong>75 minutes reviewing a musical champion — without an explicit examination of her own official champion SONG in the saved spoken transcript.</strong>"
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Seraphine Champion Theme (29 October 2020)",
        "url": "https://www.youtube.com/watch?v=O11UcwRctAE"
      },
      {
        "label": "Riot — dated Seraphine publication record",
        "url": "https://www.leagueoflegends.com/en-us/news/tags/seraphine/"
      },
      {
        "label": "Riot — Composing Caitlyn’s Theme (30 October 2021)",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/dev-composing-caitlyn-s-theme/"
      },
      {
        "label": "Riot Games Music — The Making of a League of Legends Champion Theme (13 June 2023)",
        "url": "https://www.riotgames.com/en/news/creating-champion-themes-riot-games-music"
      },
      {
        "label": "Riot — Champion Insights: Seraphine",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Riot — Seraphine biography",
        "url": "https://universe.leagueoflegends.com/en_US/story/champion/seraphine/"
      },
      {
        "label": "Historical biography versions",
        "url": "https://wiki.leagueoflegends.com/en-us/Universe:The_Starry-Eyed_Songstress#Change_log"
      },
      {
        "label": "Riot — Standing Room Only",
        "url": "https://universe.leagueoflegends.com/en_US/story/seraphine-color-story/"
      },
      {
        "label": "Riot — Seraphine Champion Spotlight (29 October 2020)",
        "url": "https://www.youtube.com/watch?v=hiNN2WKkR3Q"
      },
      {
        "label": "League Wiki — Seraphine, Couts references 5 and 6 (secondary attribution)",
        "url": "https://wiki.leagueoflegends.com/en-us/Universe:Seraphine#References"
      }
    ],
    "related": [
      "seraphine-champion-biography",
      "seraphine-champion-insights",
      "seraphine-personality",
      "seraphine-standing-room-only",
      "seraphine-kda",
      "seraphine-original-lore",
      "sources",
      "skarner-biography"
    ]
  },
  {
    "slug": "skarner-biography",
    "title": "Skarner Biography — The Crystal Vanguard: Original Brackern Lore (2016–2020)",
    "description": "Skarner’s historical Shuriman biography, ancestral crystals, human theft, Dreamsong and Seraphine’s original narrative connection before the 2024 rework.",
    "eyebrow": "OG SKARNER · HISTORICAL BIOGRAPHY",
    "lead": "Skarner’s historical Crystal Vanguard biography establishes a Shuriman Brackern devoted to protecting his people. Riot’s May 2016 narrative and Dreamsong document the crystal bond, ancestral consciousness, suffering and his search for his stolen kin.",
    "sections": [
      {"heading":"Clan Ferros — the historical exploitation of the Brackern","paragraphs":["<strong>Generations before Seraphine's birth, Clan Ferros amassed wealth by harvesting Brackern crystals.</strong> The <a href=\"https://universe.leagueoflegends.com/en_US/story/champion/camille/\">original Camille biography</a> and its <a href=\"https://www.surrenderat20.net/2016/11/piltover-story-page.html\">2016 archive</a> describe the early expeditions of Camille's great-great-aunt Elicia Ferros and the family's accumulated fortune. Skarner's <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html\">2016 biography</a> describes the mass killing and theft of Brackern life stones by human crystal thieves.","The historical Wiki chronology dates Camille's birth to 916 AN and Seraphine's to 979 AN, 63 years apart. Clan Ferros was already wealthy at Camille's birth. <a href=\"/seraphine-double-standards/\">Historical responsibility, original sources and the dated chronology</a>."]},
      {
        "heading": "The historical Crystal Vanguard biography",
        "paragraphs": [
          "<a href=\"/seraphine-skarner-champion-biography/\" target=\"_blank\" rel=\"noopener\">Read Skarner’s and Seraphine’s champion biographies side by side</a>.",
          "Riot’s 12 May 2016 biography and Dreamsong are preserved in the <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html\">contemporary Surrender at 20 archive</a>. The <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:Skarner\">League Wiki historical record</a> records subsequent revisions, including June 2019."
        ]
      },
      {
        "heading": "Brackern life crystals and ancestral consciousness",
        "paragraphs": [
          "The 2016 biography describes crystalline scorpions whose life stones retain the consciousness of earlier generations. A young Brackern seeks a stone to bond with, inheriting memories and magic. Skarner’s search ends when an ancient consciousness calls to him; during the bonding ritual its presence comforts him."
        ]
      },
      {
        "heading": "Hibernation, theft and Skarner’s purpose",
        "paragraphs": [
          "The Brackern retreat underground to survive magical destruction. Humans later steal their stones, leaving Skarner to discover damaged crystals and companions unable to awaken. His mission is to protect his kin and recover those taken from their home.",
          "<a href=\"https://universe.leagueoflegends.com/en_US/story/champion/camille/\">Camille’s historical biography</a> documents Clan Ferros’s harvesting of Brackern crystals. Riot’s <a href=\"https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/\">Champion Insights: Seraphine</a> identifies Skarner’s family among the souls whose songs continue from Hextech crystals."
        ]
      },
      {
        "heading": "Dreamsong and the human intermediary",
        "paragraphs": [
          "Rayla Heide’s <a href=\"https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/\">Dreamsong</a> depicts Skarner attempting to communicate his suffering through song before his anger overwhelms him. In the <a href=\"https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html\">May 2016 narrative Q&A</a>, Heide identifies the surviving woman as a human capable of passing on his dreamsong and explains the species’ shared emotional communication.",
          "<a href=\"/skarner-dreamsong/\">Read the nine-theme Dreamsong comparison</a>."
        ]
      },
      {
        "heading": "Seraphine’s connection to the original narrative",
        "paragraphs": [
          "Riot’s 12 October 2020 developer article establishes Seraphine’s ability to hear Brackern souls and her empathetic connection with their song. Her original elegy gives expression to their suffering. <a href=\"https://twitter.com/JeevunSidhu/status/1321936795597066241\">Jeevun Sidhu’s 29 October clarification</a> establishes her intended advocacy.",
          "<a href=\"/seraphine-helped-brackern-skarner/\">Brackern advocacy evidence</a> · <a href=\"/seraphine-champion-biography/\">Original Seraphine biography</a> · <a href=\"/seraphine-champion-theme-song/\">Official champion theme</a>."
        ]
      },
      {
        "heading": "Historical continuity and the 2024 rework",
        "paragraphs": [
          "Riot’s 2024 rework replaced the historical Shuriman Crystal Vanguard narrative with Skarner’s Ixtal storyline. Read Riot’s 2020 sources.",
          "<a href=\"/seraphine-skarner-brackern-retcon/\">Read the documented Skarner retcon chronology</a>."
        ]
      }
    ],
    "references": [
      {
        "label": "Riot — Skarner biography and Dreamsong, contemporary archive (12 May 2016)",
        "url": "https://www.surrenderat20.net/2016/05/red-post-collection-amumu-sivir-and.html"
      },
      {
        "label": "League Wiki — historical Skarner biography versions",
        "url": "https://wiki.leagueoflegends.com/en-us/Universe:Skarner"
      },
      {
        "label": "Riot — Dreamsong",
        "url": "https://universe.leagueoflegends.com/en_GB/story/skarner-dreamsong-archive/"
      },
      {
        "label": "Rayla Heide — 2016 narrative Q&A",
        "url": "https://www.surrenderat20.net/2016/05/red-post-collection-taliyah-shurima.html"
      },
      {
        "label": "Riot — Champion Insights: Seraphine",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Riot — historical Camille biography",
        "url": "https://universe.leagueoflegends.com/en_US/story/champion/camille/"
      },
      {
        "label": "Riot — Patch 14.7",
        "url": "https://www.leagueoflegends.com/en-us/news/game-updates/patch-14-7-notes/"
      },
      {
        "label": "Jeevun Sidhu — 29 October 2020 clarification",
        "url": "https://twitter.com/JeevunSidhu/status/1321936795597066241"
      }
    ],
    "related": [
      "skarner-dreamsong",
      "seraphine-skarner",
      "seraphine-brackern",
      "seraphine-helped-brackern-skarner",
      "seraphine-skarner-brackern-retcon",
      "seraphine-champion-biography",
      "seraphine-champion-theme-song"
    ]
  },
  {
    "slug": "seraphine-it-that-sings-skarner-custom-skin",
    "title": "It That Sings — Horror Imagery of Seraphine, a Fictional Feminine Teenage Girl",
    "description": "Seraphine, a fictional feminine late-teen girl: the 2021 horror artwork, its influence on a 2026 custom skin, recorded engagement and safeguarding concerns for young fans, including MINORS.",
    "eyebrow": "COMMUNITY CULTURE · JUNE 2021–NOVEMBER 2026",
    "lead": "<strong>29.2K REDDIT SCORE. 915 COMMENTS. 115,907 X VIEWS. 4,710 INSTAGRAM SHARES.</strong> The recorded engagement links the 2021 horror artwork to its 2026 revival; read the dated evidence below. More than five years after a horror illustration depicting Seraphine, a fictional, feminine late-teen girl, circulated in 2021, a November 2026 custom Skarner skin incorporated Seraphine’s head into a monstrous model. The developer identified the earlier artwork as a principal reference. The documented relationship between these two publications provides a cultural-propagation case study alongside the investigation’s distinct evidence of harassment of real players, including safeguarding concerns for teenage fans, including MINORS. The original Runeterra chronology identifies Seraphine as 17 in 996 AN, according to League Wiki’s attribution to Riot Reav3. The current wiki profile uses a later age of 18; Riot’s public champion profile does not specify a numerical age.",
    "sections": [
      {
        "heading": "June 2021 — horror artwork depicting a fictional feminine teenage girl",
        "image": {"src":"/OSINT/community-culture/2026-12-02-reddit-seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin.png","alt":"Archived June 2021 fictional horror artwork and Reddit engagement figures","caption":"Original Reddit artwork; capture dated 2 December 2026, 09:20. Displayed score: 29.2K; 915 comments."},
        "paragraphs": [
          "The archived r/leagueoflegends post titled <em>Seraphine is so pretty, which inspired me to design a new skin</em> links to the artist’s MrTalkingTree account and explicitly frames the work as giving the Skarner community attention it was not receiving from Riot. The Reddit account displayed on the archived post is <a href=\"/mrtalkingtree/\">JoJoOfTheStorm</a>. Japanese outlet LoL Ninja covered the artwork on 14 June 2021; Brazilian outlet Millenium covered it on 17 June and credited MrTalkingTree. Both are coverage of the same underlying work, not independent incidents.",
          "A 2 December 2026 capture at 09:20 records the archived original post at <strong>29.2k displayed Reddit score and 915 comments</strong>, alongside 5 displayed crossposts and 38 views in the preceding seven days. This documents substantial engagement and continuing visibility more than five years after publication, alongside international media coverage. Historical placement on Reddit’s site-wide front page is not established. Original screenshot: 1000295385.png; see the <a href=\"/OSINT/community-culture/manifest.json\">OSINT provenance manifest</a>.",
          "The original discussion contains punitive reactions, including <q>Justice</q> and <q>Retribution</q>, alongside jokes invoking Seraphine’s hearing and imagined culpability for killing Brackern. Other responses express disgust or amusement. "
        ],
        "table": {
          "headers": [
            "Evidence",
            "Classification"
          ],
          "rows": [
            [
              "Original archived post: 29.2k score; 915 comments; 5 crossposts; 38 views in the past seven days (2 December 2026)",
              "Recorded engagement and continuing visibility"
            ],
            [
              "Artist’s accompanying statement about the Skarner community",
              "Explicit community context"
            ],
            [
              "Justice; Retribution",
              "Punitive interpretation by individual commenters"
            ],
            [
              "References to hearing the song and killing Brackern",
              "Narrative-specific framing"
            ],
            [
              "Japanese and Brazilian coverage",
              "Cross-language dissemination of the same artwork"
            ]
          ]
        }
      },
      {
        "heading": "12–16 November 2026 — acknowledged artistic source dependency",
        "paragraphs": [
          "On 12 November 2026, u/Sauronkaiser presented a Halloween custom skin in r/SkarnerMains under the title <q>I made this custom skin for Skarner for Halloween (with a few days of delay)</q>. The 2 December screenshot displays a net score of +517 and 38 comments; the earlier retrieval recorded +512. The thread describes the modification as free and identifies its distribution listing as Divine Skins, Sauronkaiser, It That Sings.",
          "On 16 November, a commenter linked the exact 2021 Reddit artwork and requested a design closer to it. The creator responded: <q>That art was one of the main references for making this.</q> The reply explains that the project had been shelved for a year, that its earlier version resembled the reference more closely, and that the resumed design added spider elements.",
          "This is explicit provenance rather than a resemblance inferred by the investigation. The earlier visual concept became a reference for an unofficial playable modification more than five years later."
        ]
      },
      {
        "heading": "November 2026 — community engagement and mixed reception",
        "paragraphs": [
          "The retrieved thread shows favourable reactions to the modification’s workmanship and horror aesthetic, alongside negative and ambivalent reactions. Selected scores below are a retrieval snapshot, not counts of unique users or proof that every voter endorses hostility toward players."
        ],
        "table": {
          "headers": [
            "Observed response (paraphrased except where marked)",
            "Net score"
          ],
          "rows": [
            [
              "Original skin post",
              "+517 (38 comments; 2 December 2026)"
            ],
            [
              "Praise for the skin and question about a spider variant",
              "+38"
            ],
            [
              "Praise for the frightening design",
              "+21"
            ],
            [
              "Described as the best custom skin the commenter had seen",
              "+12"
            ],
            [
              "Approval of its disturbing aesthetic",
              "+2"
            ],
            [
              "Request to make the design closer to the 2021 artwork",
              "+1"
            ],
            [
              "Creator’s confirmation of the artwork as a main reference",
              "+1"
            ]
          ]
        }
      },
      {
        "heading": "Cross-platform dissemination and evidence limits",
        "image": {"src":"/OSINT/community-culture/2026-12-02-instagram-it-that-sings-engagement.jpeg","alt":"Instagram showcase of the fictional It That Sings custom skin and engagement figures","caption":"Legacy Forge Skins Instagram showcase, captured 2 December 2026; 3,262 likes, 62 comments, 95 reposts, 4,710 shares and 340 saves."},
        "paragraphs": [
          "The original Reddit post names the <a href=\"https://divineskins.gg/Sauronkaiser/it-that-sings\">Divine Skins distribution listing under Sauronkaiser</a>.",
          "On 23 November 2026, <a href=\"https://x.com/legacyforgeskin/status/2124956148340007073\">Legacy Forge Skins (@legacyforgeskin)</a> promoted the skin, describing Seraphine’s head on a scorpion. The <a href=\"https://www.teapawt.net/legacyforgeskin/status/2124956148340007073\">2 December engagement snapshot</a> records <strong>115,907 views, 1,453 likes, 113 reposts, 21 quotes and 15 replies</strong>.",
          "The Legacy Forge Skins Instagram showcase, captured on 2 December 2026, credits Sauronkaiser as the skin creator and displays <strong>3,262 likes, 62 comments, 95 reposts, 4,710 shares and 340 saves</strong>. <a href=\"/OSINT/community-culture/2026-12-02-instagram-it-that-sings-engagement.jpeg\">Instagram engagement screenshot</a>.",
          "<a href=\"https://divineskins.gg/Sauronkaiser/it-that-sings\">Custom skin listing</a> · <a href=\"https://x.com/legacyforgeskin/status/2124956148340007073\">X promotion</a> · <a href=\"https://www.instagram.com/legacyforgeskins/\">Instagram profile</a>.",
          "This case documents the persistence and reuse of controversy-associated imagery, including explicit punitive interpretations in the 2021 discussion. It does not establish that the 2026 creator intended to harass anyone, that all approving commenters endorse the 2020 lore accusation, or that a particular player was targeted through the modification. First-hand reports of abuse of real, sentient players are maintained in the separate <a href=\"/seraphine-player-harassment/\">player harassment register</a>."
        ]
      },
      {
        "heading": "Original lore contrast — hatred left unchecked",
        "paragraphs": [
          "The 2021 comments that portray Seraphine as individually responsible for Brackern deaths conflict with the historical evidence: Camille’s biography places the harvesting of crystals generations earlier; Riot’s 12 October 2020 Champion Insights establishes empathy and distinguishes inability to rescue the souls from indifference; Seraphine’s original elegy and revised biography connect her song with remembrance of suffering.",
          "The revised biography describes the crystal’s elegy as a warning about what HATRED LEFT UNCHECKED could accomplish. This is the thematic contrast with the punitive interpretations recorded here. Read the <a href=\"/seraphine-helped-brackern-skarner/\">Brackern advocacy evidence</a>, <a href=\"/seraphine-lore-changes/\">six biography revisions</a> and <a href=\"/seraphine-misinformation/\">six-year misinformation propagation analysis</a>.",
          "Evidence register: <a href=\"/OSINT/community-culture/manifest.json\">source provenance manifest</a>. The original-post screenshot and the 2 December custom-skin screenshot are registered with their engagement figures and hashes."
        ]
      }
    ],
    "references": [
      {"label":"League Wiki — Seraphine character profile and historical age 17 in 996 AN","url":"https://wiki.leagueoflegends.com/en-us/Universe:Seraphine"},
      {"label":"Riot — official champion profile (no numerical age stated)","url":"https://www.leagueoflegends.com/en-us/champions/seraphine/"},
      {
        "label": "Reddit — original 2021 artwork and discussion",
        "url": "https://www.reddit.com/r/leagueoflegends/comments/nwb3gd/seraphine_is_so_pretty_which_inspired_me_to/"
      },
      {
        "label": "LoL Ninja — Japanese coverage, 14 June 2021",
        "url": "https://lolninja.net/2021/06/14/28257/"
      },
      {
        "label": "Millenium Brasil — coverage, 17 June 2021",
        "url": "https://br.millenium.gg/noticias/6672.html"
      },
      {
        "label": "Reddit — 12 November 2026 custom skin and 16 November acknowledgement",
        "url": "https://www.reddit.com/r/SkarnerMains/comments/1xuj3wr/i_made_this_custom_skin_for_skarner_for_halloween/"
      },
      {"label":"Divine Skins — It That Sings distribution listing (Sauronkaiser)","url":"https://divineskins.gg/Sauronkaiser/it-that-sings"},
      {"label":"Legacy Forge Skins — X promotion, 23 November 2026","url":"https://x.com/legacyforgeskin/status/2124956148340007073"},
      {"label":"Legacy Forge Skins — indexed X engagement snapshot","url":"https://www.teapawt.net/legacyforgeskin/status/2124956148340007073"},
      {"label":"Legacy Forge Skins — Instagram profile","url":"https://www.instagram.com/legacyforgeskins/"},
      {
        "label": "Riot — Champion Insights, 12 October 2020",
        "url": "https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/"
      },
      {
        "label": "Riot — Camille biography",
        "url": "https://universe.leagueoflegends.com/en_US/story/champion/camille/"
      }
    ],
    "related": [
      "seraphine-player-harassment",
      "seraphine-misinformation",
      "seraphine-skarner",
      "seraphine-helped-brackern-skarner",
      "seraphine-lore-changes",
      "sources"
    ]
  },
  {
    "slug": "seraphine-likeness-allegation",
    "title": "Was Seraphine Based on a Real Person? The 2020 Likeness Allegation, Riot's Denial and Wikipedia Corrections",
    "description": "Compare the November 2020 Seraphine likeness allegation with Jeevun Sidhu’s earlier statement, Riot’s response and the historical Wikipedia correction register.",
    "eyebrow": "HISTORICAL SOURCE COMPARISON · OCTOBER–NOVEMBER 2020",
    "lead": "The allegation that Riot appropriated a real person's likeness arose during Seraphine's 2020 release controversy. The dated sources distinguish the claimant's interpretation, the developer's documented inspiration and Riot's denial.",
    "sections": [
      {
        "heading": "29 October 2020 — BEFORE the public allegation",
        "paragraphs": [
          "In his <a href=\"https://twitter.com/JeevunSidhu/status/1321917128107155457\">29 October 2020 statement</a>, Jeevun Sidhu credited his partner as inspiration for the champion's gameplay. His explanation concerns making others shine; it does not establish the origin of every visual design element. The statement predates the Medium article by 14 days and PC Gamer's report by 15 days."
        ]
      },
      {
        "heading": "12–13 November 2020 — the allegation and Riot's response",
        "paragraphs": [
          "The <a href=\"https://step-nie.medium.com/the-problem-with-seraphine-58dc16c07e79\">original Medium article, The Problem With Seraphine</a>, was published on 12 November. It alleges similarities in appearance, photographs, artistic interests and personal circumstances, and describes a brief relationship with a Riot employee in 2019.",
          "<a href=\"https://www.pcgamer.com/woman-says-league-of-legends-character-seraphine-is-based-on-her-riot-denies-it/\">PC Gamer's 13 November report</a> records Riot's denial: <q>Seraphine was independently created by Riot Games and was not based on any individual.</q> The report also discusses Sidhu's earlier statement. The claimant acknowledged that alternative inspiration; it would be inaccurate to describe it as concealed."
        ]
      },
      {
        "heading": "Resemblance is not provenance",
        "paragraphs": [
          "The claim concerns whether details of a real person's life entered a fictional character's development. Similar photographs, names or features can motivate that question but cannot independently answer it. The published accounts do not establish a conclusive chain from the alleged source material to Riot's design process."
        ]
      },
      {
        "heading": "Contemporary public reception — 13 November 2020",
        "paragraphs": [
          "A response dated 13 November 2020 under the <a href=\"https://step-nie.medium.com/the-problem-with-seraphine-58dc16c07e79\">original Medium article</a> disputed the inference that shared character traits establish individual appropriation. The 3 December 2026 screenshot displays approximately 2,000 claps for that response under Medium's 'Most relevant' ordering. The 6 December 2026 captures show that the same edited response displayed 2K claps and 18 replies. A second response supporting the claimant displayed 716 claps and three replies; a third, citing the lead designer’s partner as inspiration, displayed 702 claps and six replies. All three responses are dated 13 November 2020. The disagreement was therefore contemporary with the original allegation, rather than a retrospective objection. Sidhu’s earlier statement specifically concerns gameplay inspiration. <a href=\"/OSINT/2026-12-06-medium-likeness-reception.md\">OSINT capture register — 6 December 2026</a>."
        ]
      },
      {
        "heading": "Wikipedia — historical correction register",
        "paragraphs": [
          "The <a href=\"/seraphine-lore-misinformation-investigation/\">main investigation</a> records proposed corrections distinguishing the claimant from the employee she dated in 2019, dating the disputed illustration to 2020 and restoring the chronology of Sidhu's earlier statement. See the <a href=\"https://en.wikipedia.org/wiki/Talk:Seraphine_(League_of_Legends)#h-Significant_problems_contaminating_SEO_over_6+_years.-20261120032500\">Wikipedia talk-page discussion</a>."
        ]
      },
      {
        "heading": "Meta-satire — NightmareSONG (2026)",
        "paragraphs": [
          "The investigator’s wife bears an uncanny resemblance to Seraphine. The couple had independently taken remarkably similar photographs to those published on <a href=\"https://twitter.com/seradotwav\">@seradotwav</a>, before the investigator discovered the account in October 2026, around the resurgence of the controversy and subsequent discussions with an esports player via DM."
        ],
        "points": [
          "The investigator compares both personalities to the ENFP type.",
          "Both share the underlying belief expressed in <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:Hearts%27_Chorus\">Heartsong Seraphine's lore</a>: responding to cruelty with kindness and choosing hope.",
          "Despite workplace bullying and other difficulties, the investigator’s wife continues to believe that every person is kind deep down. Her husband, who has documented attention farming around the fictional Seraphine IP, does not share that belief to the same extent. As <a href=\"https://wiki.leagueoflegends.com/en-us/Universe:Hearts%27_Chorus\">Heartsong Seraphine's lore</a> puts it: <q>When the world was cruel, Seraphine was kind. When her heart grew heavy, she chose to hope.</q>",
          "The investigator’s wife shares her birthday with a significant date in October associated with Seraphine. (Specific date REDACTED for privacy.)",
          "The investigator has more than 20 photographs on social media, taken across multiple years, that coincidentally resemble photographs from @seradotwav. The couple took them independently, before the investigator knew of the account."
        ]
      },
      {
        "heading": "Coincidence and independent creation",
        "paragraphs": [
          "The couple’s exploration of League's wider lore also included the Ashe comic, followed approximately one month later by the Lux comic, as documented in correspondence with a friend on the 31st.",
          "The investigator first listened to <a href=\"https://www.youtube.com/watch?v=3VTkBuxU4yk\">K/DA — MORE</a> around his birthday in late 2026. Its themes also resonate with his ENTJ personality (<a href=\"https://www.personality-database.com/profile/208192/kda-more-ft-madison-beer-gidle-lexie-jaira-burns-seraphine-2020s-songs-mbti-personality-type\">Personality Database community typing of MORE</a>). His wife shares the exact sentiments expressed in Seraphine's verse in MORE. Her own words of gratitude, humble success and personal growth describe their relationship and how her life changed. She expresses those sentiments to her husband. The sentiment expressed in <a href=\"https://www.youtube.com/watch?v=wkFGt-66oeY\"><em>Made Me This Way</em> (Seraphine, 2020)</a> reflects the couple’s relationship. She has said those same words to her husband. He recognises three themes in the song — profound emotional attachment, being shaped by someone you love and finding it difficult to stop thinking about them. <a href=\"/seraphine-made-me-this-way/\">Made Me This Way — song analysis</a>. See also <a href=\"/seraphine-heartsong/\">Heartsong Seraphine</a>.",
          "Similar appearance. Similar personality. Similar values. More than 20 similar photographs. Even a significant coincidental date.",
          "So, by the same logic, should the investigator sue Riot Games? ;)",
          "<strong>Seraphine — K/DA MORE: the investigator’s ENTJ theme song.</strong> The investigator transcribed these passages from four lyric-video screenshots.",
          "<q>Way out <span lang=\"zh-Hans\">感觉犹如海浪</span>, on the wave now <span lang=\"zh-Hans\">不断往前遨游</span>, never weighed down</q><br>English meaning: Way out, feeling like ocean waves, on the wave now, keep swimming forward without stopping, never weighed down.",
          "<q>This is how I do it everyday Wow, wow</q>",
          "<q lang=\"zh-Hans\">这一路上的奇迹 都记住了你的 每一个瞬间, 无比的耀眼</q><br>English meaning: The miracles along this journey remember every moment of yours, incomparably radiant.",
          "<q>I know I know, you want some more <span lang=\"zh-Hans\">准备好就一起走</span></q><br>English meaning: I know, I know, you want some more. When you're ready, let's go together.",
          "See the investigator’s <a href=\"/cto-legal-statement/#more-integrity-heading\">integrity statement</a> and the <a href=\"https://www.youtube.com/watch?v=3VTkBuxU4yk\">original K/DA music video</a>.",
          "Or does this demonstrate precisely why resemblance and coincidence do not constitute evidence of appropriation?",
          "<strong>God is the best of all planners.</strong>"
        ]
      }
    ],
    "references": [
      {
        "label": "Original Medium account — 12 November 2020",
        "url": "https://step-nie.medium.com/the-problem-with-seraphine-58dc16c07e79"
      },
      {
        "label": "PC Gamer — 13 November 2020",
        "url": "https://www.pcgamer.com/woman-says-league-of-legends-character-seraphine-is-based-on-her-riot-denies-it/"
      },
      {
        "label": "Jeevun Sidhu — 29 October 2020",
        "url": "https://twitter.com/JeevunSidhu/status/1321917128107155457"
      },
      {
        "label": "Wikipedia correction discussion",
        "url": "https://en.wikipedia.org/wiki/Talk:Seraphine_(League_of_Legends)#h-Significant_problems_contaminating_SEO_over_6+_years.-20261120032500"
      }
    ],
    "related": [
      "seraphine-controversy",
      "seraphine-original-lore",
      "seraphine-marketing-controversy",
      "sources"
    ]
  }
];
