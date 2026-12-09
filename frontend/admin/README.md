# Pocomat admin app

Standalone React + TypeScript admin frontend, separate from `website` and `server`.

From the project root, `npm install` installs all three apps and `npm run dev` starts them together. Register an admin email once with `npm run admin:setup`.

To run apps in separate terminals after installation:

```bash
npm --prefix server run dev
npm --prefix website run dev
npm --prefix admin run dev
```

Admin runs at **http://127.0.0.1:5174**. Login routes are `/admin-ca/login`, `/admin-as/login`, and `/admin-pd/login`. The website development server on port 5173 also forwards those routes to this app.

`npm run build` inside this folder builds only the admin. The root build compiles the API, website and admin. In production, the included server serves public pages and all three admin login routes on port 4000; admin assets live under `/admin/assets`.

`src/AdminApp.tsx` contains dashboard screens, `src/AdminLogin.tsx` contains the reference login design, and `src/api.ts` connects to the protected server endpoints. The backend, OTP configuration and persistent data remain in `../server`.
