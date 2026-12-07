---
name: real-seo-omega
description: Site geneli SEO, AEO ve GEO Sürüm 2.0 (SEO_AEO_GEO.md) referans uygulama rehberi. Sıfır şişirme, tek doğruluk kaynağı (src/seo/registry.ts & seo.config.json), PII-siz GA4 ölçümü ve gerçek tarayıcı kabulü için bu rehber esastır.
---

# REAL-SEO-2026 — Sürüm 2.0 Uygulama ve Kabul Rehberi

Bu proje için yetkili teknik şartname kök dizindeki `SEO_AEO_GEO.md` (**Sürüm 2.0 · 7 Aralık 2026**) ve `AGENTS.md` belgeleridir. Eski v6 şablonlarındaki zorunlu sayfa içi hesaplayıcılar, yapay cevap kapsülleri, sahte `Dataset` düğümleri, `data-backlink-magnet` alt linkleri ve `/*` toplu `speculationrules` önbelleklemesi **devre dışı bırakılmıştır**.

## 1. Tek Doğruluk Kaynağı (`src/seo/registry.ts` & `seo.config.json`)

- **İletişim Kanonikleri:** Merkez hat `+905324261788` (`0532 426 17 88`); kurumsal `/projelendirme/` B2B hattı `+905446348344`. Eski yerel hat `0232 441 10 60` hiçbir sayfada veya belgede yer alamaz.
- **Şema (`src/seo/schema-builder.ts`):** `@graph` düğümleri yalnızca doğrulanmış gerçek sayfa ve şirket verisinden üretilir. Fiyat olmayan hizmet sayfalarında `Product` yerine `['WebPage', 'ItemPage']` + `Service`, doğrulanmamış `aggregateRating` eklenmez, `FAQPage` yalnızca görünür SSS sorularıyla birebir eşleşen sayfalarda üretilir.
- **Çıktılar (`scripts/build-seo-outputs.mjs`):** `sitemap.xml` yalnızca indekslenen kanonik URL'leri içerir ve gerçek içerik tarihini (`<time datetime>`) kullanır; `astro build` tarihini (`new Date()`) sahte `lastmod` olarak basmaz. `robots.txt` arama/atıf botları ile model eğitim botlarını ayırır.

## 2. K13 PII-siz Ölçüm Sözleşmesi (`Layout.astro` & `public/assets/lead-form.js`)

- WhatsApp (`whatsapp_click`), telefon (`phone_click`), e-posta (`email_click`) ve B2B form (`generate_lead`) olaylarında ad, telefon, e-posta, mesaj veya IP bilgisi analitik katmanına gönderilmez.
- Sunucu `/api/lead-projelendirme` `201 {accepted:true}` döndürmeden asla `generate_lead` üretilmez; başarısızlıkta `lead_submit_unavailable` tetiklenir.

## 3. Gerçek Kabul Komutları (Dürüst `TEST_VERIFIED` vs `LIVE_VERIFIED`)

```bash
python3 -m unittest discover -s seo-uygulama -p 'test_*.py' -v
npm run build
npm run test:acceptance
python3 verify_seo.py
npm run test:seo
npm run audit:apex
```

Canlı alan adı + tüm 7 aşama + dışarıdan üretilen OpenSSL `--trusted-key` doğrulaması sağlanmadan asla `LIVE_VERIFIED` veya `100` canlı puan raporlanmaz.
