import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  root: "./src",
  envDir: "../", // Especifica onde estão os arquivos .env
  plugins: [vue(), tailwindcss()],
  build: {
    outDir: "../dist",
    minify: false,
    emptyOutDir: true,
  },
});
