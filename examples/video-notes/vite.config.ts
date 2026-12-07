import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Resolve the library to source for HMR while developing inside this repo.
      // (When you copy this example out, drop these aliases — the published
      //  `spatialboard` package resolves on its own.)
      "spatialboard/style.css": resolve(import.meta.dirname, "../../src/styles/index.css"),
      spatialboard: resolve(import.meta.dirname, "../../src/index.ts"),
    },
  },
});
