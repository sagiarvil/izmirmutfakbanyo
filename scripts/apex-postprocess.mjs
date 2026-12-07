import fs from "node:fs";
import path from "node:path";

/**
 * SEO_AEO_GEO v2.0 — Clean Astro Build-Time HTML & Image Normalizer
 * Zero external dependencies. Zero synthetic text/widget/table bloat.
 * Preserves native template design while ensuring:
 *   1. Deterministic lowercase ASCII id anchors on <h2> headings lacking one.
 *   2. Real disk width/height, responsive srcset/sizes, and proper fetchpriority/lazy loading on images.
 *   3. Non-clobbering LCP <link rel="preload" as="image"> fallback when missing.
 */

const TR_MAP = {
  "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u",
  "Ç": "c", "Ğ": "g", "İ": "i", "Ö": "o", "Ş": "s", "Ü": "u",
};

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const IMG_DIM_CACHE = new Map();

function readImageDimensionsSync(filePath) {
  if (IMG_DIM_CACHE.has(filePath)) return IMG_DIM_CACHE.get(filePath);
  let dims = null;
  try {
    const fd = fs.openSync(filePath, "r");
    const buf = Buffer.alloc(65536);
    const bytesRead = fs.readSync(fd, buf, 0, buf.length, 0);
    fs.closeSync(fd);
    const b = buf.subarray(0, bytesRead);

    if (b.length >= 24 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) {
      dims = { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    } else if (b.length >= 30 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
      const chunk = b.toString("ascii", 12, 16);
      if (chunk === "VP8X" && b.length >= 30) {
        const w = 1 + (b[24] | (b[25] << 8) | (b[26] << 16));
        const h = 1 + (b[27] | (b[28] << 8) | (b[29] << 16));
        dims = { width: w, height: h };
      } else if (chunk === "VP8 " && b.length >= 30 && b[23] === 0x9d && b[24] === 0x01 && b[25] === 0x2a) {
        const w = b.readUInt16LE(26) & 0x3fff;
        const h = b.readUInt16LE(28) & 0x3fff;
        dims = { width: w, height: h };
      } else if (chunk === "VP8L" && b.length >= 25 && b[20] === 0x2f) {
        const bits = b.readUInt32LE(21);
        const w = (bits & 0x3fff) + 1;
        const h = ((bits >> 14) & 0x3fff) + 1;
        dims = { width: w, height: h };
      }
    } else if (b.length >= 4 && b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i + 9 < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const marker = b[i + 1];
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
          dims = { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
          break;
        }
        if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
          i += 2;
          continue;
        }
        const segLen = b.readUInt16BE(i + 2);
        if (segLen < 2) break;
        i += 2 + segLen;
      }
    }
  } catch {
    dims = null;
  }
  IMG_DIM_CACHE.set(filePath, dims);
  return dims;
}

function getPublicImageDims(srcUrl) {
  if (!srcUrl || /^https?:\/\//i.test(srcUrl) || srcUrl.startsWith("data:")) return null;
  const clean = srcUrl.split("?")[0].split("#")[0].replace(/^\/+/, "");
  const candidate = path.join(PUBLIC_DIR, clean);
  if (fs.existsSync(candidate)) {
    return readImageDimensionsSync(candidate);
  }
  return null;
}

function toTurkishSlug(text) {
  return String(text || "")
    .replace(/[çğıöşüÇĞİÖŞÜ]/g, (ch) => TR_MAP[ch] || ch)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-")
    .slice(0, 60)
    .replace(/-+$/, "");
}

function decodeHtmlEntities(text) {
  return String(text || "")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function stripTags(html) {
  return decodeHtmlEntities(
    String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
  );
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function ensureH2Ids(mainHtml) {
  const used = new Set();
  for (const m of mainHtml.matchAll(/<h2\b[^>]*\bid=["']([^"']+)["']/gi)) {
    used.add(toTurkishSlug(m[1]));
  }

  return mainHtml.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi, (full, attrs, inner) => {
    if (/\bid=["'][^"']+["']/i.test(attrs)) return full;
    if (/\bx-text=/i.test(attrs) || /\bsr-only\b|\bkk-modal-title\b/i.test(attrs)) return full;
    const label = stripTags(inner);
    let slug = toTurkishSlug(label);
    if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) slug = "bolum";
    let unique = slug;
    let c = 2;
    while (used.has(unique)) {
      unique = `${slug}-${c++}`;
    }
    used.add(unique);
    return `<h2 id="${unique}"${attrs}>${inner}</h2>`;
  });
}

function normalizeImages(mainHtml) {
  let firstContentImgSrc = null;
  let imgIndex = 0;

  const updatedMain = mainHtml.replace(/<img\b([^>]*)>/gi, (full, attrs) => {
    let newAttrs = attrs;
    const srcMatch = newAttrs.match(/\bsrc=["']([^"']+)["']/i);
    let src = srcMatch ? srcMatch[1].trim() : "";
    if (!src) return full;

    if (src.startsWith("data:")) {
      const dataSrcMatch = newAttrs.match(/\bdata-src=["']([^"']+)["']/i);
      if (dataSrcMatch && dataSrcMatch[1].trim()) {
        src = dataSrcMatch[1].trim();
        newAttrs = newAttrs.replace(/\bsrc=["'][^"']*["']/i, `src="${src}"`);
      } else {
        return full;
      }
    }

    const isLogo = /^\/(favicon|apple-touch-icon|logo|yesilay-mutfak-logo|emblem)/i.test(src) || /logo|emblem/i.test(attrs);
    const isDecorative = /aria-hidden=["']true["']|role=["']presentation["']/i.test(attrs);
    const isModalThumb = /\bid=["']kk-modal-thumb["']/i.test(attrs);

    if (!isLogo && !isDecorative && !isModalThumb && src && !src.startsWith("data:") && !src.endsWith(".svg")) {
      const altMatch = newAttrs.match(/\balt=["']([^"']*)["']/i);
      if (!altMatch || !decodeHtmlEntities(altMatch[1]).trim()) {
        const fallbackAlt = "Yeşilay Mutfak İzmir özel ölçü tasarım modeli";
        if (altMatch) {
          newAttrs = newAttrs.replace(/\balt=["'][^"']*["']/i, `alt="${escapeHtml(fallbackAlt)}"`);
        } else {
          newAttrs += ` alt="${escapeHtml(fallbackAlt)}"`;
        }
      }

      const diskDims = getPublicImageDims(src);
      const wMatch = newAttrs.match(/\bwidth=["']?(\d+)["']?/i);
      const hMatch = newAttrs.match(/\bheight=["']?(\d+)["']?/i);
      const realWidth = diskDims?.width || (wMatch ? Number(wMatch[1]) : 800);
      const realHeight = diskDims?.height || (hMatch ? Number(hMatch[1]) : 600);

      if (!wMatch) newAttrs += ` width="${realWidth}"`;
      if (!hMatch) newAttrs += ` height="${realHeight}"`;

      if (!/\bsrcset=/i.test(newAttrs) && src.startsWith("/")) {
        newAttrs += ` srcset="${src} ${realWidth}w"`;
      }
      if (!/\bsizes=/i.test(newAttrs) && src.startsWith("/")) {
        newAttrs += realWidth <= 600
          ? ` sizes="(max-width: 640px) 100vw, ${realWidth}px"`
          : ` sizes="(max-width: 768px) 100vw, ${Math.min(realWidth, 1200)}px"`;
      }

      if (imgIndex === 0) {
        firstContentImgSrc = src;
        newAttrs = newAttrs.replace(/\s*\bloading=["'][^"']*["']/gi, "");
        newAttrs = newAttrs.replace(/\s*\bfetchpriority=["'][^"']*["']/gi, "");
        newAttrs = newAttrs.replace(/\s*\bdecoding=["'][^"']*["']/gi, "");
        newAttrs += ` loading="eager" decoding="sync" fetchpriority="high"`;
      } else {
        newAttrs = newAttrs.replace(/\s*\bloading=["'][^"']*["']/gi, "");
        newAttrs = newAttrs.replace(/\s*\bfetchpriority=["'][^"']*["']/gi, "");
        newAttrs = newAttrs.replace(/\s*\bdecoding=["'][^"']*["']/gi, "");
        newAttrs += ` loading="lazy" decoding="async"`;
      }
      imgIndex++;
    }

    return `<img${newAttrs}>`;
  });

  return { mainHtml: updatedMain, firstContentImgSrc };
}

export function postProcessHtmlForApex(html) {
  if (/http-equiv=["']refresh["']/i.test(html)) return html;
  const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i);
  if (robotsMatch && /noindex/i.test(robotsMatch[1])) return html;

  const mainMatch = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i);
  if (!mainMatch) return html;

  let mainHtml = mainMatch[0];
  mainHtml = ensureH2Ids(mainHtml);

  const imgRes = normalizeImages(mainHtml);
  mainHtml = imgRes.mainHtml;

  let updatedHtml = html.replace(mainMatch[0], mainHtml);

  // Ensure <head> LCP image preload matches actual first content hero image
  if (imgRes.firstContentImgSrc) {
    const heroEsc = imgRes.firstContentImgSrc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const exactPreloadRe = new RegExp(`<link\\b[^>]*rel=["']preload["'][^>]*as=["']image["'][^>]*href=["']${heroEsc}["'][^>]*>`, "i");
    if (!exactPreloadRe.test(updatedHtml)) {
      const anyImgPreloadRe = /<link\b[^>]*rel=["']preload["'][^>]*as=["']image["'][^>]*>/i;
      const preloadTag = `<link rel="preload" as="image" href="${imgRes.firstContentImgSrc}" fetchpriority="high" />`;
      if (anyImgPreloadRe.test(updatedHtml)) {
        updatedHtml = updatedHtml.replace(anyImgPreloadRe, preloadTag);
      } else {
        updatedHtml = updatedHtml.replace(/<\/head>/i, `  ${preloadTag}\n</head>`);
      }
    }
  }

  return updatedHtml;
}
