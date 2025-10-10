import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import eslint from "vite-plugin-eslint";
import path from "path";
//import { visualizer } from "rollup-plugin-visualizer";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    eslint(),
    //visualizer({ open: true, filename: "bundle-report.html" }),
  ],
  build: {
    target: "esnext", // This ensures the latest JS features are supported, including top-level await
    build: {
      chunkSizeWarningLimit: 1600,
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Ensure static files in the public directory are correctly served
  publicDir: "public",
});
