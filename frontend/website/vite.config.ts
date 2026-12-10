import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  server: {
    proxy: {
      "/api": process.env.API_DEV_URL || "http://127.0.0.1:5000",
      "/uploads": process.env.API_DEV_URL || "http://127.0.0.1:5000",
      "/admin": {
        target:
          process.env.ADMIN_DEV_URL ||
          `http://127.0.0.1:${process.env.ADMIN_PORT || 5174}`,
        ws: true,
      },
    },
  },
  build: { outDir: "dist", sourcemap: false },
});
