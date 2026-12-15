# Pocomat Frontend (Next.js App Router)

Unified Next.js 15 (App Router + TypeScript) frontend for all three Pocomat websites (**Computer Academy**, **Abroad Study**, **Web Devineers**) and their **Admin Panels** (`/admin-ca`, `/admin-as`, `/admin-pd`), connected to the Node/Express API in `../Pocomat-Backend`.

## Commands (run in `frontend/`)

```bash
npm install           # install Next.js frontend dependencies
npm run dev           # starts Pocomat-Backend (5000) and Next.js (3000) together
npm run dev:next      # starts only Next.js on http://127.0.0.1:3000
npm run dev:server    # starts only Pocomat-Backend on http://127.0.0.1:5000
npm run build         # production Next.js build
npm run start         # start production Next.js server on http://127.0.0.1:3000
npm run typecheck     # TypeScript check
npm run admin:setup   # add or update an admin account
npm run test:backend  # run Pocomat-Backend test suite
```

## API Proxy & Environment Variables

`next.config.ts` rewrites `/api/*` and `/uploads/*` to `API_INTERNAL_URL` (default `http://127.0.0.1:5000`), keeping session cookies (`pocomat_admin`) and CSRF headers same-origin.

Optional env vars:
- `API_INTERNAL_URL` — backend origin for Next.js rewrites (default `http://127.0.0.1:5000`)
- `NEXT_PUBLIC_SITE_URL` — canonical site URL for SEO metadata (default `https://pocomat.com`)
- `NEXT_PUBLIC_API_URL` — override API base path if calling a separate domain directly (default `/api`)
