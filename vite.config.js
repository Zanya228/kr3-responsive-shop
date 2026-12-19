import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { cp } from "node:fs/promises";

const pages = [
  "index",
  "catalog",
  "product",
  "about",
  "contacts",
  "account",
  "favorites",
  "loyalty",
  "order",
  "search",
];
export default defineConfig({
  base: "./",
  publicDir: false,
  plugins: [
    react(),
    {
      name: "store-images",
      async closeBundle() {
        await cp("images", "dist/images", { recursive: true });
      },
    },
  ],
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [
          page,
          fileURLToPath(new URL(`./${page}.html`, import.meta.url)),
        ]),
      ),
    },
  },
});
