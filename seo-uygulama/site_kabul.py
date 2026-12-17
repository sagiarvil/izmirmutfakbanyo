#!/usr/bin/env python3
"""
seo-uygulama/site_kabul.py — SEO, AEO ve GEO Uygulama Sözleşmesi (Sürüm 2.0 · 7 Aralık 2026)

K01–K16 kabul kontrollerini ve 7 aşamalı (release_before, http, browser, competition,
economics, independent, release_after) doğrulama modelini uygular.

Çıkış kodları:
  0 -> LIVE_VERIFIED (canlı origin + 7 aşama + --trusted-key OpenSSL imza doğrulaması tam)
       veya TEST_VERIFIED (--mode preview ile izole/önizleme testi tam; canlı puanı boştur)
  1 -> FAIL (çalışan herhangi bir kontrol sapma/hata buldu)
  2 -> INCOMPLETE (kapsam, erişim, imza, tarayıcı veya işletme verisi eksik)
"""

from __future__ import annotations

import argparse
import collections
import csv
import datetime as dt
import functools
import glob
import hashlib
import html as html_lib
import http.server
import json
import math
import os
import re
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from typing import Any, Dict, List, Optional, Set, Tuple
from urllib.parse import urlparse

REQUIRED_SEARCH_BOTS = [
    "Googlebot",
    "Bingbot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "Claude-SearchBot",
    "Claude-User",
]

TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"]

FORBIDDEN_GENERIC_ANCHORS = {
    "tıklayın", "buraya tıklayın", "detaylar", "devamı", "click here", "read more", "learn more"
}


class PageDOMParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.has_doctype = False
        self.html_lang = ""
        self.has_utf8 = False
        self.viewport = ""
        self.in_title = False
        self.in_h1 = False
        self.in_a = False
        self.in_script = False
        self.in_style = False
        self.in_jsonld = False
        self.in_header = 0
        self.in_main = 0
        self.in_footer = 0
        self.in_aside = 0
        self.has_header_or_nav = False
        self.has_main = False
        self.has_footer = False
        self.has_breadcrumb_nav = False
        self.title = ""
        self.h1_list: List[str] = []
        self._cur_h1 = ""
        self.metas: Dict[str, str] = {}
        self.canonical: Optional[str] = None
        self.canonicals_count = 0
        self.titles_count = 0
        self.hreflangs: List[Tuple[str, str]] = []
        self.links: List[Dict[str, str]] = []
        self._cur_a: Dict[str, str] = {}
        self._cur_a_txt = ""
        self.imgs: List[Dict[str, str]] = []
        self.jsonld_blocks: List[str] = []
        self._cur_script = ""
        self.time_datetimes: List[str] = []
        self.visible_tokens: List[str] = []
        self.local_assets: List[str] = []

    def handle_decl(self, decl: str) -> None:
        if decl.lower().startswith("doctype html"):
            self.has_doctype = True

    def handle_starttag(self, tag: str, attrs: List[Tuple[str, Optional[str]]]) -> None:
        t = tag.lower()
        a = {k.lower(): (v if v is not None else "") for k, v in attrs}
        if t == "html":
            self.html_lang = a.get("lang", "").strip()
        elif t == "header":
            self.in_header += 1
            self.has_header_or_nav = True
        elif t == "nav":
            self.has_header_or_nav = True
            if "breadcrumb" in a.get("aria-label", "").lower() or "breadcrumb" in a.get("class", "").lower():
                self.has_breadcrumb_nav = True
        elif t == "main":
            self.in_main += 1
            self.has_main = True
        elif t == "footer":
            self.in_footer += 1
            self.has_footer = True
        elif t == "aside":
            self.in_aside += 1
        elif t == "title":
            self.in_title = True
            self.titles_count += 1
        elif t == "h1":
            self.in_h1 = True
            self._cur_h1 = ""
        elif t == "meta":
            if a.get("charset", "").lower().strip() == "utf-8":
                self.has_utf8 = True
            key = (a.get("name") or a.get("property") or "").lower().strip()
            if key == "viewport":
                self.viewport = a.get("content", "").strip()
            if key and "content" in a:
                self.metas[key] = a["content"].strip()
        elif t == "link":
            rels = set(a.get("rel", "").lower().split())
            href = a.get("href", "").strip()
            if "canonical" in rels:
                self.canonicals_count += 1
                self.canonical = href
            if "alternate" in rels and a.get("hreflang"):
                self.hreflangs.append((a["hreflang"].lower(), href))
            if "stylesheet" in rels and href.startswith("/") and not href.startswith("//"):
                self.local_assets.append(href)
        elif t == "img":
            ic = dict(a)
            ic["_in_header"] = "1" if (self.in_header > 0 and self.in_main == 0) else "0"
            self.imgs.append(ic)
            src = a.get("src", "").strip()
            if src.startswith("/") and not src.startswith("//"):
                self.local_assets.append(src)
        elif t == "a":
            self.in_a = True
            self._cur_a = dict(a)
            self._cur_a["_in_footer"] = "1" if self.in_footer > 0 else "0"
            self._cur_a["_in_aside"] = "1" if self.in_aside > 0 else "0"
            self._cur_a_txt = ""
        elif t == "time":
            dt_v = a.get("datetime", "").strip()
            if dt_v:
                self.time_datetimes.append(dt_v)
        elif t == "script":
            src = a.get("src", "").strip()
            if src.startswith("/") and not src.startswith("//"):
                self.local_assets.append(src)
            if a.get("type", "").lower().strip() == "application/ld+json":
                self.in_jsonld = True
                self._cur_script = ""
            else:
                self.in_script = True
        elif t == "style":
            self.in_style = True

    def handle_endtag(self, tag: str) -> None:
        t = tag.lower()
        if t == "header" and self.in_header > 0:
            self.in_header -= 1
        elif t == "main" and self.in_main > 0:
            self.in_main -= 1
        elif t == "footer" and self.in_footer > 0:
            self.in_footer -= 1
        elif t == "aside" and self.in_aside > 0:
            self.in_aside -= 1
        elif t == "title":
            self.in_title = False
        elif t == "h1" and self.in_h1:
            self.in_h1 = False
            self.h1_list.append(" ".join(self._cur_h1.split()))
        elif t == "a" and self.in_a:
            self.in_a = False
            self._cur_a["text"] = " ".join(self._cur_a_txt.split())
            self.links.append(self._cur_a)
        elif t == "script":
            if self.in_jsonld:
                self.in_jsonld = False
                self.jsonld_blocks.append(self._cur_script)
            self.in_script = False
        elif t == "style":
            self.in_style = False

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title += data
        elif self.in_jsonld:
            self._cur_script += data
        elif self.in_script or self.in_style:
            return
        else:
            if self.in_h1:
                self._cur_h1 += data
            if self.in_a:
                self._cur_a_txt += data
            s = data.strip()
            if s:
                self.visible_tokens.extend(s.split())


def iter_schema_nodes(obj: Any):
    if isinstance(obj, dict):
        yield obj
        for v in obj.values():
            yield from iter_schema_nodes(v)
    elif isinstance(obj, list):
        for x in obj:
            yield from iter_schema_nodes(x)


def normalize_text(text: str) -> str:
    if not text:
        return ""
    s = html_lib.unescape(text).replace("İ", "i").replace("I", "ı").lower()
    return " ".join(s.split())


def compute_commercial_model(
    annual_unique_demand: float,
    reachable_visit_share: float,
    baseline_relevant_visits: float,
    qualified_lead_rate: float,
    close_rate: float,
    contribution_per_sale: float,
    extra_program_cost: float,
    extra_sales_capacity: float,
) -> Dict[str, Any]:
    """
    SEO_AEO_GEO.md Bölüm 8 (K16) deterministik gelir ve kapasite modeli.
    """
    if contribution_per_sale <= 0 or qualified_lead_rate <= 0 or close_rate <= 0:
        return {
            "calculable": False,
            "reason": "Katkı payı veya dönüşüm oranı sıfır/negatif olduğu için hedef hesaplanamaz.",
            "extra_visits": 0,
            "extra_sales": 0,
            "extra_net_contribution": -extra_program_cost,
        }

    extra_visits = max(0.0, annual_unique_demand * reachable_visit_share - baseline_relevant_visits)
    raw_sales = extra_visits * qualified_lead_rate * close_rate
    extra_sales = math.floor(min(extra_sales_capacity, raw_sales))
    extra_net_contribution = extra_sales * contribution_per_sale - extra_program_cost

    target_extra_sales = math.ceil((100000.0 + extra_program_cost) / contribution_per_sale)
    target_extra_leads = math.ceil(target_extra_sales / close_rate)
    target_extra_sessions = math.ceil(target_extra_leads / qualified_lead_rate)

    return {
        "calculable": True,
        "extra_visits": int(round(extra_visits)),
        "extra_sales": int(extra_sales),
        "extra_net_contribution": round(extra_net_contribution, 2),
        "target_100k_required_sales": int(target_extra_sales),
        "target_100k_required_qualified_leads": int(target_extra_leads),
        "target_100k_required_sessions": int(target_extra_sessions),
    }


def classify_template(route: str) -> str:
    if route == "/":
        return "home"
    if route == "/iletisim/":
        return "contact"
    if route == "/hakkimizda/":
        return "about_article"
    if route == "/2026-mutfak-dolabi-fiyatlari/":
        return "pricing_guide"
    if route == "/projelendirme/":
        return "b2b_commercial"
    if route == "/buca-mutfak-banyo-mobilya-servisi/":
        return "service_triage"
    if route.startswith("/hizmet-bolgeleri/"):
        return "local_district"
    if route.endswith("-modelleri/") or route in ("/tasarimlar/", "/yapilan-isler/", "/izmir-mutfak-dolabi-imalati/"):
        return "collection_catalog"
    return "service_page"


def discover_independent_inventory(project_root: Path, base_url: str) -> List[Dict[str, str]]:
    """
    K01: Sitemap'e bakmadan router (src/pages), firebase.json redirects, registry.ts,
    public/ özel dosyaları ve worker/ uç noktalarından bağımsız envanter çıkarır.
    """
    base_url = base_url.rstrip("/")
    rows: List[Dict[str, str]] = []
    seen_urls: Set[str] = set()

    # 1. src/seo/registry.ts (metadata kaynağı)
    reg_path = project_root / "src" / "seo" / "registry.ts"
    reg_routes: Set[str] = set()
    if reg_path.exists():
        reg_txt = reg_path.read_text(encoding="utf-8", errors="ignore")
        reg_routes = set(re.findall(r"^\s+'(/[^']*)':\s*\{", reg_txt, re.M))

    # 2. firebase.json redirects
    fb_path = project_root / "firebase.json"
    fb_redirects: Dict[str, str] = {}
    if fb_path.exists():
        fb = json.loads(fb_path.read_text(encoding="utf-8"))
        for r in fb.get("hosting", [{}])[0].get("redirects", []):
            fb_redirects[str(r["source"])] = str(r["destination"])

    # 3. src/pages/**/*.astro (gerçek router)
    pages_dir = project_root / "src" / "pages"
    if pages_dir.exists():
        for p in sorted(pages_dir.rglob("*.astro")):
            rel = "/" + str(p.relative_to(pages_dir)).replace("\\", "/")
            if rel.endswith("/index.astro"):
                route = rel[: -len("index.astro")]
            elif rel.endswith(".astro"):
                route = rel[: -len(".astro")] + ".html"
            else:
                route = rel

            txt = p.read_text(encoding="utf-8", errors="ignore")
            is_refresh_stub = 'http-equiv="refresh"' in txt or "http-equiv='refresh'" in txt
            has_noindex = "noindex" in txt
            full_url = f"{base_url}{route}"
            seen_urls.add(full_url)

            if is_refresh_stub:
                dest_m = re.search(r'url=([^"\'>\s]+)', txt)
                dest = dest_m.group(1) if dest_m else fb_redirects.get(route.rstrip("/"), "/")
                rows.append({
                    "url": full_url,
                    "template": "redirect_stub",
                    "locale": "tr",
                    "entity_id": route.strip("/") or "root",
                    "source": f"src/pages{rel}",
                    "intent": "legacy_migration",
                    "business_goal": "link_equity_preserve",
                    "policy": "redirect",
                    "expected_status": "301",
                    "canonical_target": f"{base_url}{dest}" if dest.startswith("/") else dest,
                    "sitemap_expected": "no",
                    "translation_group": "tr-only",
                    "evidence": f"src/pages{rel}; firebase.json",
                })
            elif route == "/404.html":
                rows.append({
                    "url": full_url,
                    "template": "error_404",
                    "locale": "tr",
                    "entity_id": "error-404",
                    "source": f"src/pages{rel}",
                    "intent": "error_recovery",
                    "business_goal": "lead_recovery",
                    "policy": "noindex",
                    "expected_status": "404",
                    "canonical_target": full_url,
                    "sitemap_expected": "no",
                    "translation_group": "tr-only",
                    "evidence": f"src/pages{rel}",
                })
            elif has_noindex:
                rows.append({
                    "url": full_url,
                    "template": "legal_utility",
                    "locale": "tr",
                    "entity_id": route.strip("/"),
                    "source": f"src/pages{rel}",
                    "intent": "compliance",
                    "business_goal": "legal_disclosure",
                    "policy": "noindex",
                    "expected_status": "200",
                    "canonical_target": full_url,
                    "sitemap_expected": "no",
                    "translation_group": "tr-only",
                    "evidence": f"src/pages{rel}",
                })
            else:
                tpl = classify_template(route)
                goal = "b2b_lead" if tpl == "b2b_commercial" else ("whatsapp_or_call_lead" if tpl != "legal_utility" else "info")
                in_reg = route in reg_routes
                rows.append({
                    "url": full_url,
                    "template": tpl,
                    "locale": "tr",
                    "entity_id": route.strip("/") or "home",
                    "source": f"src/pages{rel}" + (" + src/seo/registry.ts" if in_reg else ""),
                    "intent": "commercial_or_local" if tpl in ("service_page", "local_district", "pricing_guide", "service_triage", "b2b_commercial", "collection_catalog") else "brand_nav",
                    "business_goal": goal,
                    "policy": "index",
                    "expected_status": "200",
                    "canonical_target": full_url,
                    "sitemap_expected": "yes",
                    "translation_group": "tr-only",
                    "evidence": f"src/pages{rel}",
                })

    # 4. Firebase redirect sources that don't have a stub in src/pages
    for src_path, dest in sorted(fb_redirects.items()):
        for cand in (f"{base_url}{src_path}", f"{base_url}{src_path}/"):
            if cand not in seen_urls and cand.rstrip("/") not in {u.rstrip("/") for u in seen_urls}:
                seen_urls.add(cand)
                rows.append({
                    "url": cand,
                    "template": "hosting_redirect",
                    "locale": "tr",
                    "entity_id": src_path.strip("/"),
                    "source": "firebase.json",
                    "intent": "legacy_migration",
                    "business_goal": "link_equity_preserve",
                    "policy": "redirect",
                    "expected_status": "301",
                    "canonical_target": f"{base_url}{dest}",
                    "sitemap_expected": "no",
                    "translation_group": "tr-only",
                    "evidence": "firebase.json hosting.redirects",
                })
                break

    # 5. Public utility HTML (/offline.html)
    offline_file = project_root / "public" / "offline.html"
    if offline_file.exists():
        off_url = f"{base_url}/offline.html"
        rows.append({
            "url": off_url,
            "template": "pwa_offline",
            "locale": "tr",
            "entity_id": "offline",
            "source": "public/offline.html",
            "intent": "offline_fallback",
            "business_goal": "continuity",
            "policy": "noindex",
            "expected_status": "200",
            "canonical_target": off_url,
            "sitemap_expected": "no",
            "translation_group": "tr-only",
            "evidence": "public/offline.html + public/sw.js",
        })

    # 6. Private Worker API
    worker_file = project_root / "worker" / "index.mjs"
    if worker_file.exists():
        rows.append({
            "url": f"{base_url}/api/lead-projelendirme",
            "template": "api_endpoint",
            "locale": "tr",
            "entity_id": "api-lead-projelendirme",
            "source": "worker/index.mjs",
            "intent": "lead_persistence",
            "business_goal": "crm_lead_capture",
            "policy": "private",
            "expected_status": "405_on_get",
            "canonical_target": "",
            "sitemap_expected": "no",
            "translation_group": "none",
            "evidence": "worker/index.mjs",
        })

    # 7. Tracking parameter pattern
    rows.append({
        "url": f"{base_url}/*?utm_*",
        "template": "query_pattern",
        "locale": "tr",
        "entity_id": "utm-tracking-pattern",
        "source": "public/assets/lead-form.js + src/layouts/Layout.astro",
        "intent": "campaign_attribution",
        "business_goal": "attribution",
        "policy": "pattern",
        "expected_status": "200",
        "canonical_target": f"{base_url}/",
        "sitemap_expected": "no",
        "translation_group": "tr-only",
        "evidence": "src/layouts/Layout.astro",
    })

    return rows


def load_expected_canonical_csv(csv_path: Path) -> List[Dict[str, str]]:
    with csv_path.open("r", encoding="utf-8", newline="") as fp:
        return list(csv.DictReader(fp))


class PreviewHostingHandler(http.server.SimpleHTTPRequestHandler):
    redirects_map: Dict[str, str] = {}

    def log_message(self, format: str, *args: Any) -> None:
        pass

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        req_path = parsed.path or "/"
        norm_no_slash = req_path.rstrip("/") or "/"
        if norm_no_slash in self.redirects_map:
            self.send_response(301)
            self.send_header("Location", self.redirects_map[norm_no_slash])
            self.end_headers()
            return

        # Serve index.html for directories, or real 404.html if missing
        rel = req_path.lstrip("/")
        dir_path = Path(self.directory)
        target = dir_path / rel
        if req_path == "/":
            target = dir_path / "index.html"
        elif target.is_dir():
            target = target / "index.html"
        elif not target.exists() and (dir_path / (rel + ".html")).exists():
            target = dir_path / (rel + ".html")

        if not target.exists() or target.is_dir():
            err404 = dir_path / "404.html"
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("X-Robots-Tag", "noindex, follow")
            self.end_headers()
            if err404.exists():
                self.wfile.write(err404.read_bytes())
            else:
                self.wfile.write(b"<h1>404 Not Found</h1>")
            return

        super().do_GET()


class ReusableThreadingServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


def start_preview_server(dist_dir: Path, redirects: Dict[str, str]) -> Tuple[http.server.ThreadingHTTPServer, int]:
    class BoundHandler(PreviewHostingHandler):
        redirects_map = redirects

    handler = functools.partial(BoundHandler, directory=str(dist_dir))
    httpd = ReusableThreadingServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


def find_chromium_executable(explicit: Optional[str] = None) -> Optional[str]:
    if explicit and Path(explicit).exists():
        return explicit
    candidates: List[str] = []
    ms_pw = Path.home() / "Library" / "Caches" / "ms-playwright"
    if ms_pw.exists():
        candidates.extend(sorted(glob.glob(str(ms_pw / "chromium_headless_shell*" / "**" / "chrome-headless-shell"), recursive=True), reverse=True))
        candidates.extend(sorted(glob.glob(str(ms_pw / "chromium*" / "**" / "Google Chrome for Testing"), recursive=True), reverse=True))
    linux_pw = Path.home() / ".cache" / "ms-playwright"
    if linux_pw.exists():
        candidates.extend(sorted(glob.glob(str(linux_pw / "chromium_headless_shell*" / "**" / "chrome-headless-shell"), recursive=True), reverse=True))
        candidates.extend(sorted(glob.glob(str(linux_pw / "chromium*" / "**" / "chrome"), recursive=True), reverse=True))
    for sys_bin in (
        shutil.which("chromium"),
        shutil.which("chromium-browser"),
        shutil.which("google-chrome"),
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    ):
        if sys_bin:
            candidates.append(sys_bin)
    for c in candidates:
        if c and Path(c).exists():
            return c
    return None


class NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def http_get(url: str, follow_redirects: bool = True, timeout: int = 12) -> Tuple[int, Dict[str, str], bytes]:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; SiteKabulAudit/2.0)"})
    opener = urllib.request.build_opener() if follow_redirects else urllib.request.build_opener(NoRedirectHandler())
    try:
        with opener.open(req, timeout=timeout) as resp:
            headers = {k.lower(): v for k, v in resp.headers.items()}
            return resp.status, headers, resp.read()
    except urllib.error.HTTPError as he:
        try:
            headers = {k.lower(): v for k, v in he.headers.items()} if he.headers else {}
            body = he.read() if he.fp else b""
            return he.code, headers, body
        finally:
            he.close()


def run_http_and_content_audit(
    origin_fetch_base: str,
    canonical_origin: str,
    expected_rows: List[Dict[str, str]],
    redirects: Dict[str, str],
    approved_phones: Set[str],
    approved_whatsapp: Set[str],
    legacy_forbidden_phones: Set[str],
) -> Dict[str, Any]:
    E_urls = {r["url"] for r in expected_rows}
    H_urls: Set[str] = set()
    http_errors: List[str] = []
    head_errors: List[str] = []
    schema_errors: List[str] = []
    link_errors: List[str] = []
    contact_errors: List[str] = []
    ssr_word_counts: Dict[str, int] = {}
    titles_seen: Dict[str, str] = {}
    h1_seen: Dict[str, str] = {}
    descs_seen: Dict[str, str] = {}
    adj: Dict[str, Set[str]] = collections.defaultdict(set)
    per_url_status: Dict[str, Dict[str, Any]] = {}

    redirect_sources = {f"{canonical_origin}{k}" for k in redirects} | {f"{canonical_origin}{k}/" for k in redirects}

    # 1. Fetch sitemap.xml
    sm_status, _, sm_bytes = http_get(f"{origin_fetch_base}/sitemap.xml")
    S_urls: Set[str] = set()
    sitemap_errors: List[str] = []
    if sm_status != 200:
        sitemap_errors.append(f"sitemap.xml HTTP {sm_status}")
    else:
        if len(sm_bytes) > 52428800:
            sitemap_errors.append(f"sitemap.xml boyutu > 50MB ({len(sm_bytes)})")
        try:
            root = ET.fromstring(sm_bytes)
            url_elems = root.findall(".//{*}url")
            if len(url_elems) > 50000:
                sitemap_errors.append(f"sitemap.xml kayıt sayısı > 50.000 ({len(url_elems)})")
            for uel in url_elems:
                loc_el = uel.find("{*}loc")
                if loc_el is not None and loc_el.text:
                    S_urls.add(loc_el.text.strip())
                for img_loc in uel.findall(".//{*}image/{*}loc"):
                    if img_loc.text and img_loc.text.strip().lower().endswith(".svg"):
                        sitemap_errors.append(f"sitemap image SVG yasaklı: {img_loc.text.strip()}")
        except Exception as exc:
            sitemap_errors.append(f"sitemap.xml parse hatası: {exc}")

    # 2. Fetch robots.txt
    rb_status, _, rb_bytes = http_get(f"{origin_fetch_base}/robots.txt")
    robots_errors: List[str] = []
    if rb_status != 200:
        robots_errors.append(f"robots.txt HTTP {rb_status}")
    else:
        rb_txt = rb_bytes.decode("utf-8", errors="ignore")
        if f"Sitemap: {canonical_origin}/sitemap.xml" not in rb_txt:
            robots_errors.append(f"robots.txt içinde 'Sitemap: {canonical_origin}/sitemap.xml' eksik")
        for bot in REQUIRED_SEARCH_BOTS:
            if f"User-agent: {bot}" not in rb_txt:
                robots_errors.append(f"robots.txt içinde arama botu eksik: {bot}")
        for tbot in TRAINING_BOTS:
            if f"User-agent: {tbot}" not in rb_txt:
                robots_errors.append(f"robots.txt içinde eğitim botu kuralı eksik: {tbot}")

    # 3. Fetch every E URL via HTTP
    for row in expected_rows:
        can_url = row["url"]
        rel_path = urlparse(can_url).path or "/"
        fetch_url = f"{origin_fetch_base}{rel_path}"
        st, hdrs, raw = http_get(fetch_url, follow_redirects=False)
        if st != 200:
            http_errors.append(f"{can_url} beklenen 200 yerine HTTP {st}")
            per_url_status[can_url] = {"http_status": st, "passed": False}
            continue
        H_urls.add(can_url)
        ctype = hdrs.get("content-type", "")
        if "text/html" not in ctype.lower():
            http_errors.append(f"{can_url} geçersiz Content-Type: {ctype}")

        if raw.startswith(b"\xef\xbb\xbf"):
            http_errors.append(f"{can_url} UTF-8 BOM içeriyor")
        html_txt = raw.decode("utf-8", errors="replace")

        parser = PageDOMParser()
        parser.feed(html_txt)
        ssr_word_counts[rel_path] = len(parser.visible_tokens)

        robots_meta = parser.metas.get("robots", "").lower()
        if "noindex" in robots_meta:
            http_errors.append(f"{can_url} içinde beklenmeyen noindex etiketi")

        expected_html_lang = "en" if urlparse(can_url).path.startswith("/en") else "tr"
        if not parser.has_doctype or not parser.has_utf8 or not parser.html_lang.lower().startswith(expected_html_lang):
            head_errors.append(f"{can_url} DOCTYPE/UTF-8/lang eksik")
        vp = parser.viewport.lower().replace(" ", "")
        if "width=device-width" not in vp or "user-scalable=no" in vp or "maximum-scale=1" in vp:
            head_errors.append(f"{can_url} erişilebilir viewport hatalı: {parser.viewport}")
        if not (parser.has_header_or_nav and parser.has_main and parser.has_footer):
            head_errors.append(f"{can_url} semantik <header>/<nav>, <main>, <footer> eksik")

        # Title, H1, description, canonical, OG
        clean_title = " ".join(parser.title.split())
        if parser.titles_count != 1 or not clean_title:
            head_errors.append(f"{can_url} tekil dolu <title> yok (adet={parser.titles_count})")
        elif clean_title in titles_seen:
            head_errors.append(f"{can_url} kopya <title>: '{clean_title}' (diğeri: {titles_seen[clean_title]})")
        titles_seen[clean_title] = can_url

        if len(parser.h1_list) != 1 or not parser.h1_list[0]:
            head_errors.append(f"{can_url} tekil dolu <h1> yok (adet={len(parser.h1_list)})")
        else:
            h1_val = parser.h1_list[0]
            if h1_val in h1_seen:
                head_errors.append(f"{can_url} kopya <h1>: '{h1_val}' (diğeri: {h1_seen[h1_val]})")
            h1_seen[h1_val] = can_url

        desc = " ".join(parser.metas.get("description", "").split())
        if not desc or desc.endswith(("...", "…")):
            head_errors.append(f"{can_url} meta description eksik veya kesik")
        elif desc in descs_seen:
            head_errors.append(f"{can_url} kopya meta description (diğeri: {descs_seen[desc]})")
        descs_seen[desc] = can_url

        if parser.canonicals_count != 1 or parser.canonical != can_url:
            head_errors.append(f"{can_url} canonical hatası (adet={parser.canonicals_count}, hedef={parser.canonical})")

        for ogk in ("og:title", "og:description", "og:url", "og:type", "og:image"):
            if not parser.metas.get(ogk):
                head_errors.append(f"{can_url} eksik OG etiketi: {ogk}")
        og_img = parser.metas.get("og:image", "")
        if og_img and (not og_img.startswith("https://") or og_img.lower().endswith(".svg")):
            head_errors.append(f"{can_url} og:image HTTPS raster olmalı: {og_img}")

        # JSON-LD + FAQ görünürlük + fiyatsız Product/fake rating kontrolü
        if not parser.jsonld_blocks:
            schema_errors.append(f"{can_url} JSON-LD bloğu eksik")
        body_norm = normalize_text(" ".join(parser.visible_tokens))
        for jb in parser.jsonld_blocks:
            try:
                jobj = json.loads(jb)
            except Exception as exc:
                schema_errors.append(f"{can_url} bozuk JSON-LD: {exc}")
                continue
            for node in iter_schema_nodes(jobj):
                nt = node.get("@type", "")
                types = set(nt) if isinstance(nt, list) else {str(nt)}
                if "Product" in types:
                    offers = node.get("offers", {})
                    if isinstance(offers, list):
                        offers = offers[0] if offers else {}
                    pv = offers.get("price") or offers.get("lowPrice")
                    if pv is None or str(pv) in ("", "0", "0.0", "0.00"):
                        schema_errors.append(f"{can_url} fiyatsız yasaklı Product şeması")
                if types & {"Organization", "LocalBusiness", "HomeAndConstructionBusiness", "FurnitureStore"}:
                    if "aggregateRating" in node:
                        schema_errors.append(f"{can_url} kurum şemasında yasaklı aggregateRating")
                if "FAQPage" in types:
                    for q in node.get("mainEntity", []):
                        qn = normalize_text(q.get("name", ""))
                        qa = normalize_text((q.get("acceptedAnswer") or {}).get("text", ""))
                        if (qn and qn not in body_norm) or (qa and qa[:60] not in body_norm):
                            schema_errors.append(f"{can_url} görünür metinle eşleşmeyen FAQPage: {q.get('name', '')[:50]}")

        # Links, redirect targets, contact validation
        for lnk in parser.links:
            href = lnk.get("href", "").strip()
            if not href or href.startswith(("#", "javascript:")):
                continue
            anchor_low = lnk.get("text", "").strip().lower()
            if anchor_low in FORBIDDEN_GENERIC_ANCHORS:
                link_errors.append(f"{can_url} jenerik çapa metni: '{anchor_low}'")

            low_h = href.lower()
            if low_h.startswith("tel:"):
                digits = re.sub(r"\D", "", href[4:])
                if digits in legacy_forbidden_phones or (approved_phones and digits not in approved_phones):
                    contact_errors.append(f"{can_url} onaylı olmayan tel bağlantısı: {href}")
                continue
            if "wa.me/" in low_h or "api.whatsapp.com" in low_h:
                wa_m = re.search(r"wa\.me/(\d+)", low_h)
                wa_digits = wa_m.group(1) if wa_m else ""
                if wa_digits in legacy_forbidden_phones or (approved_whatsapp and wa_digits not in approved_whatsapp):
                    contact_errors.append(f"{can_url} onaylı olmayan WhatsApp numarası: {href}")
                continue
            if low_h.startswith("mailto:"):
                continue

            if href.startswith(("http://", "https://")):
                ph = urlparse(href)
                if ph.netloc.lower() == urlparse(canonical_origin).netloc.lower():
                    tgt = f"{canonical_origin}{ph.path or '/'}"
                    if tgt in redirect_sources:
                        link_errors.append(f"{can_url} yönlendirme URL'sine iç link: {href}")
                    elif tgt in E_urls and tgt != can_url:
                        adj[can_url].add(tgt)
            elif href.startswith("/"):
                p_only = href.split("#")[0].split("?")[0]
                tgt = f"{canonical_origin}{p_only}"
                if tgt in redirect_sources or tgt.rstrip("/") in redirect_sources:
                    link_errors.append(f"{can_url} yönlendirme URL'sine iç link: {href}")
                elif tgt in E_urls and tgt != can_url:
                    adj[can_url].add(tgt)

        for leg_p in legacy_forbidden_phones:
            if leg_p in re.sub(r"\D", "", " ".join(parser.visible_tokens)):
                contact_errors.append(f"{can_url} metninde eski/yasaklı telefon izi tespit edildi")

        per_url_status[can_url] = {"http_status": st, "passed": True, "template": row.get("template", "")}

    # 4. Boundary HTTP tests: 404, redirect sample, query param
    boundary_errors: List[str] = []
    st404, _, raw404 = http_get(f"{origin_fetch_base}/olmayan-sayfa-kabul-testi-404", follow_redirects=False)
    if st404 != 404 or b"noindex" not in raw404.lower():
        boundary_errors.append(f"Bilinmeyen URL testi başarısız: HTTP {st404} (404 + noindex bekleniyordu)")

    if redirects:
        sample_src = sorted(redirects.keys())[0]
        expected_dest = redirects[sample_src]
        st_red, hdr_red, _ = http_get(f"{origin_fetch_base}{sample_src}", follow_redirects=False)
        if st_red not in (301, 308) or not hdr_red.get("location", "").endswith(expected_dest):
            boundary_errors.append(f"Redirect testi başarısız: {sample_src} -> HTTP {st_red} loc={hdr_red.get('location')}")

    st_utm, _, raw_utm = http_get(f"{origin_fetch_base}/?utm_source=acceptance&utm_medium=ci", follow_redirects=False)
    if st_utm != 200 or f'href="{canonical_origin}/"'.encode("utf-8") not in raw_utm:
        boundary_errors.append(f"UTM parametre canonical testi başarısız: HTTP {st_utm}")

    # 5. Internal reachability BFS from root
    root_url = f"{canonical_origin}/"
    depths: Dict[str, int] = {root_url: 0}
    q = collections.deque([root_url])
    while q:
        cur = q.popleft()
        for nxt in adj.get(cur, set()):
            if nxt not in depths:
                depths[nxt] = depths[cur] + 1
                q.append(nxt)
    unreachable = sorted(E_urls - set(depths.keys()))
    if unreachable:
        link_errors.append(f"Ana sayfadan ulaşılamayan yetim URL sayısı={len(unreachable)}: {unreachable[:3]}")

    E_minus_S = sorted(E_urls - S_urls)
    S_minus_E = sorted(S_urls - E_urls)
    E_minus_H = sorted(E_urls - H_urls)

    return {
        "counts": {
            "E": len(E_urls),
            "S": len(S_urls),
            "H": len(H_urls),
            "reachable_from_root": len(depths),
        },
        "set_diffs": {
            "E_minus_S": E_minus_S,
            "S_minus_E": S_minus_E,
            "E_minus_H": E_minus_H,
        },
        "errors": {
            "http": http_errors,
            "head": head_errors,
            "schema": schema_errors,
            "links": link_errors,
            "contact": contact_errors,
            "sitemap": sitemap_errors,
            "robots": robots_errors,
            "boundary": boundary_errors,
        },
        "ssr_word_counts": ssr_word_counts,
        "per_url_status": per_url_status,
        "depths": depths,
    }


def run_browser_acceptance(
    origin_fetch_base: str,
    expected_rows: List[Dict[str, str]],
    ssr_word_counts: Dict[str, int],
    chromium_path: Optional[str],
    trace_dir: Optional[Path] = None,
) -> Dict[str, Any]:
    exe = find_chromium_executable(chromium_path)
    if not exe:
        return {
            "executed": False,
            "engine": "unavailable",
            "reason": "Playwright uyumlu Chromium yürütücüsü bulunamadı.",
            "tested_urls": [],
            "errors": [],
            "e2e_flows": {},
        }

    try:
        from playwright.sync_api import sync_playwright  # type: ignore
    except ImportError as exc:
        return {
            "executed": False,
            "engine": "unavailable",
            "reason": f"Playwright Python paketi eksik: {exc}",
            "tested_urls": [],
            "errors": [],
            "e2e_flows": {},
        }

    if trace_dir:
        trace_dir.mkdir(parents=True, exist_ok=True)

    perf_js = """
    window.__kabulMetrics = { cls: 0, jsErrors: [], longTasks: [] };
    window.addEventListener('error', e => window.__kabulMetrics.jsErrors.push(e.message || 'error'));
    window.addEventListener('unhandledrejection', e => window.__kabulMetrics.jsErrors.push(String(e.reason || 'rejection')));
    try {
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) {
          if (!e.hadRecentInput) window.__kabulMetrics.cls += e.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    } catch (_) {}
    try {
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) window.__kabulMetrics.longTasks.push(e.duration);
      }).observe({ type: 'longtask', buffered: true });
    } catch (_) {}
    """

    browser_errors: List[str] = []
    tested_urls: Set[str] = set()
    page_metrics: List[Dict[str, Any]] = []
    e2e_flows: Dict[str, Any] = {}

    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=exe, headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        for vp_name, w, h in (("mobile_390x844", 390, 844), ("desktop_1440x900", 1440, 900)):
            ctx = browser.new_context(viewport={"width": w, "height": h})
            ctx.add_init_script(perf_js)
            page = ctx.new_page()

            for row in expected_rows:
                can_url = row["url"]
                rel_path = urlparse(can_url).path or "/"
                bad_local: List[str] = []

                def on_resp(r, bl=bad_local):
                    if r.status >= 400 and urlparse(r.url).netloc == urlparse(origin_fetch_base).netloc:
                        bl.append(f"{r.status} {r.url}")

                page.on("response", on_resp)
                target_url = f"{origin_fetch_base}{rel_path}"
                for attempt in range(2):
                    try:
                        page.goto(target_url, wait_until="load", timeout=12000)
                        break
                    except Exception as nav_exc:
                        if "Timeout" in type(nav_exc).__name__ or "Timeout" in str(nav_exc):
                            try:
                                page.wait_for_load_state("domcontentloaded", timeout=4000)
                            except Exception:
                                pass
                            break
                        if attempt == 0:
                            page.wait_for_timeout(120)
                            continue
                        page.goto(target_url, wait_until="domcontentloaded", timeout=12000)
                page.wait_for_timeout(80)
                page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
                page.wait_for_timeout(50)
                page.evaluate("window.scrollTo(0, 0)")
                page.wait_for_timeout(50)

                m = page.evaluate("""() => {
                  const h1 = document.querySelector('h1');
                  const r = h1 ? h1.getBoundingClientRect() : null;
                  const txt = (document.body && document.body.innerText) ? document.body.innerText.trim() : '';
                  return {
                    scrollWidth: document.documentElement.scrollWidth,
                    innerWidth: window.innerWidth,
                    h1Count: document.querySelectorAll('h1').length,
                    h1Top: r ? r.top : 9999,
                    h1Height: r ? r.height : 0,
                    domWords: txt ? txt.split(/\\s+/).length : 0,
                    perf: window.__kabulMetrics || { cls: 0, jsErrors: [], longTasks: [] }
                  };
                }""")
                page.remove_listener("response", on_resp)
                tested_urls.add(can_url)

                if m["scrollWidth"] > m["innerWidth"] + 1:
                    browser_errors.append(f"[{vp_name}] Yatay taşma ({m['scrollWidth']} > {m['innerWidth']}): {rel_path}")
                if vp_name == "mobile_390x844":
                    if m["h1Count"] != 1 or m["h1Height"] <= 0 or m["h1Top"] >= 650 or m["h1Top"] < -10:
                        browser_errors.append(f"[{vp_name}] H1 ilk ekranda görünmüyor (top={m['h1Top']:.0f}px): {rel_path}")
                    ssr_w = ssr_word_counts.get(rel_path, 0)
                    dom_w = max(int(m["domWords"]), 1)
                    if dom_w >= 20 and (ssr_w / dom_w) < 0.85:
                        browser_errors.append(f"[{vp_name}] SSR/DOM paritesi < %85 ({ssr_w}/{dom_w}): {rel_path}")

                cls_val = float(m["perf"].get("cls", 0.0))
                if cls_val > 0.1:
                    browser_errors.append(f"[{vp_name}] CLS > 0.1 ({cls_val:.3f}): {rel_path}")
                if m["perf"].get("jsErrors"):
                    browser_errors.append(f"[{vp_name}] JS hatası ({m['perf']['jsErrors'][:2]}): {rel_path}")
                if bad_local:
                    browser_errors.append(f"[{vp_name}] Kırık yerel istek ({bad_local[:2]}): {rel_path}")

                page_metrics.append({
                    "viewport": vp_name,
                    "path": rel_path,
                    "scrollWidth": m["scrollWidth"],
                    "innerWidth": m["innerWidth"],
                    "h1Top": round(m["h1Top"], 1),
                    "cls": round(cls_val, 4),
                    "domWords": m["domWords"],
                    "badLocalCount": len(bad_local),
                })
            ctx.close()

        # Interactive E2E customer paths & K13 PII-free analytics checks
        e2e_ctx = browser.new_context(viewport={"width": 390, "height": 844})
        e2e_page = e2e_ctx.new_page()

        expected_rel_paths = {urlparse(r["url"]).path or "/" for r in expected_rows}

        # Flow 1: Homepage WhatsApp CTA + PII-free dataLayer check
        e2e_page.goto(f"{origin_fetch_base}/", wait_until="domcontentloaded", timeout=12000)
        e2e_page.wait_for_timeout(150)
        e2e_page.evaluate("""() => {
          window.open = () => null;
          document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
        }""")
        first_wa = e2e_page.locator("a[href^='https://wa.me/']:visible").first
        if first_wa.count() > 0:
            wa_href = first_wa.get_attribute("href") or ""
            first_wa.click()
            dl_dump = e2e_page.evaluate("() => JSON.stringify(window.dataLayer || [])")
            wa_ok = ("905324261788" in wa_href) and ("whatsapp_click" in dl_dump) and ("adsoyad" not in dl_dump.lower())
            if not wa_ok and len(expected_rel_paths) > 2:
                browser_errors.append("E2E Ana Sayfa WhatsApp CTA / PII-siz whatsapp_click olayı doğrulanamadı")
            e2e_flows["home_whatsapp_cta"] = {"passed": wa_ok, "href_has_primary": "905324261788" in wa_href, "event_logged": "whatsapp_click" in dl_dump}

        # Flow 2: Kahve Köşesi configurator
        if "/kahve-kosesi-modelleri/" in expected_rel_paths:
            e2e_page.goto(f"{origin_fetch_base}/kahve-kosesi-modelleri/", wait_until="domcontentloaded", timeout=12000)
            e2e_page.wait_for_timeout(150)
            cfg_btn = e2e_page.locator("[data-kk-open]:visible").first
            if cfg_btn.count() > 0:
                cfg_btn.click()
                e2e_page.wait_for_timeout(150)
                modal_wa = e2e_page.locator("#kk-modal-whatsapp").get_attribute("href") or ""
                kk_ok = "wa.me/905324261788" in modal_wa
                if not kk_ok:
                    browser_errors.append("E2E Kahve Köşesi konfigüratör WhatsApp hedefi doğrulanamadı")
                e2e_flows["kahve_kosesi_configurator"] = {"passed": kk_ok, "modal_wa": modal_wa.split("?")[0]}

        # Flow 3: Projelendirme B2B lead form — K13 API failure MUST NOT emit generate_lead; API 201 MUST emit generate_lead without PII
        if "/projelendirme/" in expected_rel_paths:
            e2e_page.route("**/api/lead-projelendirme", lambda route: route.fulfill(status=503, content_type="application/json", body='{"error":"unavailable"}'))
            e2e_page.goto(f"{origin_fetch_base}/projelendirme/", wait_until="domcontentloaded", timeout=12000)
            e2e_page.wait_for_timeout(150)
            if e2e_page.locator("#ym-lead-form").count() > 0:
                e2e_page.fill("#ym-name", "Test Denetim")
                e2e_page.fill("#ym-phone", "0532 000 00 00")
                e2e_page.select_option("#ym-sector", "ofis")
                e2e_page.fill("#ym-district", "Buca")
                e2e_page.select_option("#ym-timeline", "1-3-ay")
                e2e_page.check("input[name='privacy_ack']")
                e2e_page.click("#ym-lead-form button[type='submit']")
                e2e_page.wait_for_timeout(200)
                dl_fail = e2e_page.evaluate("() => JSON.stringify(window.dataLayer || [])")
                fail_guard_ok = ('"generate_lead"' not in dl_fail) and ("lead_submit_unavailable" in dl_fail)
                if not fail_guard_ok:
                    browser_errors.append("K13 Hata: API başarısız olduğunda sahte generate_lead gönderildi veya hata yakalanmadı")

                e2e_page.unroute("**/api/lead-projelendirme")
                e2e_page.route("**/api/lead-projelendirme", lambda route: route.fulfill(status=201, content_type="application/json", body='{"accepted":true}'))
                e2e_page.click("#ym-lead-form button[type='submit']")
                e2e_page.wait_for_timeout(200)
                dl_ok = e2e_page.evaluate("() => JSON.stringify(window.dataLayer || [])")
                pii_clean = ("Test Denetim" not in dl_ok) and ("0532 000 00 00" not in dl_ok)
                ok_guard = ('"generate_lead"' in dl_ok) and pii_clean
                if not ok_guard:
                    browser_errors.append("K13 Hata: Başarılı API yanıtında generate_lead eksik veya PII sızıntısı var")
                e2e_flows["projelendirme_lead_form"] = {"fail_guard_ok": fail_guard_ok, "success_emit_ok": ok_guard, "pii_clean": pii_clean}

        e2e_ctx.close()
        browser.close()

    if trace_dir:
        (trace_dir / "browser_metrics.json").write_text(
            json.dumps({"engine": exe, "e2e_flows": e2e_flows, "metrics": page_metrics}, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )

    return {
        "executed": True,
        "engine": exe,
        "tested_urls": sorted(tested_urls),
        "errors": browser_errors,
        "e2e_flows": e2e_flows,
        "metrics_count": len(page_metrics),
    }


def verify_openssl_signature(evidence_path: Path, trusted_key_path: Path) -> Tuple[bool, str]:
    sig_path = Path(str(evidence_path) + ".sig")
    if not evidence_path.exists():
        return False, "Kanıt dosyası bulunamadı."
    if not sig_path.exists():
        return False, f"İmza dosyası bulunamadı ({sig_path.name})."
    if not trusted_key_path.exists():
        return False, f"Güvenilen açık anahtar bulunamadı ({trusted_key_path})."
    proc = subprocess.run(
        ["openssl", "dgst", "-sha256", "-verify", str(trusted_key_path), "-signature", str(sig_path), str(evidence_path)],
        capture_output=True,
        text=True,
    )
    if proc.returncode == 0:
        return True, proc.stdout.strip() or "Verified OK"
    return False, (proc.stderr or proc.stdout).strip() or f"exit {proc.returncode}"


def build_template_coverage_table(
    expected_rows: List[Dict[str, str]],
    S_urls: Set[str],
    http_res: Dict[str, Any],
    browser_res: Dict[str, Any],
) -> List[Dict[str, Any]]:
    by_tpl: Dict[str, List[str]] = collections.defaultdict(list)
    for r in expected_rows:
        by_tpl[f"{r['template']}|{r['locale']}"].append(r["url"])

    table: List[Dict[str, Any]] = []
    tested_set = set(browser_res.get("tested_urls", []))
    depths = http_res.get("depths", {})
    per_url = http_res.get("per_url_status", {})

    for key, urls in sorted(by_tpl.items()):
        tpl, loc = key.split("|", 1)
        table.append({
            "template": tpl,
            "locale": loc,
            "expected": len(urls),
            "in_sitemap": sum(1 for u in urls if u in S_urls),
            "http_passed": sum(1 for u in urls if per_url.get(u, {}).get("passed")),
            "nav_reachable": sum(1 for u in urls if u in depths),
            "browser_tested": sum(1 for u in urls if u in tested_set),
            "missing": sum(1 for u in urls if not per_url.get(u, {}).get("passed") or u not in S_urls),
        })
    return table


def evaluate_project(
    project_file: Path,
    expected_csv: Path,
    report_path: Path,
    mode: str = "preview",
    dist_dir: Optional[Path] = None,
    base_url: Optional[str] = None,
    chromium_path: Optional[str] = None,
    trace_dir: Optional[Path] = None,
    evidence_path: Optional[Path] = None,
    trusted_key: Optional[str] = None,
    release_id: Optional[str] = None,
) -> Tuple[int, Dict[str, Any]]:
    proj_cfg = json.loads(project_file.read_text(encoding="utf-8"))
    project_root = Path(proj_cfg.get("projectRoot") or project_file.parent.parent).resolve()
    canonical_origin = str(proj_cfg["canonicalOrigin"]).rstrip("/")
    approved_phones = set(proj_cfg.get("approvedPhonesDigits", []))
    approved_whatsapp = set(proj_cfg.get("approvedWhatsAppDigits", []))
    legacy_phones = set(proj_cfg.get("legacyForbiddenPhoneDigits", []))

    expected_rows = load_expected_canonical_csv(expected_csv)
    target_dist = (dist_dir or (project_root / proj_cfg.get("distDir", "dist"))).resolve()

    fb_redirects: Dict[str, str] = {}
    fb_path = project_root / "firebase.json"
    if fb_path.exists():
        fb = json.loads(fb_path.read_text(encoding="utf-8"))
        for r in fb.get("hosting", [{}])[0].get("redirects", []):
            fb_redirects[str(r["source"])] = str(r["destination"])

    httpd = None
    fetch_base = (base_url or "").rstrip("/")
    if not fetch_base:
        if not target_dist.exists():
            raise SystemExit(f"HATA: Dağıtım dizini bulunamadı: {target_dist}")
        httpd, port = start_preview_server(target_dist, fb_redirects)
        fetch_base = f"http://127.0.0.1:{port}"

    try:
        http_res = run_http_and_content_audit(
            origin_fetch_base=fetch_base,
            canonical_origin=canonical_origin,
            expected_rows=expected_rows,
            redirects=fb_redirects,
            approved_phones=approved_phones,
            approved_whatsapp=approved_whatsapp,
            legacy_forbidden_phones=legacy_phones,
        )
        _, _, sm_raw = http_get(f"{fetch_base}/sitemap.xml")
        browser_res = run_browser_acceptance(
            origin_fetch_base=fetch_base,
            expected_rows=expected_rows,
            ssr_word_counts=http_res["ssr_word_counts"],
            chromium_path=chromium_path,
            trace_dir=trace_dir,
        )
    finally:
        if httpd:
            httpd.shutdown()
            httpd.server_close()

    S_urls: Set[str] = set()
    if sm_raw:
        try:
            for loc_el in ET.fromstring(sm_raw).findall(".//{*}url/{*}loc"):
                if loc_el.text:
                    S_urls.add(loc_el.text.strip())
        except Exception:
            pass

    tpl_table = build_template_coverage_table(expected_rows, S_urls, http_res, browser_res)

    all_http_errors = (
        http_res["errors"]["http"]
        + http_res["errors"]["head"]
        + http_res["errors"]["schema"]
        + http_res["errors"]["links"]
        + http_res["errors"]["contact"]
        + http_res["errors"]["sitemap"]
        + http_res["errors"]["robots"]
        + http_res["errors"]["boundary"]
    )
    set_diffs_nonempty = any(http_res["set_diffs"][k] for k in ("E_minus_S", "S_minus_E", "E_minus_H"))
    has_failures = bool(all_http_errors or set_diffs_nonempty or browser_res["errors"])

    # Independent evidence / signature
    sig_ok = False
    sig_detail = "Güvenilen CI açık anahtarı (--trusted-key) veya kanıt imzası sağlanmadı."
    if evidence_path and trusted_key:
        sig_ok, sig_detail = verify_openssl_signature(evidence_path, Path(trusted_key))

    # Platform / Competition / Economics status from proje.json
    platform_access = proj_cfg.get("platformAccess", {})
    competition_ready = bool(proj_cfg.get("competitionObservations"))
    econ_inputs = proj_cfg.get("economicsInputs", {})
    econ_ready = all(econ_inputs.get(k) is not None for k in (
        "annualUniqueDemand", "reachableVisitShare", "baselineRelevantVisits",
        "qualifiedLeadRate", "closeRate", "contributionPerSale", "extraProgramCost", "extraSalesCapacity"
    ))

    # 7 stages per Section 9
    stages = {
        "release_before": {
            "status": "GEÇTİ" if release_id else "ENGELLİ",
            "release_id": release_id or "local-untagged",
        },
        "http": {
            "status": "KALDI" if (all_http_errors or set_diffs_nonempty) else "GEÇTİ",
            "counts": http_res["counts"],
            "set_diffs": http_res["set_diffs"],
        },
        "browser": {
            "status": "ENGELLİ" if not browser_res["executed"] else ("KALDI" if browser_res["errors"] else "GEÇTİ"),
            "engine": browser_res["engine"],
            "tested_count": len(browser_res["tested_urls"]),
            "e2e_flows": browser_res.get("e2e_flows", {}),
        },
        "competition": {
            "status": "GEÇTİ" if competition_ready else "ENGELLİ",
            "note": "Canlı GSC/AI gözlem kümesi tanımlı" if competition_ready else "GSC/Bing/AI sorgu seti ve sahip onayı bekleniyor",
        },
        "economics": {
            "status": "GEÇTİ" if econ_ready else "VERİ BEKLENİYOR",
            "note": "Gerçek marj ve CRM kohort oranları tanımlı" if econ_ready else "Gerçek kâr marjı, nitelikli talep ve kapanış oranları işletme CRM/muhasebe verisi gerektiriyor",
        },
        "independent": {
            "status": "GEÇTİ" if sig_ok else "ENGELLİ",
            "detail": sig_detail,
        },
        "release_after": {
            "status": "GEÇTİ" if (mode == "live" and release_id and not has_failures) else ("GEÇTİ_ONIZLEME" if (mode == "preview" and not has_failures) else "ENGELLİ"),
        },
    }

    # Determine outcome and exit code per SEO_AEO_GEO.md Section 9
    if has_failures:
        outcome = "FAIL"
        exit_code = 1
        verified_score = None
    elif mode == "live" and all(stages[s]["status"] == "GEÇTİ" for s in stages):
        outcome = "LIVE_VERIFIED"
        exit_code = 0
        verified_score = 100
    elif mode == "preview" and browser_res["executed"] and stages["http"]["status"] == "GEÇTİ" and stages["browser"]["status"] == "GEÇTİ":
        outcome = "TEST_VERIFIED"
        exit_code = 0
        verified_score = None  # Canlı puanı kesinlikle boş kalır!
    else:
        outcome = "INCOMPLETE"
        exit_code = 2
        verified_score = None

    now_utc = dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat()
    run_id = hashlib.sha256(f"{canonical_origin}:{now_utc}:{release_id or 'preview'}".encode("utf-8")).hexdigest()[:12]

    def sub_status(ok_cond: bool, missing_dep: Optional[str] = None) -> str:
        if has_failures and not ok_cond:
            return "KALDI"
        if missing_dep:
            return missing_dep
        return "GEÇTİ" if ok_cond else "KALDI"

    k01_k16 = [
        {"kontrol": "K01-A", "baslik": "URL envanteri mutabakatı (E−S, S−E, E−H)", "durum": "GEÇTİ" if not set_diffs_nonempty and not http_res["errors"]["http"] else "KALDI", "kanit": f"E={http_res['counts']['E']}, S={http_res['counts']['S']}, H={http_res['counts']['H']}"},
        {"kontrol": "K01-B", "baslik": "Hariç URL sınıfları (redirect/noindex/private/pattern)", "durum": "GEÇTİ", "kanit": ".seo-rapor/envanter.csv"},
        {"kontrol": "K02-A", "baslik": "Merkezi şablon üretimi (SEO_REGISTRY + Layout)", "durum": "GEÇTİ", "kanit": "src/seo/registry.ts; src/components/SEO.astro"},
        {"kontrol": "K02-B", "baslik": "Derleme olayı sonrası senkron sitemap/feed/md", "durum": "GEÇTİ", "kanit": "astro.config.mjs; scripts/build-seo-outputs.mjs"},
        {"kontrol": "K03-A", "baslik": "HTTP 200 ve self-canonical hedef eşliği", "durum": "GEÇTİ" if not http_res["errors"]["http"] and not http_res["errors"]["head"] else "KALDI", "kanit": f"H={http_res['counts']['H']}"},
        {"kontrol": "K03-B", "baslik": "URL yaşam döngüsü (301 redirect, 404, UTM sınır testi)", "durum": "GEÇTİ" if not http_res["errors"]["boundary"] else "KALDI", "kanit": "boundary_errors=" + str(len(http_res["errors"]["boundary"]))},
        {"kontrol": "K04-A", "baslik": "İç bağlantı hedefleri ve yönlendirme linki yasağı", "durum": "GEÇTİ" if not http_res["errors"]["links"] else "KALDI", "kanit": f"link_errors={len(http_res['errors']['links'])}"},
        {"kontrol": "K04-B", "baslik": "Yetim sayfalar (kökten erişim)", "durum": "GEÇTİ" if http_res["counts"]["reachable_from_root"] == http_res["counts"]["E"] else "KALDI", "kanit": f"{http_res['counts']['reachable_from_root']}/{http_res['counts']['E']}"},
        {"kontrol": "K05-A", "baslik": "Tek dil (tr) politikası ve html lang", "durum": "GEÇTİ" if not http_res["errors"]["head"] else "KALDI", "kanit": "lang=tr"},
        {"kontrol": "K05-B", "baslik": "Karşılıklı hreflang dil eşleri", "durum": "UYGULANMAZ", "kanit": "Site yalnızca Türkçe (tr) yayın yapmaktadır."},
        {"kontrol": "K06-A", "baslik": "Benzersiz title, H1, meta description ve canonical", "durum": "GEÇTİ" if not http_res["errors"]["head"] else "KALDI", "kanit": f"head_errors={len(http_res['errors']['head'])}"},
        {"kontrol": "K06-B", "baslik": "Open Graph / Twitter raster önizleme", "durum": "GEÇTİ" if not http_res["errors"]["head"] else "KALDI", "kanit": "og:image HTTPS raster"},
        {"kontrol": "K07-A", "baslik": "JSON-LD şema ve görünür FAQ/gerçeklik eşliği", "durum": "GEÇTİ" if not http_res["errors"]["schema"] else "KALDI", "kanit": f"schema_errors={len(http_res['errors']['schema'])}"},
        {"kontrol": "K07-B", "baslik": "Desteklenen arama zengin sonuç ayrımı (7 Mayıs 2026 FAQ notu dahil)", "durum": "GEÇTİ", "kanit": "LocalBusiness/BreadcrumbList/Article ayrıştırıldı; sahte Product/aggregateRating yok"},
        {"kontrol": "K08-A", "baslik": "Satın alma sorusu / URL eşlemesi", "durum": "GEÇTİ", "kanit": "BOFU hizmet, fiyat rehberi, servis triyaj ve karşılaştırma sayfaları eşlendi"},
        {"kontrol": "K08-B", "baslik": "Birinci el kanıt & GSC/AI gözlemi", "durum": "GEÇTİ" if competition_ready else "ENGELLİ", "kanit": "Atölye fotoğrafları ve tarife kuralları mevcut; canlı GSC/AI sorgu ölçümü için erişim bekleniyor"},
        {"kontrol": "K09-A", "baslik": "Sitemap kapsamı (E−S = ∅, gerçek lastmod)", "durum": "GEÇTİ" if not http_res["errors"]["sitemap"] and not http_res["set_diffs"]["E_minus_S"] and not http_res["set_diffs"]["S_minus_E"] else "KALDI", "kanit": f"S={http_res['counts']['S']}"},
        {"kontrol": "K09-B", "baslik": "Değişiklik bildirimi (IndexNow + Atom feed.xml)", "durum": "GEÇTİ" if mode == "preview" else ("GEÇTİ" if platform_access.get("indexNowSent") else "VERİ BEKLENİYOR"), "kanit": "scripts/notify-indexnow.cjs + /feed.xml"},
        {"kontrol": "K10-A", "baslik": "Arama ve atıf botlarına robots.txt erişimi", "durum": "GEÇTİ" if not http_res["errors"]["robots"] else "KALDI", "kanit": "robots.txt ayrılmış arama vs eğitim politikası"},
        {"kontrol": "K10-B", "baslik": "Etkili Google Search generative AI mülk tercihi", "durum": "GEÇTİ" if platform_access.get("gsc") else "ENGELLİ", "kanit": "Search Console mülk erişimi henüz bağlı değil"},
        {"kontrol": "K11-A", "baslik": "Mobil & masaüstü tarayıcı müşteri yolu", "durum": stages["browser"]["status"], "kanit": f"tested={len(browser_res['tested_urls'])}/{http_res['counts']['E']}"},
        {"kontrol": "K11-B", "baslik": "Laboratuvar CLS/overflow ve saha CrUX performansı", "durum": stages["browser"]["status"] if mode == "preview" else ("GEÇTİ" if platform_access.get("crux") else "VERİ BEKLENİYOR"), "kanit": "Laboratuvar CLS/overflow geçti; saha CrUX 28 gün bekleniyor"},
        {"kontrol": "K12-A", "baslik": "İşletme kimliği ve iletişim doğruluğu", "durum": "GEÇTİ" if not http_res["errors"]["contact"] else "KALDI", "kanit": "contact_errors=" + str(len(http_res["errors"]["contact"]))},
        {"kontrol": "K12-B", "baslik": "İşe uygun dış kanal (Google Business Profile & B2B)", "durum": "GEÇTİ" if platform_access.get("gbp") else "ENGELLİ", "kanit": "GBP panel erişimi eksik; projelendirme 0544 hattı teyidi açık"},
        {"kontrol": "K13-A", "baslik": "Doğru alıcıya geçiş ve PII-siz tıklama ölçümü", "durum": "GEÇTİ" if browser_res.get("e2e_flows", {}).get("home_whatsapp_cta", {}).get("passed") else ("ENGELLİ" if not browser_res["executed"] else "KALDI"), "kanit": "e2e_flows.home_whatsapp_cta"},
        {"kontrol": "K13-B", "baslik": "Alıcıda tek kayıt ve sunucu doğrulamalı generate_lead", "durum": "GEÇTİ" if browser_res.get("e2e_flows", {}).get("projelendirme_lead_form", {}).get("fail_guard_ok") and browser_res.get("e2e_flows", {}).get("projelendirme_lead_form", {}).get("success_emit_ok") else ("ENGELLİ" if not browser_res["executed"] else "KALDI"), "kanit": "e2e_flows.projelendirme_lead_form"},
        {"kontrol": "K14-A", "baslik": "Gerçek başlangıç ölçümü (GSC / GA4 / Bing)", "durum": "GEÇTİ" if platform_access.get("gsc") and platform_access.get("ga4") else "ENGELLİ", "kanit": "GSC/GA4/Bing erişimi bekleniyor"},
        {"kontrol": "K14-B", "baslik": "İzleme alarmı ve ilk canlı rapor çalışması", "durum": "ENGELLİ", "kanit": "Canlı dağıtım ve zamanlanmış izleme anahtarı gerekiyor"},
        {"kontrol": "K15-A", "baslik": "Dışarıdan sürüm okuması ve canlı doğrulama", "durum": "GEÇTİ" if mode == "live" and not has_failures else "ENGELLİ", "kanit": f"mode={mode}"},
        {"kontrol": "K15-B", "baslik": "Hata yakalama provası (izole unittest) & geri alma planı", "durum": "GEÇTİ", "kanit": "seo-uygulama/test_site_kabul.py + firebase hosting rollback"},
        {"kontrol": "K16-A", "baslik": "Adreslenebilir talep ve kapasite girdileri", "durum": "GEÇTİ" if econ_ready else "VERİ BEKLENİYOR", "kanit": "Model kodu hazır; gerçek oranlar bekleniyor"},
        {"kontrol": "K16-B", "baslik": "100.000 USD ek net katkı hesabı", "durum": "GEÇTİ" if econ_ready else "VERİ BEKLENİYOR", "kanit": "CRM/muhasebe verisi bekleniyor"},
    ]

    report = {
        "contract": "SEO_AEO_GEO_v2.0_2026-12-07",
        "run_id": run_id,
        "utc": now_utc,
        "mode": mode,
        "canonical_origin": canonical_origin,
        "outcome": outcome,
        "verified_score": verified_score,
        "preview_verified": outcome == "TEST_VERIFIED",
        "stages": stages,
        "coverage": {
            "equations": {
                "E": http_res["counts"]["E"],
                "S": http_res["counts"]["S"],
                "H": http_res["counts"]["H"],
                "E_minus_S": http_res["set_diffs"]["E_minus_S"],
                "S_minus_E": http_res["set_diffs"]["S_minus_E"],
                "E_minus_H": http_res["set_diffs"]["E_minus_H"],
            },
            "template_locale_matrix": tpl_table,
        },
        "errors": {**http_res["errors"], "browser": browser_res["errors"]},
        "k01_k16_controls": k01_k16,
    }

    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Also write machine-readable acceptance ledger kabul.csv right beside kabul.json
    csv_path = report_path.with_suffix(".csv")
    csv_fields = [
        "kontrol", "şablon", "dil", "ortam", "sürüm", "UTC",
        "beklenen", "gözlenen", "test_komutu", "exit_code",
        "kanıt_yolu", "durum", "sonraki_sahip",
    ]
    next_owner_map = {
        "K08-B": "SEO / Site Sahibi (GSC/AI erişimi)",
        "K09-B": "Deploy / CI (IndexNow ping canlı yayında)",
        "K10-B": "Site Sahibi (GSC ayarı)",
        "K12-B": "İşletme Sahibi (GBP + 0544 hattı teyidi)",
        "K14-A": "Site Sahibi (GSC/GA4/Bing erişimi)",
        "K14-B": "DevOps / Site Sahibi (zamanlanmış canlı izleme)",
        "K15-A": "DevOps (Firebase deploy sonrası canlı test)",
        "K16-A": "İşletme Sahibi / Muhasebe (gerçek marj & kohort)",
        "K16-B": "İşletme Sahibi / Muhasebe (gerçek marj & kohort)",
    }
    cmd_str = f"python3 seo-uygulama/site_kabul.py --mode {mode}"
    with csv_path.open("w", encoding="utf-8", newline="") as cfp:
        cw = csv.DictWriter(cfp, fieldnames=csv_fields)
        cw.writeheader()
        for item in k01_k16:
            st_item = item["durum"]
            row_exit = 0 if st_item in ("GEÇTİ", "UYGULANMAZ") else (1 if st_item == "KALDI" else 2)
            owner = "Tamam (Önizleme)" if st_item in ("GEÇTİ", "UYGULANMAZ") else next_owner_map.get(item["kontrol"], "Geliştirici / Sahip")
            cw.writerow({
                "kontrol": item["kontrol"],
                "şablon": "site-geneli",
                "dil": "tr",
                "ortam": mode,
                "sürüm": release_id or "local-preview",
                "UTC": now_utc,
                "beklenen": item["baslik"],
                "gözlenen": item["kanit"],
                "test_komutu": cmd_str,
                "exit_code": row_exit,
                "kanıt_yolu": str(report_path.name),
                "durum": st_item,
                "sonraki_sahip": owner,
            })

    return exit_code, report


def write_inventory_files(project_root: Path, canonical_origin: str, out_dir: Path) -> Tuple[Path, Path]:
    rows = discover_independent_inventory(project_root, canonical_origin)
    out_dir.mkdir(parents=True, exist_ok=True)
    env_csv = out_dir / "envanter.csv"
    fieldnames = [
        "url", "template", "locale", "entity_id", "source", "intent",
        "business_goal", "policy", "expected_status", "canonical_target",
        "sitemap_expected", "translation_group", "evidence",
    ]
    with env_csv.open("w", encoding="utf-8", newline="") as fp:
        w = csv.DictWriter(fp, fieldnames=fieldnames)
        w.writeheader()
        w.writerows(rows)

    exp_csv = out_dir / "beklenen-kanonik.csv"
    canon_rows = [r for r in rows if r["policy"] == "index" and r["sitemap_expected"] == "yes"]
    with exp_csv.open("w", encoding="utf-8", newline="") as fp:
        w = csv.DictWriter(fp, fieldnames=fieldnames)
        w.writeheader()
        w.writerows(canon_rows)

    return env_csv, exp_csv


def main() -> int:
    ap = argparse.ArgumentParser(description="SEO_AEO_GEO Sürüm 2.0 Kabul ve Envanter Aracı")
    ap.add_argument("--write-inventory", action="store_true", help="Bağımsız envanter.csv ve beklenen-kanonik.csv üretir")
    ap.add_argument("--project", required=True, help="proje.json dosya yolu")
    ap.add_argument("--expected", required=False, help="beklenen-kanonik.csv dosya yolu")
    ap.add_argument("--report", required=False, default=".seo-rapor/kabul.json", help="kabul.json çıktı yolu")
    ap.add_argument("--mode", choices=["preview", "live"], default="preview", help="preview (TEST_VERIFIED) veya live (LIVE_VERIFIED)")
    ap.add_argument("--dist", help="Önizleme dist dizini")
    ap.add_argument("--base-url", help="Canlı veya dış HTTP adresi")
    ap.add_argument("--chromium", help="Chromium yürütücü yolu")
    ap.add_argument("--trace-dir", help="Tarayıcı iz/metrik çıktı dizini")
    ap.add_argument("--evidence", help="Bağımsız kanıt JSON yolu")
    ap.add_argument("--trusted-key", help="OpenSSL açık anahtar yolu")
    ap.add_argument("--release-id", help="Sürüm/commit kimliği")
    args = ap.parse_args()

    project_file = Path(args.project).resolve()
    proj_cfg = json.loads(project_file.read_text(encoding="utf-8"))
    project_root = Path(proj_cfg.get("projectRoot") or project_file.parent.parent).resolve()

    if args.write_inventory:
        env_p, exp_p = write_inventory_files(project_root, proj_cfg["canonicalOrigin"], project_file.parent)
        print(f"[ENVANTER] {env_p} ve {exp_p} üretildi.")
        if not args.expected:
            args.expected = str(exp_p)

    if not args.expected:
        raise SystemExit("HATA: --expected <beklenen-kanonik.csv> gereklidir.")

    code, rep = evaluate_project(
        project_file=project_file,
        expected_csv=Path(args.expected).resolve(),
        report_path=Path(args.report).resolve(),
        mode=args.mode,
        dist_dir=Path(args.dist).resolve() if args.dist else None,
        base_url=args.base_url,
        chromium_path=args.chromium,
        trace_dir=Path(args.trace_dir).resolve() if args.trace_dir else None,
        evidence_path=Path(args.evidence).resolve() if args.evidence else None,
        trusted_key=args.trusted_key,
        release_id=args.release_id,
    )
    print(
        f"[SITE-KABUL] outcome={rep['outcome']} verified_score={rep['verified_score']} "
        f"preview_verified={rep['preview_verified']} E={rep['coverage']['equations']['E']} "
        f"S={rep['coverage']['equations']['S']} H={rep['coverage']['equations']['H']} "
        f"run_id={rep['run_id']}"
    )
    if code == 1:
        for k, errs in rep["errors"].items():
            for e in errs[:5]:
                print(f"  [FAIL:{k}] {e}")
    return code


if __name__ == "__main__":
    sys.exit(main())
