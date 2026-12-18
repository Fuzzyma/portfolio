import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import netlify from "@astrojs/netlify";
import robotsTxt from "astro-robots-txt";
import UnoCSS from "@unocss/astro";
import icon from "astro-icon";

import solidJs from "@astrojs/solid-js";
import vue from "@astrojs/vue";

import svelte from "@astrojs/svelte";

// https://astro.build/config
export default defineConfig({
  site: "https://fuzzyma.de/",
  integrations: [
    sitemap({ filter: (page) => !/\/(impressum|datenschutz)/.test(page) }),
    robotsTxt({
      sitemap: [
        "https://fuzzyma.de/sitemap-index.xml",
        "https://fuzzyma.de/sitemap-0.xml",
      ],
    }),
    solidJs(),
    vue(),
    UnoCSS({ injectReset: true }),
    icon(),
    svelte(),
  ],
  output: "server",
  adapter: netlify({ edgeMiddleware: true }),
  vite: {
    assetsInclude: "**/*.riv",
  },
  devToolbar: { enabled: false },
});
