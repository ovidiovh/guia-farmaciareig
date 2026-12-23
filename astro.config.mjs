import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://guia.farmaciareig.net",
  base: "/",
  trailingSlash: "always",
  output: "static",
  compressHTML: true,
  build: {
    format: "directory",
  },
});
