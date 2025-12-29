import { defineConfig } from "vite";
import nunjucks from "nunjucks";
import fs from "fs";
import path from "path";

export default defineConfig({
  server: {
    port: 3000
  },
  plugins: [
    {
      name: "nunjucks",
      transformIndexHtml() {
        const env = nunjucks.configure("src/templates", { autoescape: true });

        return env.render("index.njk");
      }
    }
  ]
});
