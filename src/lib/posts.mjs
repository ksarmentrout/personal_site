// Helpers for working with posts in src/content/writing/.
import { getCollection } from "astro:content"
import kebabCase from "lodash/kebabCase.js"
import readingTime from "reading-time"

// All posts, newest first. Drafts (`draft: true`) show up only in `npm run dev`.
export async function getPosts() {
  const posts = await getCollection(
    "writing",
    ({ data }) => import.meta.env.DEV || !data.draft
  )
  return posts.sort((a, b) => b.data.date - a.data.date)
}

// Future-dated posts are built (their URL works) but left out of lists.
export const isListed = (post) => post.data.date <= new Date()

export const postSlug = (post) => post.data.path.replace("/writing/", "")
export const postUrl = (post) => `/writing/${postSlug(post)}/`

// Same slugging as the old Gatsby site, so tag URLs stay identical.
export const tagUrl = (tag) => `/tags/${kebabCase(tag)}/`
export const tagSlug = (tag) => kebabCase(tag)

// "01 February, 2026"
export function formatDate(date) {
  const day = String(date.getUTCDate()).padStart(2, "0")
  const month = date.toLocaleString("en-US", { month: "long", timeZone: "UTC" })
  return `${day} ${month}, ${date.getUTCFullYear()}`
}

// "7 min read"
export const readingTimeText = (post) => readingTime(post.body).text

// Plain-text opening of a post, cut at a word boundary, for lists and
// link previews.
export function excerpt(post, length = 140) {
  const text = post.body
    .replace(/^\[\^[^\]]+\]:.*$/gm, "") // footnote definitions
    .replace(/<[^>]+>/g, " ") // HTML tags
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "") // images
    .replace(/\[\^[^\]]+\]/g, "") // footnote references
    .replace(/\[([^\]]*)\]\((?:[^()]|\([^)]*\))*\)/g, "$1") // links -> text
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "") // headings, quotes, lists
    .replace(/^\s*(\*\*\*|---)\s*$/gm, "") // section breaks
    .replace(/[*_`]+/g, "") // emphasis and code marks
    .replace(/\\(.)/g, "$1") // backslash escapes
    .replace(/\s+/g, " ")
    .trim()
  if (text.length <= length) return text
  const cut = text.slice(0, length + 1)
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s.,;:!?-]+$/, "") + "…"
}
