@SEO_AEO_GEO.md
@AGENTS.md

## Zorunlu Teslim Kapısı (SEO_AEO_GEO Sürüm 2.0)
- Her değişiklik sonrası:
  1. `python3 -m unittest discover -s seo-uygulama -p 'test_*.py' -v`
  2. `npm run build && npm run test:acceptance && python3 verify_seo.py`
  3. `python3 seo-uygulama/site_kabul.py --project .seo-rapor/proje.json --expected .seo-rapor/beklenen-kanonik.csv --report .seo-rapor/kabul.json --mode preview --dist ./dist --trace-dir .seo-rapor/kanit/izler`
- Önizleme testini canlı skor (`LIVE_VERIFIED`) olarak raporlama.
