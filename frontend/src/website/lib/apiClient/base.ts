// Where the API lives. In development Vite forwards /api to the backend
// (see vite.config.ts). For a separately hosted website, set VITE_API_URL,
// for example https://api.pocomat.com/api
export const API_BASE: string = process.env.NEXT_PUBLIC_API_URL || "/api";
