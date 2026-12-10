# Pocomat frontend

Two React + Vite + TypeScript apps that use the API in `../Pocomat-Backend`:

| Folder | What | Dev address |
| --- | --- | --- |
| `website/` | Public websites: Computer Academy, Abroad Study, Web Devineers | http://127.0.0.1:5173 |
| `admin/` | Admin panels (`/admin-ca`, `/admin-as`, `/admin-pd`) | http://127.0.0.1:5174 |

## Commands (run in this folder)

```bash
npm run install:all   # installs website, admin and ../Pocomat-Backend
npm run dev           # starts the API (5000), website (5173) and admin (5174)
npm test              # all tests: website, admin and backend
npm run build         # production build of the API, website and admin
npm start             # runs the built app (the API also serves both frontends)
npm run admin:setup   # add an admin email
```

Development servers send `/api` and `/uploads` to the API (change with `API_DEV_URL`).
For an API on another domain, build with `VITE_API_URL` (website) and `VITE_API_BASE` (admin).

More: `docs/ADMIN.md` (admin guide), `admin/README.md`, `../Pocomat-Backend/README.md` (endpoints and settings).
