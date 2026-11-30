// @ts-check
import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://shoyeb.dev",

  build: {
    // one stylesheet rather than many small <link>s — fewer round trips on mobile
    inlineStylesheets: "auto",
  },

  integrations: [sitemap()],
});