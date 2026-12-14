import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Cache the rendering engine separately from the lab model and its controls.
          if (id.includes("/three/build/three.core.js")) return "three-core";
          if (id.includes("/node_modules/@phosphor-icons/")) return "icons";
          if (id.includes("/node_modules/framer-motion/") || id.includes("/node_modules/motion-")) return "motion";
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
