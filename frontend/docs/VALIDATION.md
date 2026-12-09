# Validation — 9 December 2026

- Production website and API build successfully.
- A fresh extraction passed `npm install`, `npm run build`, and development startup. Website, Vite client and API health endpoints returned HTTP 200.
- Initial public-only revision: 85 automated checks passed: 72 frontend, 11 API and two portable-dependency checks.
- 51 public pages plus six service detail views compared at 375, 768 and 1024 px widths: 171 scenarios and 5,397 measured content nodes.
- No measured differences greater than 0.15 CSS px in the final comparison. Compared headings, paragraphs, list items, controls and images, including their text, geometry, font size, weight, line height and color.
- The comparison uses original captured markup with its published CSS and identical bundled assets. Animation is paused. This is a layout comparison, not a claim that private backend data or original JavaScript source was recovered.
- A consultation request was submitted through the local browser preview and returned a saved reference. Verification without imported records returned an unavailable-records message.
- Desktop language dropdown navigation and canonical updates were checked in the browser. Automated interaction checks cover both section mobile menus, dropdowns, FAQ answers, syllabus navigation and forms.
- Canonical tags are unique on all new pages, update during navigation, strip query strings, and appear in the initially served production HTML. Direct requests including uppercase country aliases and service query strings are tested.
- See `whole-website-visual-checks.json` for the final measurements. Earlier Devineers-only measurements remain in `visual-checks.json`.

A matching public frontend cannot restore the original student database, accounts, email delivery or private administration. Those require original records or separately configured integrations.

## Admin revision

- 107 automated checks pass: 82 frontend, 23 API and two packaging checks.
- All three requested login routes render. The Computer Academy login was compared directly with the public original: seven measured elements matched in position, size, font, color and background. See `admin-login-comparison.json`.
- Public text and SEO-title overrides were checked through the live local browser. The temporary test override was removed afterward; the original public content is restored.
- Additional checks cover OTP expiry and replay, section permissions, CSRF, draft publishing, certificate revocation, safe uploads, request notes, backups and saved content.
- The original public layout comparisons remain applicable before content overrides are published. Admin dashboards are newly implemented; original accounts and private records were not recovered.

The admin revision also passed installation and production build from a fresh ZIP extraction. The admin setup command registered a temporary test address for all three sections with private file permissions. No test accounts or runtime records are included in the delivered ZIP.

## Separate admin app revision

The root now contains independent `admin`, `website` and `server` apps. Builds pass for all three. Validation covers 109 checks: 75 website, seven admin, 24 API and three portable-dependency checks. The three login routes and Back to site navigation were verified through the development proxy. Production routing serves distinct public and admin bundles with working admin assets.

The separate-folder ZIP passed a fresh root installation and all three builds. Development startup was checked for the API, website and standalone admin, including all three login routes both directly and through the website proxy.
