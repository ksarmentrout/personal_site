import { defineConfig } from "astro/config"
import { unified } from "@astrojs/markdown-remark"
import figureCaptions from "./src/plugins/figure-captions.mjs"

export default defineConfig({
  site: "https://ksarmentrout.com",
  // Markdown ![]() images get resized copies + srcset automatically.
  image: { layout: "constrained", responsiveStyles: true },
  // The unified (remark/rehype) processor runs our caption plugin.
  markdown: { processor: unified({ rehypePlugins: [figureCaptions] }) },
})
