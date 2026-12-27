# Game Design Document

The design doc for this Roblox game, as a small website. Every page is a Markdown (MDX) file in `content/`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
npm test         # content and search tests
```

## Edit it

- **Add a page:** create `content/<group>/<NN-name>.mdx`. Number prefixes set the order.
- **Game name and accent colour:** edit `site.config.ts`.
- **Formatting, callouts, status tags, tables, Luau code:** open the *Writing pages* page in the site.

Search with `Ctrl K` or `/`.

## Deploy

The site is hosted on Firebase Hosting (project `chick-roblox-sim`): https://chick-roblox-sim.web.app

```bash
npm i -g firebase-tools && firebase login   # once per machine
npm run deploy                              # tests, builds, then publishes
```

### Other hosts

`dist/` is a static site. Vercel (`vercel.json`), Netlify (`public/_redirects`) and GitHub Pages (`404.html` copied at build time) all work as they are. To serve from a subpath, build with `vite build --base=/repo-name/`.
