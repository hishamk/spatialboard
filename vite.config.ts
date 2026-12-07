import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      // Three entries: the main React board (`.`), the opt-in rich-text node
      // (`./blocknote`), and the headless engine (`./engine`). Rollup code-splits
      // shared code into `chunks/*`; the @blocknote/@mantine graph stays reachable
      // ONLY from `blocknote.js`, and `engine.js` pulls no React/CSS/font asset —
      // so each entry carries only the edges it needs.
      entry: {
        index: resolve(import.meta.dirname, "src/index.ts"),
        blocknote: resolve(import.meta.dirname, "src/blocknote.ts"),
        engine: resolve(import.meta.dirname, "src/engine.ts"),
      },
      formats: ["es"],
      cssFileName: "style",
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        /^@blocknote\//,
        /^@mantine\//,
        // The rich-text entry's link handling imports the editor core that
        // BlockNote itself runs on; bundling it would ship a second copy of
        // ProseMirror next to the host's.
        /^@tiptap\//,
        /^prosemirror-/,
      ],
      output: {
        chunkFileNames: "chunks/[name]-[hash].js",
      },
    },
    cssCodeSplit: false,
    // Vite lib mode inlines assets regardless of this limit — fonts stay
    // base64 even at the 4096 default. Explicit so the intent — bundled
    // fonts ride inside index.js — survives a Vite behavior change.
    assetsInlineLimit: 100_000,
  },
});
