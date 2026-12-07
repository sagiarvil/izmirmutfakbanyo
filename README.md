# Yeşilay Mutfak (`https://yesilaymutfak.com`)

Astro SSG + Firebase Hosting altyapısı ve [SEO_AEO_GEO.md](./SEO_AEO_GEO.md) (**Sürüm 2.0 · 7 Aralık 2026**) teknik sözleşmesi.

## Altyapı Özellikleri
- **Framework:** Astro 5.x (Static Site Generation — SSG)
- **Hosting / CDN:** Firebase Hosting (`yesilay-finans-kokpit` / target: `cem-yesilay`) + `/api/lead-projelendirme` Cloudflare Worker (`worker/`)
- **SEO / AEO / GEO Tek Kaynak:** `seo.config.json` + `src/seo/registry.ts` + `scripts/build-seo-outputs.mjs` (`sitemap.xml`, `robots.txt`, `feed.xml`, `/llms.txt`, `/llms-full.txt`, sayfa bazlı `index.md` ikizleri)
- **İletişim:** Merkez hat `+905324261788` (`0532 426 17 88`) · Ticari Projelendirme B2B (`/projelendirme/`) `+905446348344`

## Komutlar
```bash
# Yerel geliştirme sunucusu
npm run dev

# Statik üretim ve SEO derleme çıktıları (dist/)
npm run build

# Birim, kabul ve önizleme SEO testleri (TEST_VERIFIED)
npm run test:unit
npm run test:acceptance
npm run verify:seo
npm run test:seo
npm run audit:apex

# Canlı dağıtım (Firebase Hosting — yesilay-finans-kokpit)
npx firebase-tools@latest deploy --only hosting:cem-yesilay --project yesilay-finans-kokpit --non-interactive

# Canlı sonrası hızlı HTTP duman testi ve IndexNow bildirimi
node tests/live-smoke.mjs
node scripts/notify-indexnow.cjs
```
