export const wildRiftVideos = [
  {
    "id": "Dztyq2ZRAmQ",
    "name": "Official Wild Rift Seraphine Champion Overview",
    "uploadDate": "2020-10-29",
    "creator": "Riot Games",
    "description": "Official mobile launch-period gameplay demonstration.",
    "chapters": [],
    "watchUrl": "https://www.youtube.com/watch?v=Dztyq2ZRAmQ",
    "embedUrl": "https://www.youtube-nocookie.com/embed/Dztyq2ZRAmQ",
    "thumbnailUrl": "https://i.ytimg.com/vi/Dztyq2ZRAmQ/hqdefault.jpg"
  },
  {
    "id": "VPW8fQYU8F0",
    "name": "Seraphine skill guide",
    "uploadDate": "2020-11-17",
    "creator": "Elgin Animations",
    "description": "Mobile ability tutorial from the original release window.",
    "chapters": [],
    "watchUrl": "https://www.youtube.com/watch?v=VPW8fQYU8F0",
    "embedUrl": "https://www.youtube-nocookie.com/embed/VPW8fQYU8F0",
    "thumbnailUrl": "https://i.ytimg.com/vi/VPW8fQYU8F0/hqdefault.jpg"
  },
  {
    "id": "G5uqkA7-1z8",
    "name": "Mid and support guide",
    "uploadDate": "2021-04-20",
    "creator": "Po Jelly",
    "description": "Later tutorial, after the initial three-month period.",
    "chapters": [
      [
        64,
        "Abilities"
      ],
      [
        364,
        "Combos"
      ],
      [
        656,
        "Mid build"
      ],
      [
        886,
        "Support build"
      ],
      [
        993,
        "Runes"
      ],
      [
        1093,
        "Spells"
      ],
      [
        1151,
        "Tips"
      ]
    ],
    "watchUrl": "https://www.youtube.com/watch?v=G5uqkA7-1z8",
    "embedUrl": "https://www.youtube-nocookie.com/embed/G5uqkA7-1z8",
    "thumbnailUrl": "https://i.ytimg.com/vi/G5uqkA7-1z8/hqdefault.jpg"
  },
  {
    "id": "PntuncWVMwU",
    "name": "Wild Rift Seraphine guide",
    "uploadDate": "2021-09-08",
    "creator": "KDU",
    "description": "Later mobile tutorial, including the corrected Rylai’s interaction.",
    "chapters": [
      [
        5,
        "Passive"
      ],
      [
        70,
        "High Note"
      ],
      [
        107,
        "Surround Sound"
      ],
      [
        140,
        "Beat Drop"
      ],
      [
        177,
        "Encore"
      ],
      [
        229,
        "Combos"
      ],
      [
        271,
        "Items"
      ],
      [
        297,
        "Runes"
      ],
      [
        442,
        "Rylai’s"
      ]
    ],
    "watchUrl": "https://www.youtube.com/watch?v=PntuncWVMwU",
    "embedUrl": "https://www.youtube-nocookie.com/embed/PntuncWVMwU",
    "thumbnailUrl": "https://i.ytimg.com/vi/PntuncWVMwU/hqdefault.jpg"
  },
  {
    "id": "VCmWx5AlfFA",
    "name": "Seraphine support gameplay",
    "uploadDate": "2026-06-02",
    "creator": "NaFi",
    "description": "Modern-era support gameplay; not verified as patch 7.3h.",
    "chapters": [],
    "watchUrl": "https://www.youtube.com/watch?v=VCmWx5AlfFA",
    "embedUrl": "https://www.youtube-nocookie.com/embed/VCmWx5AlfFA",
    "thumbnailUrl": "https://i.ytimg.com/vi/VCmWx5AlfFA/hqdefault.jpg"
  },
  {
    "id": "tJqC5eMw8EM",
    "name": "Seraphine mid gameplay",
    "uploadDate": "2026-10-08",
    "creator": "Royal – Wild Rift",
    "description": "October 2026 mid replay; predates 7.3h.",
    "chapters": [],
    "watchUrl": "https://www.youtube.com/watch?v=tJqC5eMw8EM",
    "embedUrl": "https://www.youtube-nocookie.com/embed/tJqC5eMw8EM",
    "thumbnailUrl": "https://i.ytimg.com/vi/tJqC5eMw8EM/hqdefault.jpg"
  }
];
export const skinShowcases = [
  {
    "id": "AsJyNvKwigA",
    "name": "Mythmaker Seraphine",
    "description": "In-game skin showcase.",
    "watchUrl": "https://www.youtube.com/watch?v=AsJyNvKwigA",
    "thumbnailUrl": "https://i.ytimg.com/vi/AsJyNvKwigA/hqdefault.jpg"
  },
  {
    "id": "jQREhmSLUr4",
    "name": "Crystal Rose Seraphine",
    "description": "In-game skin showcase.",
    "watchUrl": "https://www.youtube.com/watch?v=jQREhmSLUr4",
    "thumbnailUrl": "https://i.ytimg.com/vi/jQREhmSLUr4/hqdefault.jpg"
  },
  {
    "id": "ntB3St9Rwz8",
    "name": "Petals of Spring Seraphine",
    "description": "In-game skin showcase.",
    "watchUrl": "https://www.youtube.com/watch?v=ntB3St9Rwz8",
    "thumbnailUrl": "https://i.ytimg.com/vi/ntB3St9Rwz8/hqdefault.jpg"
  }
];
export const wildRiftRoutes = {
  "guide": 0,
  "build": 2,
  "items": 2,
  "runes": 2,
  "kit": 1,
  "mid": 5,
  "support": 4,
  "apc": 2,
  "combos": 3,
  "tips": 3,
  "counters": 3,
  "aram": 0,
  "skins": 0,
  "vs-pc": 0,
  "patch-history": 0,
  "statistics": 1,
  "videos": 0
};
export function getWildRiftMedia(pathname) {
  const slug = pathname.replace(/^\/+|\/+$/g,'');
  if (!slug.startsWith('seraphine-wild-rift-')) return undefined;
  const key = slug.slice('seraphine-wild-rift-'.length);
  if (!Object.hasOwn(wildRiftRoutes,key)) return undefined;
  const video=wildRiftVideos[wildRiftRoutes[key]];
  const showcases = key==='skins' ? skinShowcases : [];
  return { platform:'mobile', image:showcases[0]?.thumbnailUrl ?? video.thumbnailUrl, gallery:key==='videos', videos:key==='videos'?wildRiftVideos:[], preview:video, showcases };
}
export function videoTime(seconds) { return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'); }
