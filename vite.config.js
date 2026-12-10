import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Tailwind v4 runs as a Vite plugin: no tailwind.config.js needed.
// If you deploy to GitHub Pages under /repo-name/, add: base: "/repo-name/"
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
