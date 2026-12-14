import { defineConfig } from "vite";

export default defineConfig({
  base: "/",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: "index.html",
        services: "services.html",
        about: "about.html",
        contact: "contact.html"
      }
    }
  }
});