import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://maxandrezils.github.io",
  base: "/resume",
  vite: {
    plugins: [tailwindcss()],
  },
});
