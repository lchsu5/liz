import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: "/liz/",
  define: {
    "import.meta.env.VITE_RESUME_REVISION": JSON.stringify(
      createHash("sha256")
        .update(readFileSync(path.resolve(__dirname, "public/Elizabeth_Hsu_Resume.pdf")))
        .digest("hex"),
    ),
  },
  build: {
    rollupOptions: {
      input: [path.resolve(__dirname, "index.html"), path.resolve(__dirname, "resume/index.html")],
    },
  },
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
