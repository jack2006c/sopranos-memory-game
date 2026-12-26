import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
  server: {
    proxy: {
      "/sopranos": {
        target: "https://sopranos.fandom.com",
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/sopranos/, ""),
      },
      "/wikia": {
        target: "https://static.wikia.nocookie.net",
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/wikia/, ""),
      },
    },
  },
});
