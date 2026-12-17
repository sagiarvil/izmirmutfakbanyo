import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(process.cwd(), 'dist');
const results = [];

function check(name, fn) {
  try {
    fn();
    results.push({ test: name, status: 'PASS' });
  } catch (err) {
    results.push({ test: name, status: 'FAIL', reason: err.message });
  }
}

const projelendirmeHtmlPath = path.join(DIST, 'projelendirme', 'index.html');
let html = '';
check('P0-11: Projelendirme index.html mevcut ve > 5KB', () => {
  assert.ok(fs.existsSync(projelendirmeHtmlPath));
  html = fs.readFileSync(projelendirmeHtmlPath, 'utf-8');
  assert.ok(html.length > 5000);
});

check('P0-13: Tek ve doğru canonical URL', () => {
  const matches = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']https:\/\/yesilaymutfak\.com\/projelendirme\/["']/gi) || [];
  assert.equal(matches.length, 1);
});

check('P0-19: Tekil H1 başlığı', () => {
  const h1s = html.match(/<h1(?:\s|>)/gi) || [];
  assert.equal(h1s.length, 1);
  assert.ok(html.includes('İzmir Ticari Mekân'));
});

check('P0-18: Tekil Title ve registry ile eşleşen etiket', () => {
  const titles = html.match(/<title(?:\s|>)/gi) || [];
  assert.equal(titles.length, 1);
  assert.ok(html.includes('İzmir Ticari Mekân Projelendirme Fit-Out | Yeşilay Mutfak'));
});

check('P0-14: Sayfada noindex bulunmaz (robots index/follow)', () => {
  assert.ok(!html.includes('content="noindex"'));
});

check('P0-21 & P0-22: JSON-LD geçerli, Organization, WebSite, WebPage/ItemPage, Service, BreadcrumbList içerir', () => {
  const jsonMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(jsonMatch);
  const data = JSON.parse(jsonMatch[1]);
  assert.ok(data['@graph'] && data['@graph'].length >= 4);
  const types = data['@graph'].map(x => Array.isArray(x['@type']) ? x['@type'].join(',') : x['@type']);
  assert.ok(types.some(t => t.includes('Service')));
  assert.ok(types.some(t => t.includes('WebPage')));
  assert.ok(types.some(t => t.includes('WebSite')));
  assert.ok(types.some(t => t.includes('BreadcrumbList')));
  assert.ok(types.some(t => t.includes('Organization') || t.includes('HomeAndConstructionBusiness')));
});

const mdPagePath = path.join(DIST, 'projelendirme', 'index.md');
check('P1-27: /projelendirme/index.md mevcut ve içerik eşdeğer', () => {
  assert.ok(fs.existsSync(mdPagePath));
  const text = fs.readFileSync(mdPagePath, 'utf-8');
  assert.ok(text.includes('Ticari Mekân'));
  assert.ok(text.includes('https://yesilaymutfak.com/projelendirme/'));
});

const llmsTxtPath = path.join(DIST, 'llms.txt');
check('P1-28: /llms.txt projelendirme ve Markdown bağlantılarını içerir', () => {
  assert.ok(fs.existsSync(llmsTxtPath));
  const text = fs.readFileSync(llmsTxtPath, 'utf-8');
  assert.ok(text.includes('/projelendirme/'));
  assert.ok(text.includes('/projelendirme/index.md'));
  assert.ok(text.includes('/llms-en.txt'));
});

check('P1-29: /llms-en.txt, /llms-full.txt, /robots.txt, /sitemap.xml mevcut ve BOM-suz UTF-8', () => {
  for (const name of ['llms.txt', 'llms-en.txt', 'llms-full.txt', 'robots.txt', 'sitemap.xml']) {
    const p = path.join(DIST, name);
    assert.ok(fs.existsSync(p), `${name} missing`);
    const buf = fs.readFileSync(p);
    assert.ok(!(buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf), `${name} has UTF-8 BOM`);
  }
  const enText = fs.readFileSync(path.join(DIST, 'llms-en.txt'), 'utf-8');
  assert.ok(enText.includes('https://yesilaymutfak.com/en/'));
  assert.ok(enText.includes('https://yesilaymutfak.com/llms.txt'));
});

check('P0-32: B2B Keşif & Proje Görüşmesi formu mevcut', () => {
  assert.ok(html.includes('id="ym-lead-form"'));
  assert.ok(html.includes('name="privacy_ack"'));
  assert.ok(html.includes('name="sector"'));
  assert.ok(html.includes('name="timeline"'));
  assert.ok(html.includes('/assets/lead-form.js'));
});

check('AEO/GEO: Sıkça Sorulan Sorular (FAQ) bölümü mevcut', () => {
  assert.ok(html.includes('Ticari Projelendirme &'));
  assert.ok(html.includes('Sık Sorulan Sorular'));
  assert.ok(html.includes('projelendirme ve fit-out bütçesi nasıl belirlenir?'));
});

check('Tasarım Bütünlüğü: 18 Seçkin Proje vitrini eksiksiz korunuyor', () => {
  assert.ok(html.includes('18 Seçkin Proje'));
  assert.ok(html.includes('VELUNOR'));
  assert.ok(html.includes('CASTERA'));
  assert.ok(html.includes('FİORİSA'));
});

console.log(JSON.stringify({ total: results.length, pass: results.filter(r => r.status === 'PASS').length, results }, null, 2));
if (results.some(r => r.status === 'FAIL')) {
  process.exit(1);
}
