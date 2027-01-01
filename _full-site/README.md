# Keys to My Wishes

Static marketing site and a clickable product demo for [Keys to My Wishes](https://keystomywishes.com/) and SafeCircl. GitHub Pages serves this repository from the root of `main`.

## Preview

https://alexcentered.github.io/keystomywishes-v2/

Internal links are relative, so the site works under `/keystomywishes-v2/`. Canonical URLs for the home page and SafeCircl still point at keystomywishes.com. There is no custom domain on this preview.

## Pages

- `/` — marketing home, with real public prices and links to each audience
- `/safecircl/` — SafeCircl as a Keys To My Wishes feature, with live demo frames
- `/app/` — logged-in demo (example data in this browser only)
- `/for/families/`, `/for/seniors/`, `/for/solo/`, `/for/caregivers/`, `/for/business-owners/`

`tools/build.py` checks links and the no-blue color rule. `python3 tools/build.py --pages` rewrites only the audience pages. The site does not need a build step to be published.

No trackers. The demo never asks for a password and does not call an API.
