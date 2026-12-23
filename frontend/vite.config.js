import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [".app.lhr.life"],
    proxy: {
      "/api": "http://127.0.0.1:5000",
      "/dish-images": "http://127.0.0.1:5000",
    },
  },
});
