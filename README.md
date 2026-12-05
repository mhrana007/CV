# Mehedi Hasan Portfolio

One-page professional portfolio built with React, TypeScript, Vite, Tailwind CSS, and GitHub Pages.

## Requirements

- Node.js 26 LTS (Node 24 or newer is supported)
- npm 11

## Setup

```sh
npm ci
npm run dev
```

Vite serves the project at `http://localhost:5173/CV/` to match the GitHub Pages repository base path.

## Checks and production build

```sh
npm run typecheck
npm run lint
npm run build
npm test
npm run preview
```

The regression suite tests against the production preview and uses the same `/CV/` path as deployment. Build once before running `npm test`.

## Maintaining portfolio content

Edit the typed profile, skill, experience, project, and education records in `src/data/portfolio.ts`. Only add claims supported by the current resume or confirmed by Mehedi. Replace `public/Mehedi_Hasan_CV.pdf` only when the owner supplies an updated official resume. `public/Mehedi.jpg` is the portrait used in the hero.

Theme preference is controlled in the header and saved by `next-themes` in browser storage. System is the default and follows the operating-system preference.

## GitHub Pages deployment

The repository uses npm and `package-lock.json`. Pull requests run checks and builds without publishing. Pushes to `main` and manual workflow runs on `main` are the only events eligible for deployment. Feature branches and pull requests do not deploy.

Production site: <https://mhrana007.github.io/CV/>
