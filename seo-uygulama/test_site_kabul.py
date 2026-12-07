#!/usr/bin/env python3
"""
seo-uygulama/test_site_kabul.py — İzole Hata Yakalama ve Birim Testleri (K15 & K16)
Çalıştırma:
  python3 -m unittest discover -s seo-uygulama -p 'test_*.py' -v
"""

from __future__ import annotations

import csv
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import site_kabul  # noqa: E402


def write_sample_site(base: Path, omit_from_sitemap: bool = False, bad_canonical: bool = False, redirect_link: bool = False, rogue_phone: bool = False) -> Tuple[Path, Path, Path]:
    dist = base / "dist"
    (dist / "hizmet").mkdir(parents=True, exist_ok=True)
    # 1x1 WebP placeholder so local browser requests don't 404
    (dist / "hero.webp").write_bytes(b"RIFF\x1a\x00\x00\x00WEBPVP8 \x0e\x00\x00\x000\x01\x00\x9d\x01*\x01\x00\x01\x00\x02\x004%\xa4\x00\x03p\x00\xfe\xfb\xfd\x50\x00")

    link_target = "/eski-hizmet/" if redirect_link else "/hizmet/"
    tel_str = "tel:+902324411060" if rogue_phone else "tel:+905324261788"

    home_html = f"""<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Örnek Mutfak Ana Sayfa | Test Marka</title>
  <meta name="description" content="İzmir özel ölçü mutfak ve tadilat test sayfası açıklaması burada yer alır ve kesintisizdir." />
  <link rel="canonical" href="https://ornek.test/" />
  <meta property="og:title" content="Örnek Mutfak" />
  <meta property="og:description" content="Açıklama" />
  <meta property="og:url" content="https://ornek.test/" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://ornek.test/hero.webp" />
  <script type="application/ld+json">{{"@context":"https://schema.org","@graph":[{{"@type":"WebSite","@id":"https://ornek.test/#website","url":"https://ornek.test/"}}]}}</script>
</head>
<body>
  <header><nav><a href="{link_target}">Hizmetler</a></nav></header>
  <main>
    <h1>Örnek Özel Ölçü Mutfak</h1>
    <p>Detaylı içerik metni.</p>
    <a href="{tel_str}">Ara</a>
    <a href="https://wa.me/905324261788?text=Merhaba">WhatsApp</a>
  </main>
  <footer><p>Telif</p></footer>
</body>
</html>"""

    sub_canon = "https://ornek.test/" if bad_canonical else "https://ornek.test/hizmet/"
    sub_html = f"""<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Örnek Hizmet Alt Sayfası | Test Marka</title>
  <meta name="description" content="Alt sayfa için benzersiz açıklama metni burada yer alır ve arama sonuçlarına uygundur." />
  <link rel="canonical" href="{sub_canon}" />
  <meta property="og:title" content="Hizmet" />
  <meta property="og:description" content="Alt sayfa" />
  <meta property="og:url" content="https://ornek.test/hizmet/" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://ornek.test/hero.webp" />
  <script type="application/ld+json">{{"@context":"https://schema.org","@graph":[{{"@type":"Service","@id":"https://ornek.test/hizmet/#service"}}]}}"</script>
</head>
<body>
  <header><nav><a href="/">Ana Sayfa</a></nav></header>
  <main><h1>Hizmet Detayı</h1><p>Açıklama.</p></main>
  <footer><p>Telif</p></footer>
</body>
</html>"""
    # Fix accidental trailing quote in JSON-LD above
    sub_html = sub_html.replace('}}}"</script>', '}}}</script>')

    (dist / "index.html").write_text(home_html, encoding="utf-8")
    (dist / "hizmet" / "index.html").write_text(sub_html, encoding="utf-8")
    (dist / "404.html").write_text("<!DOCTYPE html><html lang='tr'><head><meta name='robots' content='noindex,follow'></head><body><h1>404</h1><a href='/'>Ana Sayfa</a></body></html>", encoding="utf-8")

    sitemap_urls = ["https://ornek.test/"]
    if not omit_from_sitemap:
        sitemap_urls.append("https://ornek.test/hizmet/")
    sm_entries = "".join(f"<url><loc>{u}</loc><lastmod>2026-12-06</lastmod></url>" for u in sitemap_urls)
    (dist / "sitemap.xml").write_text(
        f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{sm_entries}</urlset>',
        encoding="utf-8",
    )

    robots = "\n".join(
        ["User-agent: *", "Allow: /"]
        + [f"User-agent: {b}\nAllow: /" for b in site_kabul.REQUIRED_SEARCH_BOTS + site_kabul.TRAINING_BOTS]
        + ["Sitemap: https://ornek.test/sitemap.xml"]
    )
    (dist / "robots.txt").write_text(robots, encoding="utf-8")

    (base / "firebase.json").write_text(
        json.dumps({"hosting": [{"redirects": [{"source": "/eski-hizmet", "destination": "/hizmet/", "type": 301}]}]}),
        encoding="utf-8",
    )

    proj = base / "proje.json"
    proj.write_text(
        json.dumps({
            "projectRoot": str(base),
            "canonicalOrigin": "https://ornek.test",
            "distDir": "dist",
            "approvedPhonesDigits": ["905324261788"],
            "approvedWhatsAppDigits": ["905324261788"],
            "legacyForbiddenPhoneDigits": ["902324411060"],
        }),
        encoding="utf-8",
    )

    exp = base / "beklenen-kanonik.csv"
    with exp.open("w", encoding="utf-8", newline="") as fp:
        w = csv.DictWriter(fp, fieldnames=["url", "template", "locale"])
        w.writeheader()
        w.writerow({"url": "https://ornek.test/", "template": "home", "locale": "tr"})
        w.writerow({"url": "https://ornek.test/hizmet/", "template": "service_page", "locale": "tr"})

    return proj, exp, dist


class SiteKabulTests(unittest.TestCase):
    def test_k16_economics_reference_cases(self) -> None:
        # SEO_AEO_GEO.md satır 285 birim testi: 120.000 * 10% - 6.000 = 6.000; 6.000 * 5% * 20% = 60; 60 * 2000 - 20000 = +100.000
        res_100k = site_kabul.compute_commercial_model(
            annual_unique_demand=120000,
            reachable_visit_share=0.10,
            baseline_relevant_visits=6000,
            qualified_lead_rate=0.05,
            close_rate=0.20,
            contribution_per_sale=2000,
            extra_program_cost=20000,
            extra_sales_capacity=90,
        )
        self.assertTrue(res_100k["calculable"])
        self.assertEqual(res_100k["extra_visits"], 6000)
        self.assertEqual(res_100k["extra_sales"], 60)
        self.assertEqual(res_100k["extra_net_contribution"], 100000.0)

        # Kapasite 4 olduğunda sonuç -12.000 USD olmalı
        res_cap4 = site_kabul.compute_commercial_model(
            annual_unique_demand=120000,
            reachable_visit_share=0.10,
            baseline_relevant_visits=6000,
            qualified_lead_rate=0.05,
            close_rate=0.20,
            contribution_per_sale=2000,
            extra_program_cost=20000,
            extra_sales_capacity=4,
        )
        self.assertEqual(res_cap4["extra_sales"], 4)
        self.assertEqual(res_cap4["extra_net_contribution"], -12000.0)

        # Sıfır marjda hesaplanamaz dönmeli
        res_zero = site_kabul.compute_commercial_model(10000, 0.1, 0, 0.05, 0.2, 0, 1000, 10)
        self.assertFalse(res_zero["calculable"])

    def test_k15_failure_injection_missing_sitemap_and_bad_canonical(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            proj, exp, dist = write_sample_site(root, omit_from_sitemap=True, bad_canonical=True)
            rep_path = root / "kabul.json"
            httpd, port = site_kabul.start_preview_server(dist, {"/eski-hizmet": "/hizmet/"})
            try:
                res = site_kabul.run_http_and_content_audit(
                    origin_fetch_base=f"http://127.0.0.1:{port}",
                    canonical_origin="https://ornek.test",
                    expected_rows=site_kabul.load_expected_canonical_csv(exp),
                    redirects={"/eski-hizmet": "/hizmet/"},
                    approved_phones={"905324261788"},
                    approved_whatsapp={"905324261788"},
                    legacy_forbidden_phones={"902324411060"},
                )
            finally:
                httpd.shutdown()
                httpd.server_close()

            self.assertIn("https://ornek.test/hizmet/", res["set_diffs"]["E_minus_S"])
            self.assertTrue(any("canonical hatası" in e for e in res["errors"]["head"]))

    def test_k15_failure_injection_redirect_link_and_rogue_phone(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            _, exp, dist = write_sample_site(root, redirect_link=True, rogue_phone=True)
            httpd, port = site_kabul.start_preview_server(dist, {"/eski-hizmet": "/hizmet/"})
            try:
                res = site_kabul.run_http_and_content_audit(
                    origin_fetch_base=f"http://127.0.0.1:{port}",
                    canonical_origin="https://ornek.test",
                    expected_rows=site_kabul.load_expected_canonical_csv(exp),
                    redirects={"/eski-hizmet": "/hizmet/"},
                    approved_phones={"905324261788"},
                    approved_whatsapp={"905324261788"},
                    legacy_forbidden_phones={"902324411060"},
                )
            finally:
                httpd.shutdown()
                httpd.server_close()

            self.assertTrue(any("yönlendirme URL'sine iç link" in e for e in res["errors"]["links"]))
            self.assertTrue(any("onaylı olmayan tel bağlantısı" in e for e in res["errors"]["contact"]))

    def test_live_mode_never_fakes_100_without_trusted_key(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            proj, exp, dist = write_sample_site(root)
            rep_path = root / "kabul.json"
            httpd, port = site_kabul.start_preview_server(dist, {"/eski-hizmet": "/hizmet/"})
            try:
                code, rep = site_kabul.evaluate_project(
                    project_file=proj,
                    expected_csv=exp,
                    report_path=rep_path,
                    mode="live",
                    dist_dir=dist,
                    base_url=f"http://127.0.0.1:{port}",
                )
            finally:
                httpd.shutdown()
                httpd.server_close()

            self.assertNotEqual(rep["outcome"], "LIVE_VERIFIED")
            self.assertIsNone(rep["verified_score"])
            self.assertIn(code, (1, 2))


if __name__ == "__main__":
    unittest.main()
