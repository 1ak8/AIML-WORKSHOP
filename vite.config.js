import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
// VITE_BASE is set to "/AIML-WORKSHOP/" by the GitHub Pages workflow.
// Vercel (and local dev) build with the default "/" base.
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react(), tailwindcss()],
});
