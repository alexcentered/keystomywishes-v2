# Takedown switch

`site-flags.json` is the on/off switch for the published site. It is `{"takedown": true}`.

- `true` publishes only the takedown notice: `notice/index.html` and the identical `notice/404.html`. Every address, including `/app/` and `/safecircl/`, shows that notice.
- `false` publishes the full site in `_full-site/`, the same files as the `archive-v3` branch.

A push to `main` runs Deploy GitHub Pages (`.github/workflows/pages.yml`). The workflow reads the flag and redeploys. Changing that one file on `main` is enough.

The workflow deploys only when Pages builds from GitHub Actions. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. “Deploy from a branch” does not read the flag. Until that source is selected, the root `index.html` and `404.html` remain the notice, and `_full-site/` stays out of a branch build because of the leading underscore.

`archive-v3` is an untouched copy of the full site. This switch does not change that branch.

Check both outputs locally:

```sh
python3 .github/assemble_pages.py --out /tmp/pages-on
python3 .github/assemble_pages.py --out /tmp/pages-off --takedown false
```

# Keys to My Wishes

Static marketing site and a clickable product demo for [Keys to My Wishes](https://keystomywishes.com/) and SafeCircl. Which of those is published depends on the takedown switch above.

## Preview

https://alexcentered.github.io/keystomywishes-v2/

Internal links are relative, so the full site works under `/keystomywishes-v2/`. Canonical URLs for the home page and SafeCircl still point at keystomywishes.com. There is no custom domain on this preview.

## Pages

- `/` — marketing home, with real public prices and links to each audience
- `/safecircl/` — SafeCircl as a Keys To My Wishes feature, with live demo frames
- `/app/` — logged-in demo (example data in this browser only)
- `/for/families/`, `/for/seniors/`, `/for/solo/`, `/for/caregivers/`, `/for/business-owners/`

`_full-site/tools/build.py` checks links and the no-blue color rule. `python3 _full-site/tools/build.py --pages` rewrites only the audience pages inside `_full-site`. Those pages are already committed.

No trackers. The demo never asks for a password and does not call an API.
