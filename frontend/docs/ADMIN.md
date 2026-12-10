# Admin dashboards

The admin panel is a standalone Vite app in `admin/` (port 5174 in development). It talks to the single backend in `../Pocomat-Backend` (port 5000), which stores everything in MongoDB. See `Pocomat-Backend/README.md` for the full list of endpoints and settings.

## First use

1. In `Pocomat-Backend`, copy `.env.example` to `.env` and fill in `MONGO_URI`, the SMTP settings and the Cloudinary settings.
2. In `frontend`, run `npm run install:all` (installs website, admin and backend).
3. Run `npm run admin:setup` and enter your email, name and section (`academy`, `study`, `devineers` or `all`). The first admin becomes the **super admin**, who can add other admins from the panel.
4. Run `npm run dev` (starts the backend, the website on 5173 and the admin on 5174).
5. Open a login page, click Send OTP and enter the 6-digit code from your email.

| Admin | Login | Dashboard |
| --- | --- | --- |
| Computer Academy | `/admin-ca/login` | `/admin-ca/dashboard` |
| Abroad Study | `/admin-as/login` | `/admin-as/dashboard` |
| Pocomat Devineers | `/admin-pd/login` | `/admin-pd/dashboard` |

Without SMTP settings in development, the code is printed in the backend terminal. In production, a missing SMTP setting is an error. Codes expire after five minutes, work once and allow five attempts. Resending needs 60 seconds. Sessions last eight hours.

## What you can manage

- **Overview:** new requests, pages, published entries, uploaded files, recent requests and a section backup.
- **Requests:** every form submission for your section (enrollments, contact messages, quotes, eligibility applications and seat bookings). Enrollments can be **accepted** (this creates a student record) or **rejected** (deleted automatically after 24 hours). Other requests can be marked read or new. Everything can be deleted or exported as CSV. Admins get an email for each new submission.
- **Page editor:** text, images, links and SEO titles of the designed pages.
- **Lists:** courses, services, team, portfolio, news, testimonials and downloads. Items can be drafts, published or archived. While a list has no published items, the website shows the original designed section.
- **Team photos (Devineers):** open **Team**. The first time, click **Copy current website team**. After that, open a member, click **Replace photo**, choose a JPG/PNG/WebP (up to 8 MB) and click **Save**. The website keeps its design; Cloudinary photos are cropped into the circle around the face. The old photo is deleted from Cloudinary unless something else uses it. **Remove photo** shows the member's initials instead.
- **Students and certificates (Academy):** student records and the certificate registry used by the public verification page. Revoked certificates show as revoked.
- **Media:** JPG, PNG, WebP or PDF up to 8 MB, uploaded to Cloudinary.
- **Admins (super admin only):** add admins, choose their sections, remove them (they are signed out straight away).
- **Activity:** the latest 200 changes for your section.

Each login only works for its own section, and the server checks this on every request.
