import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  base: "/admin/",
  plugins: [
    react(),
    {
      name: "admin-route-entry",
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (
            /^\/admin-(ca|as|pd)(\/|$)/.test(req.url || "") ||
            req.url === "/admin" ||
            req.url === "/"
          )
            req.url = "/admin/";
          next();
        });
      },
    },
  ],
  server: {
    host: "127.0.0.1",
    port: Number(process.env.ADMIN_PORT || 5174),
    strictPort: true,
    proxy: {
      "/api": process.env.API_DEV_URL || "http://127.0.0.1:5000",
      "/uploads": process.env.API_DEV_URL || "http://127.0.0.1:5000",
    },
  },
  build: { outDir: "dist", sourcemap: false },
});
