// Data of the homepage that is the same in every language. The wording is in
// `copy.ts`.

// All of these are merged.
export const pullRequests = [
  {
    project: "Vue",
    logo: "/logos/oss/vue.svg",
    url: "https://github.com/vuejs/core/pull/13573",
  },
  {
    project: "Nuxt",
    logo: "/logos/oss/nuxt.svg",
    url: "https://github.com/nuxt/nuxt/pull/33745",
  },
  {
    project: "Volar",
    logo: "/logos/oss/volar.svg",
    url: "https://github.com/volarjs/volar.js/pull/56",
  },
  {
    project: "DOM Testing Library",
    logo: "/logos/oss/dom-testing-library.webp",
    url: "https://github.com/testing-library/dom-testing-library/pull/1341",
  },
  {
    project: "i18n Ally",
    logo: "/logos/oss/i18n-ally.webp",
    url: "https://github.com/lokalise/i18n-ally/pull/865",
  },
  {
    project: "svg2pdf.js",
    logo: "/logos/oss/yworks.webp",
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
}[] = [
  {
    name: "Packmatic",
    logo: { src: "/logos/packmatic.svg", width: 251, height: 208, mark: true },
    url: "https://www.packmatic.io",
  },
  {
    name: "YPOG",
    logo: { src: "/logos/ypog.svg", width: 222, height: 100 },
    url: "https://www.ypog.law",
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
  },
  {
    name: "Elephant",
    logo: { src: "/logos/elephant.svg", width: 1550, height: 312, size: 1.2 },
    url: "https://www.elephantcompany.com",
  },
];
