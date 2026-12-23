# amirhnajafiz.github.io

My personal website, a single-page portfolio built with **React + Vite + TypeScript**
and **Framer Motion** animations.

## Content

All personal data lives as JSON under [`src/content/`](src/content/), no need to touch
component code to update the site:

| File             | What it controls                                   |
| ---------------- | -------------------------------------------------- |
| `about.json`     | Name, photo, hero details, email, quote, bio, citations |
| `research.json`  | Research focus intro and the three research pillars |
| `education.json` | Education cards                                    |
| `papers.json`    | Publications list                                  |
| `projects.json`  | Projects list                                      |
| `blog.json`      | Blog post links                                    |
| `social.json`    | Footer social links                                |
| `site.json`      | Title, logo, nav items, copyright                  |

The shapes are typed in [`src/types/content.ts`](src/types/content.ts), so the build
catches mistakes. Images live in [`public/images/`](public/images/).

## Theme

The whole color palette is defined once as CSS custom properties in
[`src/styles/tokens.css`](src/styles/tokens.css). Change a token and it propagates
everywhere.

## Development

Everyday commands are in the [`Makefile`](Makefile); run `make` to list them:

```bash
make dev        # local dev server with hot reload (opens the browser)
make check      # fast type-check of code and JSON content
make build      # type-check + production build into dist/
make preview    # build, then serve the production site locally
make post TITLE="..." URL="https://medium.com/..."   # add a blog post (DATE= optional)
make deploy     # build, then push master (GitHub Pages publishes it)
make clean      # remove dist/   ·   make reset: reinstall dependencies
```

To keep dependencies patched (run it regularly, e.g. monthly):

```bash
make upgrade    # security fixes + patch/minor updates, verified by a build; rolls back on failure
make audit      # list known vulnerabilities
make outdated   # list newer versions, including major ones to review by hand
```

Dependencies install automatically the first time (and whenever the lockfile changes).

## Deployment

Pushing to `master` triggers the GitHub Actions workflow
([`.github/workflows/static.yml`](.github/workflows/static.yml)), which builds the site
and deploys `dist/` to GitHub Pages.
