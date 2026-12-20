import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"

const isBuild = process.argv.includes("build")

// https://astro.build/config
export default defineConfig({
    site: "https://maxandrezils.github.io",
    base: isBuild ? "/resume" : "/",
    vite: {
        plugins: [tailwindcss()],
    },
})
