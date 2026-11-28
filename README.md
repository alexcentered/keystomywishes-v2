# Keys to My Wishes v2

Static marketing site for [Keys to My Wishes](https://keystomywishes.com/) and safeCircl. The redesign merges both products into one site: the home page covers the vault, check-ins, and Personal Affairs Organizer, and `/safecircl/` covers everyday check-ins.

## Preview

https://alexcentered.github.io/keystomywishes-v2/

Publish GitHub Pages from the `main` branch, folder `/` (root). The site is then served under that subpath. Internal links and assets are relative, so pages, CSS, JavaScript, and images resolve there. Canonical and Open Graph URLs still point at keystomywishes.com. There is no custom domain on this preview.

## In this repo

- `index.html`, `safecircl/`, `assets/`, `favicon.ico`, `robots.txt`, `sitemap.xml` — the site
- `tools/build.py` — regenerates the HTML in place
- `docs/ANALYSIS.md` — design analysis of the current public sites

No trackers, and no third-party scripts or fonts.
