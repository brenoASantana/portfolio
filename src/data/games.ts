export interface GameLink {
  labelKey: string;
  href: string;
}

export interface Game {
  id: string;
  titleKey: string;
  categoryKey: string;
  genreKey: string;
  platformKey: string;
  statusKey: string;
  summaryKey: string;
  architectureKey: string;
  highlightsKeys: readonly string[];
  contributionKey: string;
  technologies: readonly string[];
  cover?: {
    src: string;
    altKey: string;
  };
  links: readonly GameLink[];
  featured?: boolean;
}

export const games: readonly Game[] = [
  {
    id: "bastidores",
    titleKey: "games.items.bastidores.title",
    categoryKey: "games.categories.authorialOpenSource",
    genreKey: "games.items.bastidores.genre",
    platformKey: "games.items.bastidores.platform",
    statusKey: "games.items.bastidores.status",
    summaryKey: "games.items.bastidores.summary",
    architectureKey: "games.items.bastidores.architecture",
    highlightsKeys: [
      "games.items.bastidores.highlights.procedural",
      "games.items.bastidores.highlights.rendering",
      "games.items.bastidores.highlights.madnessEngine",
      "games.items.bastidores.highlights.pointerLock",
      "games.items.bastidores.highlights.soundtrack",
    ],
    contributionKey: "games.items.bastidores.contribution",
    technologies: [
      "Next.js",
      "React Three Fiber",
      "Three.js",
      "WebGL",
      "Zustand",
      "Howler.js",
      "TypeScript",
    ],
    cover: {
      src: "/images/games/bastidores.webp",
      altKey: "games.items.bastidores.coverAlt",
    },
    links: [
      {
        labelKey: "games.actions.play",
        href: "https://bastidores-eight.vercel.app",
      },
      {
        labelKey: "games.actions.source",
        href: "https://lnkd.in/dtjPSkTV",
      },
      {
        labelKey: "games.actions.soundtrack",
        href: "https://lnkd.in/dfbHiNeK",
      },
    ],
    featured: true,
  },
  {
    id: "quem-e",
    titleKey: "games.items.quemEh.title",
    categoryKey: "games.categories.authorial",
    genreKey: "games.items.quemEh.genre",
    platformKey: "games.items.quemEh.platform",
    statusKey: "games.items.quemEh.status",
    summaryKey: "games.items.quemEh.summary",
    architectureKey: "games.items.quemEh.architecture",
    highlightsKeys: [
      "games.items.quemEh.highlights.realtime",
      "games.items.quemEh.highlights.avatars",
    ],
    contributionKey: "games.items.quemEh.contribution",
    technologies: ["React.js", "Go (Golang)", "WebSockets", "DiceBear"],
    cover: {
      src: "/images/games/quem-e.webp",
      altKey: "games.items.quemEh.coverAlt",
    },
    links: [
      {
        labelKey: "games.actions.github",
        href: "https://github.com/brenoASantana/quemEh",
      },
    ],
  },
  {
    id: "historias-mal-contadas",
    titleKey: "games.items.historiasMalContadas.title",
    categoryKey: "games.categories.authorial",
    genreKey: "games.items.historiasMalContadas.genre",
    platformKey: "games.items.historiasMalContadas.platform",
    statusKey: "games.items.historiasMalContadas.status",
    summaryKey: "games.items.historiasMalContadas.summary",
    architectureKey: "games.items.historiasMalContadas.architecture",
    highlightsKeys: ["games.items.historiasMalContadas.highlights.raylib"],
    contributionKey: "games.items.historiasMalContadas.contribution",
    technologies: ["C", "Raylib"],
    cover: {
      src: "/images/games/historias-mal-contadas.webp",
      altKey: "games.items.historiasMalContadas.coverAlt",
    },
    links: [
      {
        labelKey: "games.actions.github",
        href: "https://github.com/brenoASantana/Historias_Mal_Contadas_DEMO",
      },
    ],
  },
  {
    id: "loot-and-lunch",
    titleKey: "games.items.lootAndLunch.title",
    categoryKey: "games.categories.gameLab",
    genreKey: "games.items.lootAndLunch.genre",
    platformKey: "games.items.lootAndLunch.platform",
    statusKey: "games.items.lootAndLunch.status",
    summaryKey: "games.items.lootAndLunch.summary",
    architectureKey: "games.items.lootAndLunch.architecture",
    highlightsKeys: [
      "games.items.lootAndLunch.highlights.systems",
      "games.items.lootAndLunch.highlights.playtest",
    ],
    contributionKey: "games.items.lootAndLunch.contribution",
    technologies: ["Godot 4", "GDScript", "Git/GitHub"],
    cover: {
      src: "/images/games/loot-and-lunch.webp",
      altKey: "games.items.lootAndLunch.coverAlt",
    },
    links: [
      {
        labelKey: "games.actions.playBeta",
        href: "https://gamelabuerj.itch.io/loot-and-lunch",
      },
    ],
  },
];
