// Turns a paragraph that holds only an image into a <figure>, using the image's
// alt text as a visible caption (what Gatsby's `showCaptions` option did):
//
//   ![A caption](../../images/photo.jpg)
//   →  <figure><img alt="A caption" ...><figcaption>A caption</figcaption></figure>
//
// Images with empty alt text, or images inside a sentence, are left alone.
// Wired up in astro.config.mjs as a rehype plugin.

export default function figureCaptions() {
  return (tree) => walk(tree)
}

function walk(node) {
  if (!node.children) return
  node.children = node.children.map((child) => {
    if (isLoneImageParagraph(child)) return toFigure(child)
    walk(child)
    return child
  })
}

function isLoneImageParagraph(node) {
  if (node.type !== "element" || node.tagName !== "p") return false
  const content = node.children.filter(
    (c) => !(c.type === "text" && !c.value.trim())
  )
  const only = content[0]
  return (
    content.length === 1 &&
    only.type === "element" &&
    only.tagName === "img" &&
    Boolean(only.properties && only.properties.alt)
  )
}

function toFigure(paragraph) {
  const img = paragraph.children.find(
    (c) => c.type === "element" && c.tagName === "img"
  )
  // Images display at most 700px wide (see global.css), so tell the browser
  // not to download a bigger version than that.
  img.properties.sizes = "(max-width: 700px) 100vw, 700px"
  const caption = {
    type: "element",
    tagName: "figcaption",
    properties: {},
    children: [{ type: "text", value: img.properties.alt }],
  }
  return {
    type: "element",
    tagName: "figure",
    properties: {},
    children: [img, caption],
  }
}
