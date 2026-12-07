---
description: SEO_AEO_GEO Sürüm 2.0 (7 Aralık 2026) — K01–K16 Otonom Uygulama, Envanter ve Gerçek Tarayıcı Kabul İş Akışı
---

# `/seo-100-uygula` — SEO, AEO ve GEO Sürüm 2.0 İş Akışı

1. Kök dizindeki `SEO_AEO_GEO.md` ve `AGENTS.md` sözleşmelerini incele.
2. `npm run test:unit` ile izole hata yakalama ve K16 ekonomi birim testlerini doğrula.
3. `npm run build` ile Astro statik çıktısını ve senkron `sitemap.xml`, `robots.txt`, `feed.xml`, `llms.txt` ve `.md` dosyalarını üret.
4. `npm run test:acceptance && npm run verify:seo && npm run test:seo && npm run audit:apex` komutlarını çalıştır; oluşan sapmaları düzelt.
5. Önizleme sonucunu `TEST_VERIFIED`, canlı origin + bağımsız imza + platform verisi eksikse `INCOMPLETE` olarak dürüstçe raporla ve `.seo-rapor/TESLIM.md` dosyasını güncelle.
