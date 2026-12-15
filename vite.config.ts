import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { existsSync } from "node:fs";
const cv = "/resume/Shivshekhar_Patel.pdf";
export default defineConfig({
  plugins: [react(), tailwind()],
  define: { __CV__: JSON.stringify(existsSync("public" + cv) ? cv : "") },
});
