import { defineConfig } from "astro/config"
import { unified } from "@astrojs/markdown-remark"
import figureCaptions from "./src/plugins/figure-captions.mjs"

export default defineConfig({
  site: "https://ksarmentrout.com",
  // Markdown ![]() images get resized copies + srcset automatically.
  image: { layout: "constrained", responsiveStyles: true },
  // The unified (remark/rehype) processor runs our caption plugin.
  // smartypants is off so quotes stay exactly as typed ("straight", not “curly”).
  markdown: {
    processor: unified({ rehypePlugins: [figureCaptions], smartypants: false }),
  },
})
