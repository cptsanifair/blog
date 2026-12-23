# blog.hm1b.de

Source of the blog [blog.hm1b.de](https://blog.hm1b.de). The pages are Markdown files, rendered in the browser by [markdown-pages.js](https://github.com/schreibtischhelden/markdown-pages.js) (included as a submodule) and published with GitHub Pages. The blog is written in British English.

## Writing a post

1. Create `posts/YYYY-MM-DD-title.md`, for example `posts/2027-01-05-certificates.md`.
   Letters, digits, `-`, `_` and `.` are allowed.
2. Start with the heading `# Title`. It is used for the home page, the archive and the browser title. The date comes from the file name.
3. Put `<!--more-->` where the excerpt on the home page should end. Without it, the home page shows the whole post.
4. After changing the content of a published post, add the line `<!--updated YYYY-MM-DD-->` below the title. The date is shown next to the publication date; the order of the posts stays the same. Corrected spelling needs no update date.
5. Commit and push to `main`.

The [Pages](.github/workflows/pages.yml) workflow rebuilds the site. The home page shows excerpts of the seven newest posts (`POSTS_ON_HOME` in `scripts/build.mjs`), the archive lists all of them. The search in the header covers all posts; the build adds them to `menu.json` for it.

A word like `#docker` in the text of a post becomes a tag: it links to the list of all posts with that tag, and the archive shows all tags. Write `\#docker` where it should stay plain text.

A post is available at `https://blog.hm1b.de/?posts=YYYY-MM-DD-title`.

## Layout

| File / folder | Purpose |
| :--- | :--- |
| `posts/*.md` | Posts |
| `home.md` | Home page; the build replaces the line `<!-- posts -->` with the excerpts |
| `header.md`, `footer.md`, `menu.json` | Header, footer, navigation |
| `index.html`, `assets/site.css`, `assets/site.js` | HTML skeleton, own styles and Markdown options |
| `lib/markdown-pages/` | Submodule markdown-pages.js, never edit by hand |
| `scripts/build.mjs`, `scripts/posts.mjs` | Build `_site/` including the archive (no dependencies) |
| `tests/` | Unit tests |
| `CNAME` | Custom domain `blog.hm1b.de` |

## Local preview

```bash
git clone --recurse-submodules git@github.com:cptsanifair/blog.git
node --test tests/*.test.mjs
node scripts/build.mjs
python -m http.server -d _site
```

## Updates

Dependabot ([dependabot.yml](.github/dependabot.yml)) opens pull requests for `lib/markdown-pages` (daily) and the GitHub Actions (weekly).

Pull requests are built but not published. The workflow merges Dependabot pull requests for `lib/markdown-pages` and non-major updates of the actions automatically once the build is green, then starts the deployment. Major updates of the actions stay open for review.
