import { defineConfig } from "vite";

// Build web satu basis: frontend yang sama dengan Android.
// Server Node + shim Tauri menyusul Tahap 3 (lihat web/README.md);
// build ini membuktikan frontend web terkompilasi dengan tema v2.
export default defineConfig({
  base: "./",
  build: { outDir: "dist-web" },
});
