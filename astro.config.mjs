import { postProcessHtmlForApex } from "./scripts/apex-postprocess.mjs";
import { generateSeoArtifacts } from "./scripts/build-seo-outputs.mjs";

import { defineConfig } from "astro/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE_ORIGIN = "https://yesilaymutfak.com";

function walkHtmlFiles(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtmlFiles(full, acc);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      acc.push(full);
    }
  }
  return acc;
}

function realSeoIntegration() {
  return {
    name: "real-seo-build-outputs",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const distDir = fileURLToPath(dir);
        const rootDir = path.resolve(distDir, "..");

        for (const stale of ["sitemap-index.xml", "sitemap-0.xml", "image-sitemap.xml"]) {
          const p = path.join(distDir, stale);
          if (fs.existsSync(p)) fs.unlinkSync(p);
        }

        const htmlFiles = walkHtmlFiles(distDir).sort();
        for (const htmlFile of htmlFiles) {
          const origHtml = fs.readFileSync(htmlFile, "utf-8");
          const nextHtml = postProcessHtmlForApex(origHtml);
          if (nextHtml !== origHtml) {
            fs.writeFileSync(htmlFile, nextHtml, "utf-8");
          }
        }

        const pageRecords = generateSeoArtifacts({ distDir, rootDir, siteOrigin: SITE_ORIGIN });
        console.log(`[SEO-BUILD] ${pageRecords.length} kanonik URL için sitemap.xml, robots.txt, feed.xml, llms.txt ve .md çıktıları üretildi.`);
      }
    }
  };
}

export default defineConfig({
  site: SITE_ORIGIN,
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory"
  },
  integrations: [realSeoIntegration()]
});
