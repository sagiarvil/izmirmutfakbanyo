---
description: SEO_AEO_GEO Sürüm 2.0 (7 Aralık 2026) — Site Geneli K01–K16 ve 7 Aşamalı Kabul Sözleşmesi
alwaysApply: true
---

# ZORUNLU UYGULAMA SÖZLEŞMESİ (SEO_AEO_GEO Sürüm 2.0)

1. Kök dizindeki `SEO_AEO_GEO.md` ve `AGENTS.md` sözleşmelerine uy; yapay SEO şişirmesi (sahte araç, sahte kapsül, sahte `lastmod`, blanket `/*` prerender) ekleme.
2. Her değişiklik sonrası `npm run build`, `npm run test:acceptance`, `python3 -m unittest discover -s seo-uygulama -p 'test_*.py' -v` ve `python3 seo-uygulama/site_kabul.py --mode preview ...` çalıştır.
3. Yürütülmeyen canlı/platform/ekonomi kontrollerini açık ve eksik olarak raporla; sahte 100/100 üretme.
