import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { shareStore } from "./share-store";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/MIFA-DESIGNER/" : "/",
  plugins: [react(), tailwindcss(), shareStore(root)],
  server: { port: 3001, strictPort: true },
}));
