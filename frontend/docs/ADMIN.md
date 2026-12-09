# Admin dashboards

Admin is a standalone Vite app in the root `admin/` folder, alongside `website/` and `server/`. Its frontend source is in `admin/src`, its build is in `admin/dist`, and it runs on port 5174 during development. The backend and OTP configuration remain in `server/`.

The login follows the supplied Pocomat reference: branded logo, email field, Send OTP, dark/light switch, and matching card styles. The dashboard behind it is a new implementation; original accounts and private database records were not recovered.

## First use

1. Extract the updated ZIP into a fresh folder.
2. Run `npm install`.
3. Run `npm run admin:setup`; enter your email and select `academy`, `study`, `devineers`, or `all`.
4. Run `npm run dev`.
5. Open the appropriate login route on `http://127.0.0.1:5174` (also forwarded through port 5173), click Send OTP, and enter the code.

| Admin | Login | Dashboard |
| --- | --- | --- |
| Computer Academy | `/admin-ca/login` | `/admin-ca/dashboard` |
| Abroad Study | `/admin-as/login` | `/admin-as/dashboard` |
| Pocomat Devineers | `/admin-pd/login` | `/admin-pd/dashboard` |

In development without SMTP, the code appears in the server terminal, never in the API response. Codes expire after five minutes, work once, and allow five verification attempts. Resending requires 60 seconds. Sessions last eight hours and end on logout or loss of the assigned section permission.

## Email delivery

Copy `server/.env.example` to `server/.env`. Configure your provider's SMTP host, port, username, password and sender address. Port 465 uses implicit TLS; other configured ports require STARTTLS. Restart after changing settings. Production (`NODE_ENV=production`) refuses console delivery and needs a working SMTP configuration. Set `COOKIE_SECURE=true` when serving over HTTPS.

There is no shared default admin account. Repeat `npm run admin:setup` to register another address or change the section assignments for an existing address. Selecting a new assignment replaces that address's previous assignments. Run this command locally on the machine that owns the server data. The project includes no SMTP passwords.

## What you can manage

- **Overview:** request counts, page counts, recent enquiries, quick actions and a section backup.
- **Requests:** search, filter, inspect full form data, record private notes, change status, archive and export CSV.
- **Page editor:** text, styled heading fragments, images, backgrounds, links and SEO titles across the original public pages and six service views. Editing content preserves the page layout. Save to publish; Restore original removes that page's overrides.
- **News, downloads, testimonials:** create and edit entries, save drafts, publish, archive and restore the original captured list. Published entries appear on the relevant public pages without a rebuild.
- **Devineers team and portfolio:** manage members and projects with images, descriptions and project links.
- **Academy certificates:** add authoritative records and revoke or reactivate them. Changes affect the public certificate verifier. The original student records are not supplied.
- **Media:** files are public by their URLs, including assets attached to drafts. Upload assets intended for the public website. Upload JPG, PNG, WebP or PDF files up to 8 MB and reuse their URLs. SVG and executable uploads are not accepted.
- **Activity:** see the latest 200 recorded content changes for your section.

Changing a list switches that collection to its managed version; the original captured version remains available through Show original content. Page text overrides inside a managed list are ignored; edit those entries in their dedicated editor.

Each login is restricted on the server to its own section. Devineers also owns the shared group landing page. The three dashboards cannot read or edit each other's submissions or certificate registry. Multiple admins can be registered, and conflicting content saves are rejected until you reload the latest state.

## Persistent files

| File / folder | Contents |
| --- | --- |
| `server/data/admin.json` | Registered emails and section assignments |
| `server/data/content.json` | Content overrides, lists, certificates, media metadata and audit entries |
| `server/data/requests.json` | Form requests, statuses and private notes |
| `server/data/uploads` | Uploaded images and PDFs |
| `server/content/catalogue.json` | Editable field catalogue generated from the original captures |
| `server/content/seed.json` | Original published-list starting content |

Back up all of `server/data` in a private location. The dashboard JSON backup omits accounts and file bytes, so keep uploaded files separately. Deploy one Node server process with persistent storage; the included JSON stores and in-memory sessions are designed for that setup.

Optional environment variables `AUTH_FILE`, `CMS_FILE`, `DATA_FILE` and `MEDIA_DIR` change data locations. Never expose those files as website assets. API sessions use HttpOnly SameSite cookies and CSRF tokens. Rate limits apply to sign-in and public submissions.

If you change the JSX layout, run `npm run admin:catalogue` and review existing content overrides. Regenerating the reference components also regenerates the catalogue. Existing saved admin data is separate from generated source files.
