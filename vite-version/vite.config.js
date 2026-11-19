import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Документация: https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // base: "/", // при деплое в подпапку укажите её здесь, например "/ritual/"
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
