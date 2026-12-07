# AGENTS.md — Site Geneli SEO, AEO ve GEO Uygulama Sözleşmesi (Sürüm 2.0)

* **Ana Sözleşme:** [SEO_AEO_GEO.md](./SEO_AEO_GEO.md) (**Sürüm 2.0 · 7 Aralık 2026**)
* **Proje:** Yeşilay Mutfak (`https://yesilaymutfak.com`) — Astro SSG + Firebase Hosting + Cloudflare Worker (`worker/`)
* **Kabul Motoru:** `seo-uygulama/site_kabul.py` (K01–K16 × 2 alt kontrol = 32 alt kontrol, 7 aşama, gerçek HTTP + Headless Chromium)

## Zorunlu Mühendislik Kuralları

1. **Tek Kaynak ve Sıfır Halüsinasyon:** Marka adı, ticaret unvanı, adres, telefon (`+905324261788` merkez hat; `/projelendirme/` B2B proje hattı `+905446348344`), fiyat, stok, puan veya vaka kanıtı **yalnızca** proje verilerinden (`src/data/siteConfig.ts`, `seo.config.json`, `src/seo/registry.ts`) gelir; uydurma ticari bilgi veya sahte `aggregateRating` eklenmez.
2. **Yapay Şişirme Yasağı:** Google veya yapay zekâ botları için her sayfaya zorunlu cevap kapsülü, yapay mikro-hesaplayıcı, sahte `Dataset` şeması, sayfa sonu self-link (`data-backlink-magnet`), blanket `/*` `speculationrules` prerender veya sahte build tarihli `lastmod` eklenmez.
3. **K01–K16 Bütünlüğü:**
   - Bağımsız envanter (`.seo-rapor/envanter.csv`, `.seo-rapor/beklenen-kanonik.csv`) ve `sitemap.xml` için $E - S = \emptyset$, $S - E = \emptyset$, $E - H = \emptyset$ sağlanır.
   - İç bağlantılarda kırık adres ve 301 yönlendirmesine giden dahili link bulunmaz.
   - `robots.txt` arama/atıf botları ile model eğitim botlarını ayırır; `sitemap.xml` yalnızca indekslenen kanonik URL'leri ve gerçek içerik değişiklik tarihlerini taşır.
   - `K13`: WhatsApp (`whatsapp_click`), telefon (`phone_click`), e-posta (`email_click`) ve B2B form (`generate_lead`) ölçümlerinde **asla kişisel veri (ad, telefon, e-posta, mesaj metni) analitik/dataLayer içine yazılmaz**; başarısız form gönderiminde sahte `generate_lead` üretilmez.
4. **Dürüst Kabul Kapısı (`TEST_VERIFIED` vs `LIVE_VERIFIED`):**
   - Her kod/build değişikliği sonrasında şu komutları çalıştır:
     ```bash
     python3 -m unittest discover -s seo-uygulama -p 'test_*.py' -v
     npm run build
     npm run test:acceptance
     python3 verify_seo.py
     python3 seo-uygulama/site_kabul.py --write-inventory --project .seo-rapor/proje.json --expected .seo-rapor/beklenen-kanonik.csv --report .seo-rapor/kabul.json --mode preview --dist ./dist --trace-dir .seo-rapor/kanit/izler
     ```
   - Yerel/önizleme testi yalnızca `TEST_VERIFIED` üretir; canlı alan adı (`https://yesilaymutfak.com`), gerçek GSC/Bing/GA4/CRM kanıtları ve harici `--trusted-key` imzası olmadan `LIVE_VERIFIED` veya `verified_score=100` raporlanmaz.
