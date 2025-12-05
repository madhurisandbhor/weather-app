import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  base: "/weather-app/",
  resolve: {
    alias: {
      src: path.resolve(__dirname, "./src"),
    },
  },
});
