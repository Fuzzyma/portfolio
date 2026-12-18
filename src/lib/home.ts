// What both versions of the homepage show (/ and /v2).

// Rounded down. Last checked December 2026 (npm, one week):
// - svg.js + @svgdotjs/svg.js: 2.32 million
// - both of those, all svg.*.js plugins under both names, and svgdom: 14.4 million
// - 12,001 stars on GitHub
export const svgjsNumbers = [
  { value: "2 million+", label: "npm downloads a week" },
  { value: "14 million+", label: "with all the plugins and svgdom" },
  { value: "12k", label: "stars on GitHub" },
];

// All of these are merged.
export const pullRequests = [
  {
    project: "Vue",
    logo: "/logos/oss/vue.svg",
    text: "Use slot props as components",
    url: "https://github.com/vuejs/core/pull/13573",
  },
  {
    project: "Nuxt",
    logo: "/logos/oss/nuxt.svg",
    text: "Explain await with useFetch in the docs",
    url: "https://github.com/nuxt/nuxt/pull/33745",
  },
  {
    project: "Volar",
    logo: "/logos/oss/volar.svg",
    text: "Open or save memory reports",
    url: "https://github.com/volarjs/volar.js/pull/56",
  },
  {
    project: "DOM Testing Library",
    logo: "/logos/oss/dom-testing-library.webp",
    text: "Replace chalk with picocolors",
    url: "https://github.com/testing-library/dom-testing-library/pull/1341",
  },
  {
    project: "i18n Ally",
    logo: "/logos/oss/i18n-ally.webp",
    text: "Allow more attributes on the i18n component",
    url: "https://github.com/lokalise/i18n-ally/pull/865",
  },
  {
    project: "svg2pdf.js",
    logo: "/logos/oss/yworks.webp",
    text: "Support marker orientation and context colors",
    url: "https://github.com/yWorks/svg2pdf.js/pull/308",
  },
];

// Screenshots of the real map viewer, with its demo arena.
export const seatFrames = [1, 2.317, 3.365, 4.453, 4.453].map((zoom, i) => ({
  src: `/projects/seats/${i + 1}.webp`,
  zoom,
}));

// Screenshots of the real map component on OpenStreetMap. The trees are made up.
export const treeFrames = [1, 1.7, 3, 3].map((zoom, i) => ({
  src: `/projects/trees/${i + 1}.webp`,
  zoom,
}));

export interface Logo {
  src: string;
  width: number;
  height: number;
  /** Only the symbol, so the name has to stand next to it. */
  mark?: boolean;
  /** Height in em, for wordmarks that look too big at the usual height. */
  size?: number;
}

export const tixityLogo: Logo = {
  src: "/logos/tixity.webp",
  width: 394,
  height: 160,
};

export const treeLogo: Logo = {
  src: "/logos/tree-d.svg",
  width: 380,
  height: 79,
  size: 1.5,
};

export const edgeLogo: Logo = {
  src: "/logos/estimating-edge.webp",
  width: 170,
  height: 56,
  size: 2,
};

export const moreWork: {
  name: string;
  url?: string;
  logo?: Logo;
  text: string;
}[] = [
  {
    name: "Packmatic",
    logo: { src: "/logos/packmatic.svg", width: 251, height: 208, mark: true },
    url: "https://www.packmatic.io",
    text: "An internal platform that handles the business logic behind their daily work. Some tasks went from hours or even days to minutes.",
  },
  {
    name: "YPOG",
    logo: { src: "/logos/ypog.svg", width: 222, height: 100 },
    url: "https://www.ypog.law",
    text: "A web app for tax forms. I turned the legal requirements into forms that are easy to understand and quick to fill out.",
  },
  {
    name: "Live Online Math",
    logo: {
      src: "/logos/live-online-math.webp",
      width: 121,
      height: 93,
      mark: true,
    },
    url: "https://liveonlinemath.com",
    text: "A web conferencing tool with breakout rooms and a shared whiteboard, which can also show slides. Based on Jitsi.",
  },
  {
    name: "Elephant",
    logo: { src: "/logos/elephant.svg", width: 1550, height: 312, size: 1.2 },
    url: "https://www.elephantcompany.com",
    text: "Cleaned up a codebase that was mostly written by AI, so the team can keep building on it. Also worked on the AI integration itself.",
  },
];
