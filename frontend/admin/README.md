# Pocomat admin app

Standalone React + TypeScript admin frontend. The API is the backend in `../../Pocomat-Backend`.

From `frontend`, `npm run install:all` installs the website, the admin and the backend, and `npm run dev` starts all three. Register an admin email once with `npm run admin:setup`.

To run them in separate terminals:

```bash
npm --prefix ../Pocomat-Backend run dev   # API on http://127.0.0.1:5000
npm --prefix website run dev              # website on http://127.0.0.1:5173
npm --prefix admin run dev                # admin on http://127.0.0.1:5174
```

Login routes are `/admin-ca/login`, `/admin-as/login` and `/admin-pd/login`. The website development server on port 5173 also forwards those routes to this app. Both dev servers forward `/api` and `/uploads` to the backend (change the target with `API_DEV_URL`).

Files:

- `src/AdminApp.tsx`: menu, overview, requests inbox, page editor, media, activity and admin accounts
- `src/ResourceEditor.tsx`: one editor for every list (courses, news, team, certificates, ...)
- `src/resources.ts`: the fields of each list and the API endpoint it uses
- `src/AdminLogin.tsx`: OTP login screen
- `src/api.ts`: `adminApi` (`/api/admin/...`) and `dataApi` (`/api/<resource>`), both sending the CSRF token

For an API on another domain, set `VITE_API_BASE` (for example `https://api.pocomat.com/api`) when building.
