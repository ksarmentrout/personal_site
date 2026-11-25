# Personal Site

Keaton Armentrout's personal site, built with [Astro](https://astro.build) and deployed on Netlify.

## Where things live

The rule: **a page's URL matches its file.** Text lives in Markdown; code only decides layout.

| I want to… | Open | Do |
| --- | --- | --- |
| Change the home page / about text | `src/pages/index.md` | Edit the Markdown |
| Update the CV | `src/pages/cv.md` | Edit the Markdown (formatting conventions are in a comment at the top of the file) |
| Edit the Works page | `src/pages/works.md` | Edit the Markdown |
| Add a post | `src/content/writing/` | See [Writing a post](#writing-a-post) |
| Unpublish a post | that post's file | Set `draft: true` |
| Add a new page, e.g. `/now/` | `src/pages/now.md` | New file; copy the frontmatter from `works.md` and change `title` |
| Add or change a nav link | `src/config.mjs` | Edit the `NAV` list |
| Change a color or font | `src/styles/global.css` | Edit the variables at the top (section 1) |
| Change the PDF resume | `public/files/armentrout_resume.pdf` | Replace the file |
| Turn on analytics | `src/config.mjs` | Set `goatcounter` to your GoatCounter code |

Everything else:

```
src/
  pages/            one file per page; the path is the URL
    index.md          /           (home / about)
    cv.md             /cv/
    works.md          /works/
    404.md            "not found" page
    writing/          /writing/ list and one page per post
    tags/             /tags/ list and one page per tag
    rss.xml.js        /rss.xml feed
  content/writing/  the posts (Markdown)
  images/           images used in posts
  styles/global.css all styling
  config.mjs        site title, nav links, analytics
  layouts/          the HTML around pages and posts (header, <head>, post title/date)
  components/       the site header/menu and the footer under posts
  lib/posts.mjs     post helpers: date format, reading time, excerpts
  plugins/          two small Markdown add-ons (image captions, section breaks)
  content.config.mjs  the list of frontmatter fields a post must have
public/             files served as-is (favicons, PDFs)
astro.config.mjs    Astro settings
netlify.toml        Netlify build settings, headers, and redirects from old URLs
```

## Writing a post

1. Create a file in `src/content/writing/` named `YYYY-MM-DD-short-name.md`.
2. Start it with this header:

   ```yaml
   ---
   title: "Post Title"
   date: "2026-03-01"
   draft: false
   path: "/writing/short-name"
   featuredImage: "../../images/writing/your_image.jpg"
   tags: ["tag one", "tag two"]
   ---
   ```

   - **path** is the post's URL. Keep it the same as the short name in the filename.
   - **featuredImage** is the picture used when the link is shared. It's optional; delete the line if there isn't one.
   - **tags** can be empty: `[]`
   - **date**: a post dated in the future gets built, but it won't appear in the Writing list until the first deploy after that date.

3. Write the post in Markdown below the closing `---`.

If a required field (`title`, `date`, `draft`, `path`, `tags`) is missing or in the wrong form, the build stops and names the file.

### Markdown conventions

| Write | Get |
| --- | --- |
| `![A caption](../../images/writing/photo.jpg)` on its own line | Image with the alt text shown as a caption underneath. Images are resized automatically. |
| `***` on its own line | Section break drawn as centered `*  *  *` |
| `---` on its own line | Thin horizontal line |
| `text[^1]` … `[^1]: The note.` | Footnote |
| A YouTube video | Paste YouTube's embed `<iframe>` code, change `youtube.com` to `youtube-nocookie.com`, and wrap it in `<div class="embedVideo-container">…</div>`. See `2020-12-13-004-music-and-spaces.md`. |
| An embedded tweet | Paste Twitter's `<blockquote class="twitter-tweet">` code without the `<script>` line; the page adds it. |

Put new images in `src/images/writing/`. From a post file, the path starts with `../../images/`.

## Running the site locally

You need **Node.js 24** (the version is in `.nvmrc`). With [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install   # once
nvm use       # each new terminal
npm install   # first time, and after pulling dependency changes
npm run dev   # http://localhost:4321, refreshes when you save
```

Drafts (`draft: true`) show up in `npm run dev` but not on the live site.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site at localhost:4321 with live reload |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the `dist/` build locally (run `build` first) |

## Deployment

Pushing to `main` deploys to Netlify. The build settings, security headers, and redirects for old URLs are in `netlify.toml`.

## Troubleshooting

**Build fails naming a post file:** a frontmatter field is missing or has the wrong form (for example `tags` must be a list, `date` must look like `"2026-03-01"`). The error says which.

**Wrong Node version errors:** run `nvm use`.

**Something seems stale or corrupted:**

```bash
rm -rf node_modules .astro dist && npm install
```
