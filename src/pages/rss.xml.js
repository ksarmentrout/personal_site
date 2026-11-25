// The RSS feed at /rss.xml: every listed post, newest first.
import rss from "@astrojs/rss"
import { SITE } from "../config.mjs"
import { getPosts, isListed, postUrl, excerpt } from "../lib/posts.mjs"

export async function GET(context) {
  const posts = (await getPosts()).filter(isListed)
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      link: postUrl(post),
      description: excerpt(post, 160),
    })),
  })
}
