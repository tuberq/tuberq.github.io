# tuberq.github.io

The website for [Tuber](https://github.com/tuberq/tuber), served by GitHub Pages at <https://tuberq.github.io/>.

It's plain static HTML: `index.html` is the front page, and `docs/` the documentation (a quickstart, running Tuber, using it, and its commands). Examples in several languages go in a `<div class="tabs">`, one `<section data-lang="…">` with an `<h3>` each, which `docs/tabs.js` turns into tabs. Edit a page and push to `main`, and GitHub Pages publishes it within a minute or two. `.nojekyll` turns off Jekyll processing, so files are served exactly as they are.

To preview locally:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

The docs are written for one Tuber version, named in each page's footer. Each page has its own copy of the header, the sidebar and the footer, so a new page or section means editing the sidebar too. Details that change often, such as every statistic or a command's edge cases, stay in [tuberq/tuber](https://github.com/tuberq/tuber/tree/main/docs), and the pages link to them.
