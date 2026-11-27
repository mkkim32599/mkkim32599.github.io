import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the same build works on a user page
// (username.github.io) and on a project page (username.github.io/repo).
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    port: Number(process.env.PORT) || 5173,
  },
});
