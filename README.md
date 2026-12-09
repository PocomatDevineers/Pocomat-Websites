# Pocomat complete website

Editable React + TypeScript reconstruction of the public Pocomat website, inspected on 9 December 2026. Includes the group landing page, Computer Academy, Abroad Study and Pocomat Devineers: **51 public pages plus six Devineers service detail views**.

The root contains three standalone apps: `website/`, `admin/`, and `server/`. The project includes three separate OTP admin dashboards at `/admin-ca`, `/admin-as`, and `/admin-pd`. See `docs/ADMIN.md` for setup.

The frontend preserves the inspected page structure, original published CSS, SVG icons, image crops and responsive layouts. It is reconstructed source code; the lost development repository and original database have not been recovered.

## Run on your Mac

Use Node.js 22.13 or later. Extract this ZIP into a **fresh folder** and stop your previous project server. Open a terminal inside `pocomat-complete`, then run:

```bash
npm install
npm run dev
```

Open **http://127.0.0.1:5173/** for the website or **http://127.0.0.1:5174/admin-ca/login** for admin. The root page contains all three section cards. `npm install` installs both the website and API dependencies, including Vite. The launcher resolves Vite directly through Node. If your npm settings disable installation scripts, run `npm run install:all` once.

## Admin setup

Run once after installation:

```bash
npm run admin:setup
```

Enter your email and choose `academy`, `study`, `devineers`, or `all`. Then run `npm run dev` and open:

| Section | Login route |
| --- | --- |
| Computer Academy | `/admin-ca/login` |
| Abroad Study | `/admin-as/login` |
| Pocomat Devineers | `/admin-pd/login` |

The admin has its own `package.json`, source, stylesheet, public assets, development server and production build. `npm run dev` starts all three apps. To run them in separate terminals:

```bash
npm run dev:server
npm run dev:website
npm run dev:admin
```

The three login routes also work through port 5173, which forwards them to the standalone admin server. Production serves both builds from the API server on port 4000.

Click **Send OTP**. Without SMTP configuration, development codes appear only in the server terminal. To receive codes by email, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, and `SMTP_FROM` in `server/.env`, then restart. Production requires SMTP. No default admin email or password is shipped.

Each dashboard manages only its own section. It includes requests, page content, news, testimonials and media. Academy and Abroad Study include downloads; Devineers includes team and portfolio; Academy includes certificate records. The page editor covers all 51 public pages and six service detail views, including text, images, backgrounds, links and page titles. The group landing belongs to Devineers admin.

## Production

```bash
npm run build
npm start
```

Open **http://127.0.0.1:4000/**. The archive includes the built website and compiled API. Direct visits to all public routes are supported.

## Canonical URLs

All 51 pages have a unique canonical URL under `https://pocomat.com`. Tracking queries, service-view queries, fragments, duplicate letter case and trailing slashes are excluded from the canonical URL. Client-side navigation updates the tag without creating duplicates. Unknown routes return HTTP 404 with `noindex, follow` in production.

Canonical markup is present in the production HTML before JavaScript runs. The build also writes a separate HTML entry for every public route, `sitemap.xml`, and `robots.txt`.

| File | Purpose |
| --- | --- |
| `website/src/seo/PageMetadata.tsx` | Updates canonical URL and title during navigation |
| `website/src/seo/routes.json` | Registry of 51 public pages |
| `server/src/seo.ts` | Canonical and title in directly served HTML |
| `scripts/write-page-html.mjs` | Creates route HTML entries and sitemap |

When deploying under another domain, set both `SITE_URL` on the server and `VITE_SITE_URL` for the website build, then rebuild. The defaults intentionally point to Pocomat's public domain.

## Source folders

| Folder | Contents |
| --- | --- |
| `admin/src` | Three section-specific OTP admin dashboards |
| `website/src/content` | Public content publishing adapter |
| `website/src/Components/full` | Group, Academy and Abroad Study page components |
| `website/src/Components/pages` | Devineers pages |
| `website/src/Components/courses` | Devineers course detail pages |
| `website/src/Components/services` | Devineers service detail views |
| `website/src/Components/layout` | Separate section headers, menus and footers |
| `website/src/Components/Forms` | Shared local form handling |
| `website/src/Components/Sections` | FAQs and consultation pop-up |
| `website/src/Components/Common` | Shared buttons and original SVG icons |
| `website/src/styles/reference.css` | Preserved published stylesheet and landing-card hover rules |
| `website/public/assets/reference` | Bundled original image variants |
| `server/src` | Replacement API, validation and persistent storage |
| `reference-captures` | Inspected original markup and source assets |
| `docs` | Route inventory, validation and reconstruction notes |

Edit the JSX components for content changes. Existing utility classes are preserved; new utility names may require new CSS rules. `npm run reference:generate` regenerates the components from captures and overwrites manual page edits.

## Local forms and records

Contact, enrollment, quote, study eligibility and consultation forms save validated submissions to `server/data/requests.json`. They return a saved reference and preserve input on failure. No database installation is required. Submission forms do not send enquiry notifications or automatically decide study eligibility. Admin sign-in codes can be delivered by SMTP.

The original student database, accounts and credentials are not included. A new admin dashboard is included, using your locally registered email addresses. Certificate verification reports that records are unavailable until you add authoritative records through Academy admin or configure a certificate file. It never fabricates a successful verification.

To enable verification, set `CERTIFICATES_FILE` in `server/.env` to an absolute JSON file path. The JSON object must be keyed by uppercase certificate number; each record can contain `studentName`, `course`, `issuedAt`, and `certificateNumber`. Only those four public fields are returned. Missing records return a not-found result. Changes or revocations made in admin take precedence over an external certificate file.

Copy `server/.env.example` to `server/.env` for deployment settings. Use one server process and a persistent data path with the included file store. Optional request export: configure a private `ADMIN_TOKEN` and call `GET /api/admin/requests` with `Authorization: Bearer <token>`.

## Verification

```bash
npm test
```

The tests check page structure against the captured reference, routing, menus, FAQs, form validation and persistence, certificate handling, dependency portability and canonical URLs.

Open **http://127.0.0.1:5173/reference-compare.html** during development to compare all pages against the captures at 375, 768 and 1024 pixels. The reference pane is static; interactions belong in the rebuild. See `docs/VALIDATION.md` for measured results and limits.
