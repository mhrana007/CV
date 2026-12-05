# Next-Generation Portfolio Implementation

Date: 2026-12-06
Release branch: `feature/next-generation-portfolio` (merged to `main`)
Production deployment: successful at https://mhrana007.github.io/CV/

## Outcome

Modernized the existing React/Vite portfolio in place. The one-page structure, verified CV content, official resume, portrait, and GitHub Pages `/CV/` base path remain. The prior analysis report is preserved unchanged.

## Traceability

| Original finding or request | Status | Implementation / evidence |
|---|---|---|
| Obsolete public resume and private details in an unrouted page | Removed from released site | Removed `public/Mehedi_Hasan_CV_old.pdf` and `src/pages/Index_old.tsx`; removed all three unrouted page prototypes. The obsolete PDF is absent from the build and its live Pages URL returns 404. The official `public/Mehedi_Hasan_CV.pdf` remains. |
| Sensitive copies may remain in Git history or caches | Historical exposure confirmed | The obsolete PDF blob exists in public Git history (first located at commit `f944260`, July 4, 2026) and was present at the pre-release `main` tip. Its content was not inspected or reproduced during release verification. No history rewrite or cache purge was done. |
| Horizontal clipping on mobile | Fixed | Responsive header/sections and text wrapping; Playwright checks 320, 360, 375, 390, 768, 1024, 1280, 1440 and 1920px with no horizontal overflow. |
| Stale metadata and template favicon | Fixed | Accurate title/description, canonical, Open Graph/Twitter tags, Person JSON-LD, local MH favicon, sitemap and robots sitemap entry. |
| SPA and GitHub Pages 404 behavior | Verified live | Router links respect `/CV`; the live unknown-route response is HTTP 404 and the custom page includes a return-to-portfolio link. |
| Pull requests could enter the publish workflow | Fixed | PRs build and test only. Deploy is guarded to pushes to `main` or manual workflow dispatch on `main`, with Pages permissions isolated to the deploy job. |
| Unrouted page variants and unnecessary PDF generator | Fixed | Removed `Index1.tsx`, `Index2.tsx`, `Index_old.tsx`, jsPDF/html2canvas and types, unused QueryClient provider/package, unused source-locator and tagger plugins, unused Zod and Tailwind Typography. |
| Duplicate package-manager lockfiles | Fixed | npm is authoritative; removed `pnpm-lock.yaml`; `npm ci` succeeds. Node 26 is recorded in `.nvmrc`, CI, and README. |
| TypeScript permissiveness | Improved | App TypeScript uses strict mode and unused-local checks; added `npm run typecheck`. Existing generated calendar callbacks were cleaned up to satisfy checks. |
| No test suite | Fixed | Added Playwright against the production preview and axe accessibility checks. Five tests cover core content, resume and removed-file output, image load, menu, theme persistence/system mode, contact copy, keyboard skip link, 404, viewport overflow and WCAG A/AA checks. |
| Skills hidden behind tabs; project/experience scanability | Improved | All six skill categories are visible; experience is a timeline and the six existing projects use a consistent responsive grid. No unverified outcomes or project imagery were added. |
| No theme support or responsive section navigation | Added | Light/dark/system using `next-themes`, persistent selection, OS preference updates, active section indication and keyboard-operable mobile menu. |
| Missing contact copy action | Added | Copy-email button provides accessible toast feedback; mail, phone, GitHub, LinkedIn and Facebook links remain. |
| Performance and stale Browserslist data | Improved | Removed dead packages/providers and updated compatible dependencies. JS decreased from 319.45 KB (102.30 KB gzip) to 308.14 KB (100.30 KB gzip); CSS increased from 65.16 KB (11.43 KB gzip) to 69.06 KB (12.91 KB gzip). Combined gzip changed from 113.73 KB to 113.21 KB. Browserslist data refreshed. |
| Command palette, loader, detailed case studies, server/CMS | Deferred | These add complexity or need verified source information and are not required for the existing one-page portfolio. |

## Content and design

The original summary, skills, four employment records and their bullets, six project descriptions/stacks, two education records, contact information, portrait and official PDF are retained in `src/data/portfolio.ts` and the public assets. Career summary counts derive from those records; there are no fabricated business metrics or ongoing-role claims. Xtroit remains dated through September 2026.

The new visual system uses semantic light/dark tokens, a local MH mark, a compact sticky section nav, authentic portrait, concise hero, career highlights, visible skill groups, experience timeline, project grid, education and contact sections. Reduced-motion styles, landmarks, skip navigation, visible focus, responsive targets and print rules are included.

## Dependencies and security

The previous lockfile audit recorded 32 advisories. After removing unused packages, updating compatible dependencies (including Vite 6.4.6), and moving the app to React Router 7.18.7, both `npm audit` and `npm audit --omit=dev` report **0 vulnerabilities**. No forced upgrade was used. Node 26 is an LTS release line according to the [official Node.js release schedule](https://nodejs.org/en/about/previous-releases).

The deployment workflow is configured for GitHub Pages. PRs run build and test jobs only; a push to `main` triggers deployment after a successful build job.

## Verification

| Check | Result |
|---|---|
| Clean dependency install | `npm ci` passed in an isolated copy of the release tree; 0 vulnerabilities |
| TypeScript | `npm run typecheck` passed with strict app settings |
| Lint | `npm run lint` passed |
| Production build | `npm run build` passed; output uses `/CV/` base |
| Browser tests | Final production-preview run: `npm test`, 11 passed |
| Accessibility | axe WCAG 2.0/2.1 A/AA and WCAG 2.2 AA tagged checks passed in light and dark themes; this is not a claim of full WCAG conformance |
| Responsive | No horizontal overflow at all nine target widths listed above |
| Browser console/resources | No page errors, console errors, failed requests, or failed local responses during the production-preview check |
| Old artifact | Not present in `dist`; official PDF is served from preview |
| Lighthouse / Core Web Vitals | See dated final production-readiness verification below; lab scores only, no field Core Web Vitals claimed. |

### Screenshots

The original implementation screenshots are local artifacts outside the repository at `C:\Users\foize\AppData\Local\Temp\portfolio-modernization\`:

- `desktop-light.png`
- `desktop-dark.png`
- `mobile-light.png`
- `mobile-dark.png`
- `desktop-full.png`
- `mobile-full.png`

## Final Production-Readiness Verification (2026-12-06)

This section records the final pre-release verification against the built Vite preview at `http://127.0.0.1:4173/CV/`.

| Area | Actual result |
|---|---|
| Themes | Light and dark selection, saved preference after reload, system preference selection persistence, and system response to emulated OS light/dark changes passed in Playwright. |
| Responsive / overlap | Desktop 1440px, tablet 768px, mobile 390px, and overflow widths 320, 360, 375, 390, 768, 1024, 1280, 1440, 1920 passed. No horizontal overflow. Visual review of fresh full-page desktop and mobile captures found no overlapping content. |
| Navigation | Mobile menu, section navigation, active-section `aria-current`, browser hash navigation, and footer back-to-top passed. |
| Resume | `/CV/Mehedi_Hasan_CV.pdf` returned 200; PDF preview link target and download filename `Mehedi_Hasan_CV.pdf` passed. |
| Contact / profiles | Email mailto, shared `+880` tel number, Call me, clipboard copy, LinkedIn action, and GitHub/LinkedIn/Facebook URLs passed. External destinations were shape-checked, not contacted. |
| Projects | Six cards rendered and hover feedback passed; reduced-motion behavior and axe checks passed. |
| Accessibility | axe WCAG 2.0/2.1 A/AA and WCAG 2.2 AA tagged checks had no violations in light/dark. Lighthouse accessibility scored 100 desktop and mobile. Added an accessible name to the compact icon-only Resume link after Lighthouse identified it. |
| Metadata | Title, description, canonical, Open Graph URL, and Person JSON-LD parsed and matched the portfolio. Lighthouse SEO scored 100 desktop and mobile. |
| Lighthouse 13.7.0 | Desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 100. Mobile: Performance 98, Accessibility 100, Best Practices 100, SEO 100. These are local lab scores from one run, not field Core Web Vitals. |
| Dependencies / privacy | `npm audit`: 0 vulnerabilities across 405 dependency entries. No third-party runtime analytics or remotely hosted site assets were found in the reviewed page path. Removed private/obsolete assets are absent from the current build; prior public Git history and caches remain outside this branch's remediation. |
| GitHub Pages | Build output references `/CV/`; resume, favicon, SPA route fallback, and static `404.html` were served under `/CV/` in local preview. Live Pages routing/headers were not verified. |
| Quality gates | `npm run typecheck`, `npm run lint`, `npm test` (11 passed), `npm run build`, and `npm audit` all passed after the final accessibility fix. |

Fresh production-preview screenshots (full-page, light/dark, 1440px desktop, 768px tablet, 390px mobile) and Lighthouse JSON reports are local artifacts outside Git:

- Screenshots: `C:\Users\foize\AppData\Local\Temp\portfolio-final-screenshots\`
- Lighthouse desktop: `C:\Users\foize\AppData\Local\Temp\portfolio-final-lighthouse-desktop.json`
- Lighthouse mobile: `C:\Users\foize\AppData\Local\Temp\portfolio-final-lighthouse-mobile.json`

### Pre-Release Remaining Issues and Readiness

- The one mobile Lighthouse run scored 98 for performance; desktop scored 100. These lab numbers vary between runs, and field performance is unknown. Lighthouse reports image-delivery/render-blocking opportunities; no visual/image redesign was made to chase a lab score.
- The removed obsolete resume and page prototypes may persist in remote Git history, forks, or caches. This repository work did not rewrite history or request cache purges; review/remediation requires an owner decision.
- Live production checks are recorded below. External social profile availability beyond their link destinations was not probed.
- No new dependency was added to the project; Lighthouse was invoked transiently with `npm exec`.

**Pre-release status:** ready for owner review; release approval was subsequently granted and production deployment is recorded below.

## Final Production Release (2026-12-06)

| Release item | Actual result |
|---|---|
| Feature commit | `beff9db` (`feat: modernize portfolio for production release`) |
| Pull request | [#1](https://github.com/mhrana007/CV/pull/1), merged to `main` |
| Merge commit | `3283132d6ebd0bb9394be47742a7983bd9e5c778` |
| Branch protection | No `main` branch protection or rulesets were configured. PR CI passed before merge. |
| PR CI | [Run 47556712766](https://github.com/mhrana007/CV/actions/runs/47556712766): build/test job passed; deployment correctly skipped on PR. |
| Production deployment | [Run 47556851389](https://github.com/mhrana007/CV/actions/runs/47556851389): build, tests, artifact upload, and GitHub Pages deployment all succeeded. |
| Website | `https://mhrana007.github.io/CV/` returned HTTP 200 with the released title/content. |
| Live CV / obsolete CV | Official PDF preview/download returned 200 (`application/pdf`); obsolete PDF URL returned 404. The obsolete PDF is not present in `dist`. |
| Live assets / SEO | Favicon and sitemap returned 200. Title, description, canonical, Open Graph URL, and Person JSON-LD matched production. |
| Live 404 | Unknown route returned HTTP 404 with the custom “Page not found” response and a return-to-portfolio link. |
| Live browser behavior | Themes (including system preference), contact actions, social hrefs, navigation, active section, back-to-top, project hover, and widths 320/390/768/1440 passed. No console errors, failed requests, or broken local resources were observed. |
| Live Lighthouse 13.7.0 | Desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 100. Mobile: Performance 99, Accessibility 100, Best Practices 100, SEO 100. One lab run per profile; not field Core Web Vitals. |
| Privacy | Current production no longer serves the obsolete PDF. Its blob remains recoverable from public Git history; full historical removal would require history rewriting/cache purge, neither of which was authorized or performed. |
| Branch cleanup | After merge, successful deployment, and live verification, `feature/next-generation-portfolio` was deleted locally and remotely. |
| Remaining CI note | GitHub Actions emitted a non-blocking warning that several pinned actions are forced onto Node 24 because Node 20 is deprecated. All jobs succeeded. |

Live browser screenshots and Lighthouse reports are local artifacts outside Git:

- `C:\Users\foize\AppData\Local\Temp\portfolio-live-desktop-dark.png`
- `C:\Users\foize\AppData\Local\Temp\portfolio-live-mobile-dark.png`
- `C:\Users\foize\AppData\Local\Temp\portfolio-live-lighthouse-desktop.json`
- `C:\Users\foize\AppData\Local\Temp\portfolio-live-lighthouse-mobile.json`

**Release status: deployed and live-verified.** Historical Git-object exposure remains the principal privacy issue; the current public site returns 404 for the obsolete CV URL.

## Acceptance and remaining work

The portfolio is released on `main` and live-verified. Any further remediation of public Git history or cached copies requires a separate owner decision; no history rewriting was performed.

Run locally with:

```sh
npm ci
npm run dev
```

The app opens at `http://localhost:5173/CV/`. For production-like verification, run `npm run build`, then `npm test` or `npm run preview`.
