# Existing Portfolio Project Analysis

Analysis date: 2026-12-05 | Repository: https://github.com/mhrana007/CV | Live site: https://mhrana007.github.io/CV/
Scope: read-only review of the checked-out repository and public deployment. This report is the only intentional repository file change. No application code, dependencies, lockfiles, or deployment settings were changed.

## 1. Executive Summary

The portfolio is a working, static React CV site. The primary page presents the profile, skills, employment history, projects, education, contact links, and a download link to the official resume. Its GitHub Pages base path is configured correctly, and the public site serves the same current JavaScript bundle as the local build.

Two material issues deserve attention before a visual redesign: the 390px mobile rendering visibly clips the header and contact row horizontally, and an old resume PDF remains directly accessible from the public site. That old PDF contains personal and family fields. This report does not reproduce their values. The page's HTML title and social metadata also describe an older professional headline, and the GitHub Pages 404 page links to the domain root instead of the repository site.

Lint, TypeScript checking, and production build pass. There is no configured automated test command or test suite. The npm audit output reports vulnerabilities in the resolved dependency tree; the alerts include development-only packages and packages not used by the active route, so they require triage rather than being treated as confirmed exploitable paths in the deployed page.

Recommendation: targeted modernization, not a full redesign. Retain the content and one-page format, address the privacy exposure and mobile overflow first, then improve metadata, route handling, accessibility semantics, and dependency/code hygiene.

## 2. Repository and Technology

### Repository state

- Branch: main, tracking origin/main.
- Worktree before report creation: clean.
- Latest commit observed: 32d6b93, "update cv pdf experience".
- No AGENTS.md was found in the repository tree.
- GitHub Pages deployment is configured by .github/workflows/deploy.yml for pushes to main; the same workflow also declares pull_request events.

### Stack and versions

- React 18.3.1, TypeScript 5.9.2, Vite 5.4.19, React Router 6.30.1, Tailwind CSS 3.4.17, shadcn-style local UI components, Radix UI, and lucide-react 0.462.0.
- Local runtime used for checks: Node v26.1.0 and npm 11.13.0.
- package.json declares pnpm 8.10.0, but both package-lock.json and pnpm-lock.yaml are present. CI uses npm ci and Node 18, so the package-manager/runtime setup is not represented consistently.
- The app is deployed as a static site; there is no application server, database, API layer, or content-management system in this repository.

### Structure and architecture

- src/main.tsx mounts React and global CSS.
- src/App.tsx provides QueryClientProvider, TooltipProvider, Sonner toaster, and BrowserRouter with basename /CV. Routes are only / and a catch-all.
- src/pages/Index.tsx is the active CV page. It contains the CV data arrays, page layout, download handler, and all visible sections in one component file.
- src/components/ui contains a broad collection of generated UI primitives. The active page uses cards, badges, separators, and tabs; most other primitives are not used by the active route.
- src/index.css and tailwind.config.ts define shadcn-style design tokens and utilities. The active page mostly uses direct Tailwind color classes, and its themeClasses object is static styling rather than an actual theme system.
- src/pages/Index1.tsx, Index2.tsx, and Index_old.tsx are not imported by App.tsx. They are stale alternate implementations, not routes or reusable components.
- There is no centralized content model or CMS. Profile, skills, work history, projects, and education are hardcoded in Index.tsx as arrays/constants.

Strengths: the active page has a clear section hierarchy, content data is separated from repeated rendering within the same file, Radix Tabs provide keyboard-oriented tab behavior, and the site has a small number of runtime routes. The Vite base path and router basename agree with the GitHub Pages repository path.

Maintainability costs: the active view remains a large single file; legacy page variants retain stale content and behavior; the project name is still the template name "shadcnui"; the README describes old filenames and has limited maintenance guidance; and the package manager is ambiguous because two lockfiles are committed.

## 3. Feature Inventory

Status definitions follow the request: Fully Implemented, Partially Implemented, Missing, Implemented but Requires Improvement, or Not Applicable.

| Feature | Status | Evidence and notes |
|---|---|---|
| Profile header and professional headline | Fully Implemented | Name, current headline, photo, location, and contact links in src/pages/Index.tsx:230-323. |
| Site navigation | Missing | No navigation or section links exist in the active page. |
| About/profile summary | Fully Implemented | Professional Summary is present at src/pages/Index.tsx:326-333. |
| Career highlights | Partially Implemented | Responsibilities appear under roles, but there is no concise highlights/outcomes section or quantified impact. |
| Technical skills | Fully Implemented | Six tab groups at src/pages/Index.tsx:335-384. Skills in non-selected tabs require interaction to discover. |
| Professional experience | Fully Implemented | Four roles with dates and bullets at src/pages/Index.tsx:386-416. |
| Project showcase | Fully Implemented | Six project summaries and technology stacks at src/pages/Index.tsx:418-439. |
| Project case studies | Missing | No project detail routes, outcomes, constraints, architecture diagrams, or case-study narratives. |
| Education | Fully Implemented | Two degrees at src/pages/Index.tsx:441-464. No certification data is present in the current resume. |
| Resume download | Fully Implemented | Download PDF button links to the official file using Vite BASE_URL at src/pages/Index.tsx:221-228 and 312-319. There is no in-page preview. |
| Contact and social links | Fully Implemented | Email, telephone, GitHub, LinkedIn, and Facebook links at src/pages/Index.tsx:255-318 and 466-509. No contact form is present or required for this static site. |
| Light theme | Fully Implemented | The page renders a light palette. |
| Dark and system themes | Missing | Dark CSS variables and Tailwind class mode exist, but no theme provider/toggle or dark classes are active on the page. |
| Mobile navigation | Not Applicable / Missing | There is no section navigation to collapse. The page itself is intended to be responsive but has a visible mobile overflow issue. |
| Animations and micro-interactions | Partially Implemented | Tab state and hover transitions exist; no page transitions, reveal effects, or motion system is present. |
| Branded loading experience | Missing | No application loading screen or branded loader. |
| Command palette | Missing | No command palette in the active route. |
| Accessibility | Implemented but Requires Improvement | Profile image has alt text, social icon links have accessible labels, and Radix Tabs provide semantics. Landmark structure, skip navigation, mobile overflow, focus/keyboard review, and automated audit remain incomplete. |
| SEO and structured data | Implemented but Requires Improvement | Basic title, description, author, and Open Graph title/description exist, but they are stale and no canonical URL, social image, Twitter metadata, sitemap, or JSON-LD is configured. |
| API/database features | Not Applicable | The current portfolio is a static profile and needs no backend for its existing features. |

## 4. UI/UX Assessment

The first viewport establishes the person, role, portrait, contact options, and summary quickly. The restrained white/slate/cyan palette, readable type hierarchy, and consistent section spacing are easy to scan. Project descriptions and technology lists are useful, but the repeated bordered-card treatment looks like a generated resume template rather than a distinctive engineering portfolio. Work history is prominent; projects appear lower on the long page, and there is no navigation to jump to them.

Desktop screenshot: 1440 x 1000. The first viewport is balanced and readable. The mobile screenshot is 390 x 844. The profile/contact header is wider than the viewport and visibly clipped at the right edge; long contact text is a likely contributor. The screenshot is a viewport capture, not a full-page image.
Screenshots are outside the repository: C:\Users\foize\AppData\Local\Temp\cv-portfolio-audit\desktop.png and C:\Users\foize\AppData\Local\Temp\cv-portfolio-audit\mobile.png.

Responsive observations are based on these representative screenshots and source inspection. Tablet layout, browser zoom, keyboard-only navigation, and cross-browser rendering were not exercised. Color contrast was not measured with an automated tool, so no WCAG conformance claim is made.

Design readiness: the page is a good content base, but it does not yet meet the proposed premium portfolio pattern. There is no bento layout, centralized component-level design system, visible career timeline treatment, project case-study experience, theme selection, or distinctive loader. These are design options, not prerequisites for a credible one-page portfolio.

## 5. Professional Content and Resume Consistency

The current website content matches the current public resume at public/Mehedi_Hasan_CV.pdf: headline, summary, role history and dates, skill groups, six project topics, and two degrees align. The current resume reports the Xtroit role through September 2026; the page uses the same date. As of this analysis date, that role end date is in the past, so confirm it remains intentional when the resume is next revised. The site presents "Senior Full-Stack Engineer" as a professional headline and does not claim that the Xtroit role is ongoing.

The strongest content is the current AI chatbot work and breadth across cloud, full-stack, and enterprise systems. Project entries are still summaries rather than case studies, and the resume/site provide few measurable outcomes. Add metrics only when verified; do not infer users, scale, latency, savings, or business impact. The current contact options and downloadable PDF make the recruiter workflow clear.

Privacy finding (High): public/Mehedi_Hasan_CV_old.pdf is still deployed as a public static asset and returned HTTP 200. Text extraction confirms it contains personal/family fields, including date-of-birth and permanent-address categories. src/pages/Index_old.tsx also contains personal/family/address fields in committed source around lines 433-449. This audit intentionally omits the values. Review whether the old PDF and corresponding source content should remain public; removing a file from the current deployment would not by itself remove copies from public Git history or caches.

## 6. Code Quality and Technical Findings

| Priority | Finding | Evidence / effect |
|---|---|---|
| High | Mobile horizontal clipping | Headless Chrome screenshot at 390px visibly cuts off the profile/contact header at the right edge. This harms the first impression and can hide contact actions on phones. src/pages/Index.tsx:235-283. |
| High | Old resume exposes personal information | public/Mehedi_Hasan_CV_old.pdf returns HTTP 200 on GitHub Pages; the PDF and an unreachable source page contain personal/family fields. See privacy finding above. |
| High | Dependency audit reports vulnerable packages | npm audit --omit=dev returned 19 findings: 2 critical, 14 high, 3 moderate. It includes direct and transitive packages. npm explain shows cross-spawn is reached through ESLint/Tailwind development tooling; jsPDF remains a declared production dependency used only by unrouted legacy pages. Findings are not proof of an exploitable path in this static page. Triage against the actual lockfile and runtime before upgrading. |
| Medium | SEO metadata is stale | index.html:7-14 still identifies the site as "Sr. Software Engineer" with generic older CV copy. The deployed HTML uses the same title/description. |
| Medium | GitHub Pages 404 return link is wrong | src/pages/NotFound.tsx:15 links to /, which leaves the /CV/ repository path. It should return through the configured basename. |
| Medium | One component owns the whole page | src/pages/Index.tsx combines content, download behavior, styling, and rendering in a roughly 515-line component. This makes section-level changes and review harder as content grows. |
| Medium | Alternate pages and dependencies are stale | Index1.tsx, Index2.tsx, and Index_old.tsx are not routed. Old variants contain placeholder/obsolete content and PDF generation code. jspdf and html2canvas remain direct production dependencies although the active page only downloads the official PDF. |
| Medium | TypeScript is permissive | tsconfig.app.json and tsconfig.json disable strict checks and several unused-code checks. An explicit current type check passes, but strictness offers less protection than the file count suggests. |
| Medium | No automated regression suite | package.json has no test script, and no test/spec suite or browser automation setup was found. Responsive overflow and route base-path errors could regress unnoticed. |
| Low | Hero portrait is lazy-loaded | src/pages/Index.tsx:237-242 marks the above-the-fold portrait loading=lazy, which can delay a visible image and is counterproductive for a likely LCP asset. The image file is about 148 KB. |
| Low | Template/deployment setup has drift | package name remains shadcnui; README filenames do not match the current TypeScript structure; npm and pnpm lockfiles coexist; GitHub Actions uses Node 18 while local validation used Node 26. |
| Low | Pull requests also enter the deploy workflow | .github/workflows/deploy.yml triggers on pull_request and defines the Pages deploy job without an event guard. Separate PR build validation from publishing to avoid unnecessary or unintended deployment attempts. |

Other code observations: the page has no network data fetching, user input, or server-side behavior, which keeps the active attack surface small. External links use rel=noreferrer. There is no Error Boundary, but current sections do not depend on remote API calls. The global QueryClientProvider is present without query hooks in the active page. Several dependencies are template/UI support and should be checked against actual source use before removal.

## 7. Security, Accessibility, SEO, and Performance

### Security and privacy

- No API keys, .env configuration, backend, form submission, or user-generated content path was identified in the active app.
- Public professional contact links are intentional features. The obsolete PDF and old page source create a separate accidental-exposure risk because static public assets and repository source are directly accessible.
- Dependency audit findings need careful triage. Some are in build/lint tooling; some packages are present but not in the active route. No dependency updates were made.
- GitHub Actions uses version tags for third-party actions and broad workflow permissions for both push and pull_request events. Consider least-privilege job permissions, a deploy event guard, and action-version maintenance.

### Accessibility

- Positive: descriptive portrait alt text, named social icon links, clear text on the download button, semantic headings, and Radix Tabs.
- Gaps: horizontal mobile clipping; no skip link or site navigation; active page lacks a main landmark; no explicit reduced-motion plan (there is little custom motion today); keyboard focus and screen-reader output were not manually tested; no axe or Lighthouse accessibility run.
- The Download PDF action is implemented as a button that creates and clicks an anchor. A direct link to the PDF would be simpler and more resilient without JavaScript, subject to preserving the desired download behavior.

### SEO and performance

- Stale document title and descriptions undermine search and link previews. The favicon references a third-party template host although public/favicon.svg exists locally.
- Missing: canonical URL, OG URL/image, Twitter card metadata, sitemap, and structured person/profile data.
- The production build emits one JavaScript bundle of 319.45 kB (102.30 kB gzip) and one CSS bundle of 65.16 kB (11.43 kB gzip). This is reasonable for a small site, though the active page needs only a modest subset of the template component/dependency set.
- The 148 KB portrait is not responsive or modern-format, and it is lazy-loaded in the first viewport. No font CDN is currently involved.
- No Lighthouse run or automated network waterfall was performed. HTML, JavaScript, CSS, PDF, portrait, favicon, and robots.txt returned HTTP 200 in direct checks.

## 8. Baseline Verification

| Check | Result | Evidence / limits |
|---|---|---|
| Git branch/status | Passed | main tracking origin/main; worktree clean before report creation. |
| ESLint | Passed | npm run lint. |
| TypeScript | Passed | npx tsc --noEmit -p tsconfig.app.json; the project does not define a typecheck script. |
| Production build | Passed | npm run build; Vite 5.4.19 produced 319.45 kB JS and 65.16 kB CSS before gzip. Browserslist data is stale by 17 months according to the build warning. |
| Automated tests | Not available | No test script or test/spec suite was found. |
| Local runtime | Passed | Vite served http://127.0.0.1:5173/CV/ with HTTP 200; headless Chrome rendered desktop and mobile screenshots. |
| Public runtime | Passed | https://mhrana007.github.io/CV/ returned HTTP 200. The deployed JS hash matches the local production build and contains current CV content. |
| Public asset checks | Passed / privacy concern | Current PDF, old PDF, portrait, favicon, and robots.txt all returned HTTP 200. The old PDF exposure is documented above. |
| Responsive check | Failed at 390px | Screenshot shows content clipped beyond the right edge. Desktop 1440px screenshot is readable. Tablet and additional mobile widths not checked. |
| Browser console and interaction checks | Not executed | The browser control connector was unavailable. Headless screenshots confirm rendering, but do not substitute for tab keyboard, console, or assistive-technology checks. |
| Accessibility audit | Not executed | No axe/Lighthouse run was available in the project scripts. |
| Dependency audit | Failed / findings reported | npm audit --omit=dev returned 19 findings: 2 critical, 14 high, 3 moderate. This is a package-tree result, not a verified exploit assessment. |

Screenshots were captured with installed headless Chrome and stored outside tracked files at the paths listed in the UI/UX section.

## 9. Next-Generation Gap Matrix

Complexity estimates: S = small, M = medium, L = large. Impact describes likely value for a recruiter viewing the site.

| Recommendation | Current condition and evidence | Proposed improvement | Priority | Complexity | Potential impact |
|---|---|---|---|---|---|
| KEEP: one-page CV structure and current content | Main profile, skills, roles, projects, education, contact, and official PDF are present and match the latest PDF. | Preserve the one-page content flow while polishing navigation and responsive behavior. | P1 | S | High; keeps the useful recruiter workflow. |
| IMPROVE: public privacy exposure | Old public PDF returns 200 and contains personal/family fields; legacy source includes similar fields. | Decide whether the old resume must remain public; remove or replace it in a future change and review public Git history/caches as a separate exposure. | P0 | S/M | High; reduces unnecessary personal information exposure. |
| IMPROVE: mobile layout | 390px screenshot visibly clips the header. | Let long contact text wrap/break, constrain child min-width, and test 320/360/390/768px widths. | P0 | S | High; restores mobile access to identity/contact. |
| IMPROVE: metadata and identity | index.html title/description and external favicon are stale. | Update page/share metadata, use local favicon, add canonical and social preview fields, and add JSON-LD only for verified public profile data. | P1 | S | High; improves search and shared links. |
| IMPROVE: image loading | Above-fold portrait is lazy-loaded and a single JPEG. | Eager/high-priority load the portrait; consider compressing and providing responsive formats. | P1 | S | Medium; improves perceived load and image delivery. |
| IMPROVE: error route | NotFound uses href=/ instead of the /CV/ base path. | Use router navigation or basename-aware destination and verify deployed deep paths. | P1 | S | Medium; keeps navigation within the Pages site. |
| REFACTOR: page ownership | Index.tsx owns data, behavior, and all sections; alternate pages are unused. | Move content into a typed data module and split clear sections; archive/delete obsolete variants only after confirming no external workflow depends on them. | P2 | M | Medium; makes future resume updates safer. |
| REFACTOR: dependencies and lockfiles | Broad template dependencies, stale PDF generation packages, and two lockfiles coexist. | Pick the established CI package manager, remove unused direct dependencies after import/build verification, and audit/update packages in a separate reviewed change. | P1/P2 | M | Medium/high; reduces maintenance and vulnerability surface. |
| REFACTOR: type safety and verification | TypeScript strict mode is disabled and no tests run automatically. | Enable stricter checks incrementally; add a small browser smoke test for root route, assets, mobile overflow, and 404 return behavior. | P2 | M | High; catches content/layout regressions. |
| ADD: section navigation and semantic landmarks | No active navigation, main landmark, or skip link. | Add a compact accessible section nav and main/section landmarks once target section order is settled. | P2 | S/M | Medium; helps keyboard and recruiter scanning. |
| ADD: project case studies | Current cards are summaries with stacks only. | Add case-study details only where verified: personal role, challenge, design decisions, constraints, and measurable result. | P3 | M/L | High if evidence is available; strengthens engineering credibility. |
| DEFER: bento redesign, command palette, loader, elaborate animation | None are needed to read or download this CV. | Reconsider only if the site grows into a broader portfolio with more projects/content. | P3 | M/L | Low/medium; polish without solving current highest-priority issues. |
| DEFER: dark/system themes | Dark tokens exist but no user-facing theme behavior. | Add only after a real theme system and contrast review are designed; do not treat dormant CSS variables as a shipped feature. | P3 | M | Medium; optional preference and comfort improvement. |
| REMOVE: legacy page prototypes and orphaned generator | Index1/Index2/Index_old are unrouted; older variants retain stale content and generator logic. | Remove obsolete variants and their exclusive dependencies after content retention/privacy decisions. | P2 | S/M | Medium; reduces confusion and audit surface. |

## 10. Prioritized Improvement Roadmap

1. P0 - Resolve exposure and mobile usability. Decide the fate of the old PDF and personal fields in old source; then correct mobile overflow and verify common widths.
2. P1 - Refresh document identity and delivery details. Update title/descriptions/social metadata, use the local favicon, eager-load the portrait, and repair the NotFound return path.
3. P1/P2 - Triage package findings. Confirm which audit alerts affect shipped code; remove stale active dependencies and choose one lockfile/package-manager workflow before applying reviewed upgrades.
4. P2 - Improve maintainability. Extract typed CV content, split the active page into focused sections, remove confirmed dead prototypes, and tighten TypeScript incrementally.
5. P2 - Add repeatable confidence checks. Add smoke coverage for GitHub Pages base path, primary assets/download, 404 navigation, and a mobile viewport. Follow with keyboard and automated accessibility review.
6. P3 - Add portfolio depth only when substantiated. Build project case studies from verified role/contribution/outcome evidence. Consider themes, bento composition, and a command palette only if they add useful navigation or differentiation.

## 11. Recommended Implementation Approach

Use incremental modernization. Keep the current React/Vite/TypeScript and GitHub Pages hosting. First handle the public old-resume exposure and the mobile header overflow; then correct metadata and the basename-sensitive 404 route. After that, clean up unrouted page variants and dependencies, improve page structure and type checks, and add project case studies only from confirmed facts. There is no technical or content-based reason to replace the application or perform a full redesign before these targeted fixes.

## 12. Known Limitations and Pending Verification

- Browser console logs, keyboard-only use, screen-reader behavior, tablet layout, multiple mobile widths, and cross-browser behavior were not tested.
- Lighthouse, axe, and a formal WCAG contrast audit were not run.
- The public source repository and Pages deployment expose committed public files; this review did not alter or purge Git history.
- npm audit reports are time-sensitive and depend on the current registry advisory database. They need a reviewed follow-up before choosing upgrades.
- The build warning notes Browserslist data is 17 months old. Updating it was out of scope.
- No project source or dependency changes were made as part of this analysis.
