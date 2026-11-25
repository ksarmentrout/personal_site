import { defineConfig } from "astro/config"
import { unified } from "@astrojs/markdown-remark"
import figureCaptions from "./src/plugins/figure-captions.mjs"
import sectionBreaks from "./src/plugins/section-breaks.mjs"

export default defineConfig({
  site: "https://ksarmentrout.com",
  // Markdown ![]() images get resized copies + srcset automatically.
  image: { layout: "constrained", responsiveStyles: true },
  // The unified (remark/rehype) processor runs our two Markdown plugins
  // (src/plugins/). smartypants is off so quotes stay exactly as typed.
  markdown: {
    processor: unified({
      remarkPlugins: [sectionBreaks],
      rehypePlugins: [figureCaptions],
      smartypants: false,
    }),
  },
})
