// Gives section breaks written as `***` the class "dinkus", so CSS draws them
// as centered stars (*  *  *). Breaks written as `---` stay plain lines.
//
//   ***   →  <hr class="dinkus">   (centered stars)
//   ---   →  <hr>                  (thin line)
//
// Wired up in astro.config.mjs as a remark plugin.

export default function sectionBreaks() {
  return (tree, file) => walk(tree, String(file.value))
}

function walk(node, source) {
  if (node.type === "thematicBreak" && node.position) {
    const { start, end } = node.position
    if (source.slice(start.offset, end.offset).trim().startsWith("*")) {
      node.data = { ...node.data, hProperties: { className: ["dinkus"] } }
    }
  }
  if (node.children) node.children.forEach((child) => walk(child, source))
}
