# SEO, AEO ve GEO Sürüm 2.0 — Teslim ve Kabul Raporu

* **Sözleşme:** `SEO_AEO_GEO_v2.0_2026-12-07` ([SEO_AEO_GEO.md](../SEO_AEO_GEO.md))
* **Kanonik Alan Adı:** `https://yesilaymutfak.com`
* **Önizleme Kabul Çalıştırma Kimliği (`run_id`):** `6679eb595b55` (`2026-12-07T19:25:28+00:00`)
* **Önizleme Durumu (`./dist`):** **`TEST_VERIFIED`** (`preview_verified: true`)
* **Canlı Durum (`https://yesilaymutfak.com`):** **`verified_score: null`** (`LIVE_VERIFIED` henüz üretilmedi — canlı yayın, işletme/platform erişimleri ve harici `--trusted-key` doğrulaması gerektirir)

---

## 1. Kapsam Denklemleri ve Şablon × Dil Matrisi (`preview` / `./dist`)

* **Bağımsız URL Envanteri (`E`):** `32` indekslenen kanonik URL (`.seo-rapor/envanter.csv` & `.seo-rapor/beklenen-kanonik.csv`)
* **Site Haritası (`S`):** `32` URL (`dist/sitemap.xml`)
* **HTTP 200 & Kanonik Eşleşen (`H`):** `32` URL (`32/32` kök sayfadan iç bağlantıyla erişilebilir; yetim sayfa yok)
* **Küme Farkları:** $E - S = \emptyset$, $S - E = \emptyset$, $E - H = \emptyset$
* **Kalıp Dışı / Hariç URL Sınıfları (`.seo-rapor/envanter.csv`):** 8 adet `301` yönlendirme ucu (`/banyo-tadilati/`, `/ev-tadilati/`, `/hazir-mutfak/`, `/mutfak-dolabi/`, `/mutfak-dolabi-fiyatlari/`, `/mutfak-tadilati/`, `/anahtar-teslim-tadilat/`, `/projelendirme.html`), 2 adet `noindex` sayfa (`/404.html`, `/kvkk-aydinlatma-metni/`), 1 adet özel API ucu (`/api/lead-projelendirme`) ve 1 adet UTM izleme kalıbı (`/*?utm_*`).

| Şablon (`template`) | Dil (`locale`) | Beklenen (`expected`) | Sitemap (`in_sitemap`) | HTTP 200 (`http_passed`) | Navigasyon Erişimi (`nav_reachable`) | Tarayıcı Testi (`browser_tested`) | Eksik (`missing`) |
|---|---:|---:|---:|---:|---:|---:|---:|
| `home` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| `about_article` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| `b2b_commercial` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| `collection_catalog` | `tr` | 12 | 12 | 12 | 12 | 12 | 0 |
| `contact` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| `local_district` | `tr` | 8 | 8 | 8 | 8 | 8 | 0 |
| `pricing_guide` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| `service_page` | `tr` | 6 | 6 | 6 | 6 | 6 | 0 |
| `service_triage` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| **Toplam** | **`tr`** | **32** | **32** | **32** | **32** | **32** | **0** |

---

## 2. Sürüm 2.0 Kapsamında Yapılan Mimari Değişiklikler

1. **Yapay Şişirme ve Yanıltıcı Puanların Kaldırılması (`scripts/apex-postprocess.mjs`, `seo_enforcer.py`, `src/seo/schema-builder.ts`, `src/components/Footer.astro`):**
   * Eski post-işlemcideki her sayfaya zorla enjekte edilen sentetik hesaplayıcılar, yapay cevap kapsülleri, sahte tablolar, İçindekiler (`TOC`) şeritleri ve sahte `Dataset` düğümleri kaldırıldı.
   * Hizmet sayfaları `['WebPage', 'ItemPage']` + `Service` rolüne sabitlendi; fiyatsız sayfalara `Product` veya doğrulanmamış `aggregateRating` eklenmiyor.
   * `Footer.astro` içindeki yinelenen `data-backlink-magnet` alt bağlantısı ve `Layout.astro` içindeki tüm sayfaları kapsayan `/*` `speculationrules` prerender kaldırıldı.
   * `seo_enforcer.py`, `--skip-browser` modunda asla `100/100` üretmeyecek ve mevcut `.git/hooks/pre-commit` kancasını ezmeyecek şekilde güncellendi; `ModelSlider.astro` görsel `alt` metinleri `<= 122` karaktere sadeleştirildi; `tasarimlar/index.astro` kart görselleri LCP dışında `loading="lazy"` yapıldı ve `<head>` LCP `preload` etiketi sayfadaki gerçek ilk içerik görseliyle hizalandı.
2. **Gerçek İçerik Tarihli Derleme Çıktıları (`scripts/build-seo-outputs.mjs`, `astro.config.mjs`, `src/seo/registry.ts`):**
   * `sitemap.xml` yalnızca indekslenen 32 kanonik URL'yi ve sayfa içi gerçek `<time datetime="YYYY-MM-DD">` tarihini kullanır; derleme anı (`new Date()`) sahte `lastmod` üretimi kaldırıldı.
   * `robots.txt` arama/atıf botları (`Googlebot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot` vb.) ile model eğitim botları (`GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`, `Applebot-Extended`) politikasını ayırır.
   * `feed.xml` (Atom 1.0), `/llms.txt`, `/llms-full.txt`, sayfa bazlı `index.md` ikizleri ve `/.well-known/security.txt` tek kaynak üzerinden üretilir.
3. **K04 İç Bağlantı & K12 İletişim Doğruluğu (`src/pages/index.astro`, `public/offline.html`, `public/llms.txt`):**
   * Ana sayfadaki `301` yönlendirmesine giden iki iç bağlantı doğrudan kanonik hedeflere (`/izmir-banyo-yenileme-seramik/`, `/izmir-mutfak-dolabi-imalati/`) çevrildi.
   * Eski yerel sabit hat (`0232 441 10 60`) kalıntıları temizlendi; merkez hat `+905324261788` (`0532 426 17 88`) ve `/projelendirme/` kurumsal B2B hattı `+905446348344` olarak yapılandırıldı.
4. **K13 PII-siz Ölçüm ve Sunucu Doğrulamalı Lead Kaydı (`src/layouts/Layout.astro`, `public/assets/lead-form.js`, `src/components/Header.astro`, `src/components/WhatsAppInquiryForm.astro`):**
   * `lead-form.js` içinde başarısız API çağrısında sahte `generate_lead` gönderimi kaldırıldı (`lead_submit_unavailable` tetiklenir; yalnızca sunucu `response.ok && body.accepted === true && !body.duplicate` döndüğünde PII-siz `generate_lead` üretilir).
   * Tüm WhatsApp (`whatsapp_click`), telefon (`phone_click`) ve e-posta (`email_click`) tıklamaları tekil `window.__ymEmitEvent` katmanı üzerinden ad/telefon/e-posta/mesaj/IP verisi olmadan ölçülür.
5. **Barındırma Önbellek Başlıkları ve Doğrulama Motoru (`firebase.json`, `_headers`, `public/_headers`, `seo-uygulama/`):**
   * `firebase.json` içine `/` ve `**/` HTML önbellek kuralları (`must-revalidate`) eklendi (canlı ortam henüz güncellenmediği için canlı `/` hâlâ `max-age=3600` döndürmektedir).
   * `seo-uygulama/site_kabul.py` (K01–K16, 32 alt kontrol, `E`/`S`/`H` mutabakatı, mobil/masaüstü Headless Chromium E2E, OpenSSL imza doğrulaması, `$100,000` K16 ekonomi modeli) ve `seo-uygulama/test_site_kabul.py` oluşturuldu.

---

## 3. Değiştirilen ve Eklenen Dosyalar

* **SEO / Derleme / Şema & Şablonlar:** `astro.config.mjs`, `scripts/apex-postprocess.mjs`, `scripts/build-seo-outputs.mjs`, `src/seo/registry.ts`, `src/seo/schema-builder.ts`, `src/layouts/Layout.astro`, `src/components/Footer.astro`, `src/components/Header.astro`, `src/components/ModelSlider.astro`, `src/components/WhatsAppInquiryForm.astro`, `src/pages/index.astro`, `src/pages/tasarimlar/index.astro`
* **Statik / Barındırma / İstemci Betikleri:** `public/assets/lead-form.js`, `public/llms.txt`, `public/offline.html`, `public/robots.txt`, `public/_headers`, `_headers`, `firebase.json`
* **Doğrulama, Kabul ve CI:** `package.json`, `verify_seo.py`, `seo_enforcer.py`, `seo-uygulama/site_kabul.py`, `seo-uygulama/test_site_kabul.py`, `tests/dist-acceptance.test.mjs`, `tests/live-smoke.mjs`, `.github/workflows/seo-omega-gate.yml`
* **Sözleşme, Kural ve Raporlama (Derleme `dist/` dışında):** `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `.agent/rules/00-real-seo-contract.md`, `.agents/rules/00-real-seo-contract.md`, `.agents/skills/real-seo-omega/SKILL.md`, `.agents/workflows/seo-100-uygula.md`, `.cursor/rules/00-real-seo-contract.mdc`, `.github/copilot-instructions.md`, `.seo-rapor/*`

---

## 4. Önizleme Kabul Testi Sonuçları ve Kanıtlar

| Kontrol Komutu | Kapsam | Sonuç | Kanıt Dosyası |
|---|---|---|---|
| `npm run test:unit` | K15 hata enjeksiyonu & K16 ekonomi birim testleri (`seo-uygulama/test_site_kabul.py`) | **4/4 OK** | `.seo-rapor/kanit/fast_gates.log` |
| `npm run build` | Astro SSG + `build-seo-outputs.mjs` + `apex-postprocess.mjs` | **0 hata** | `.seo-rapor/kanit/fast_gates.log` |
| `npm run test:acceptance` | `dist-acceptance` (11), `buca-servis-pricing` (6), `lead` (9), `worker-api` (6) | **32/32 PASS** | `.seo-rapor/kanit/fast_gates.log` |
| `npm run verify:seo` | 10 kapılı statik & şema doğrulaması (`Gate S1..S10`) | **10/10 PASS (0 hata)** | `.seo-rapor/kanit/fast_gates.log` |
| `npm run audit:apex` | 100 kapı statik + Chromium (`playwright-chromium`, 32 sayfa) | **100/100 (0 ihlal)** | `.seo-rapor/kanit/audit_apex_preview.log` |
| `npm run test:seo` | K01–K16 (`E=S=H=32`, mobil 390×844 & masaüstü 1440×900, 3 E2E akışı) | **`TEST_VERIFIED` (`verified_score=null`)** | `.seo-rapor/kabul.json`, `.seo-rapor/kabul.csv`, `.seo-rapor/kanit/izler/browser_metrics.json` |
| Canlı taban gözlemi (`curl`/Node) | `https://yesilaymutfak.com` (deploy öncesi mevcut canlı durum) | **`live-smoke` 8/8 PASS**; canlı `/` hâlâ eski `max-age=3600` başlığıyla yayında | `.seo-rapor/kanit/release_before_live.json`, `.seo-rapor/kanit/live_smoke_before.log` |

---

## 5. Açık İşler, Eksik Erişimler ve Canlı Geçiş Koşulları (`LIVE_VERIFIED` için)

Aşağıdaki dış bağımlılıklar ve işletme verileri sağlanıp canlı yayın yapılmadan `LIVE_VERIFIED` raporu ve `100` canlı doğrulama puanı üretilmez:

1. **Canlı Dağıtım (Kullanıcı Onayı Gerektirir):** Firebase Hosting (`firebase deploy --only hosting`) ile yeni `dist/` ve `firebase.json` önbellek kurallarının (`/` ve `**/` için `must-revalidate`) yayına alınması, ardından `node scripts/notify-indexnow.cjs` bildirimlerinin çalıştırılması.
2. **Harici Anahtar ile Canlı Kabul Testi (`K14-B`, `K15-A`):** Canlı dağıtım sonrası `--mode live --base-url https://yesilaymutfak.com --release-id <git-tag> --evidence ... --trusted-key <ci-public.pem>` komutuyla dışarıdan doğrulanabilir imzalı kanıt üretilmesi.
3. **Platform Erişimleri (`K08-B`, `K10-B`, `K12-B`, `K14-A`):** Google Search Console (sorgu gözlemi ve mülk ayarları), Bing Webmaster Tools, GA4 (`G-4BK4ZYZ9ET` canlı etkinlik ve PII-siz dönüşüm teyidi) ve Google Business Profile panel erişimleri.
4. **İşletme Teyidi ve K16 Ek Net Katkı Verileri (`K12-B`, `K16-A`, `K16-B`):** `/projelendirme/` B2B hattı (`+905446348344`) için sahip/işletme teyidi ile `.seo-rapor/proje.json` `economicsInputs` alanları (`annualUniqueDemand`, `reachableVisitShare`, `baselineRelevantVisits`, `qualifiedLeadRate`, `closeRate`, `contributionPerSale`, `extraProgramCost`, `extraSalesCapacity`) için gerçek muhasebe/CRM verileri (`VERİ BEKLENİYOR`).
5. **Canlı 28 Günlük Saha CrUX Verisi (`K11-B`):** Laboratuvar tarayıcı ölçümleri geçmiştir; gerçek kullanıcı CrUX verisi canlı yayın sonrası 28 günlük pencereden izlenmelidir.

---

## 6. Geri Alma (Rollback) Planı

* **Kod / Yapılandırma Geri Alması:** İlgili değişiklikler izole çalışma ağacındadır; gerekirse `git checkout -- <dosya>` veya ilgili commit'in `git revert` işlemi ile eski duruma dönülür ve `npm run build` yeniden alınır.
* **Canlı Barındırma Geri Alması:** Canlı yayın sonrası beklenmedik bir durum oluşursa `firebase hosting:clone` / Firebase Console Hosting Release History üzerinden bir önceki sürüme tek tıkla rollback yapılır ve `python3 seo-uygulama/site_kabul.py --mode live ...` ile doğrulanır.
