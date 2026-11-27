# joenish.dev

Personal site. Built with [Astro](https://astro.build), deployed to GitHub Pages.
Dark = Omarchy Vantablack, light = its inverse, accent orange. Click the JD logo to switch.

## Edit content

| What | Where |
|---|---|
| Social links (empty url = hidden) | `src/data/site.js` → `socials` |
| Project progress timeline | `src/data/site.js` → `projects` |
| Status card | `src/data/site.js` → `status` |
| About page | `src/pages/about.astro` |
| New note | copy `src/pages/notes/hello-world.md`, change title/date/text |
| Social icons | `public/icons/<name>.svg` (replace with the official icon, any colour: it is used as a mask and recoloured) |
| Colours | `src/styles/global.css`, top of the file |

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
```

## Deploy

Every push to `main` builds and deploys (`.github/workflows/deploy.yml`).

One-time setup:
1. Create a public GitHub repo (e.g. `joenish.dev`) and push this folder to `main`.
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Settings → Pages → Custom domain: `joenish.dev` (`public/CNAME` already sets it).
4. Porkbun → joenish.dev → DNS. Delete any default records for `@` and `www`, then add:
   - `A` `@` → `185.199.108.153`
   - `A` `@` → `185.199.109.153`
   - `A` `@` → `185.199.110.153`
   - `A` `@` → `185.199.111.153`
   - `CNAME` `www` → `joenish2006.github.io`
5. When GitHub's DNS check passes, tick **Enforce HTTPS** (required for .dev).
