// Read-only test after live deployment. Only uses Node 20+ built-in fetch.
import assert from 'node:assert/strict';

const BASE = (process.env.SITE_ORIGIN || 'https://yesilaymutfak.com').replace(/\/$/, '');
const target = `${BASE}/projelendirme/`;
const results = [];

async function check(name, run) {
  try {
    await run();
    results.push({ test: name, passed: true });
  } catch (e) {
    results.push({ test: name, passed: false, reason: e.message });
  }
}

await check('Root / HTTP 200 with HTML must-revalidate', async () => {
  const r = await fetch(`${BASE}/`, { redirect: 'manual' });
  assert.equal(r.status, 200);
  const cc = (r.headers.get('cache-control') || '').toLowerCase();
  assert.ok(cc.includes('must-revalidate'), `Unexpected Cache-Control: ${cc}`);
});

let html = '';
await check('Page HTTP 200 and substantial text', async () => {
  const r = await fetch(target, { redirect: 'follow' });
  assert.equal(r.status, 200);
  html = await r.text();
  assert.ok(html.length > 1000);
});

if (html) {
  await check('canonical same target', async () =>
    assert.match(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']https:\/\/yesilaymutfak\.com\/projelendirme\/["']/i)
  );
  await check('single H1 (warning if JS-only)', async () =>
    assert.equal((html.match(/<h1(?:\s|>)/ig) || []).length, 1)
  );
  await check('one <title>', async () =>
    assert.equal((html.match(/<title(?:\s|>)/ig) || []).length, 1)
  );
  await check('single canonical', async () =>
    assert.equal((html.match(/rel=["']canonical["']/ig) || []).length, 1)
  );
  await check('no index block', async () =>
    assert.doesNotMatch(html, /<meta[^>]+content=["'][^"']*noindex/ig)
  );
}

await check('sitemap contains target', async () => {
  const r = await fetch(`${BASE}/sitemap.xml`);
  assert.equal(r.status, 200);
  assert.ok((await r.text()).includes('/projelendirme/'));
});

await check('robots.txt separates search and training crawlers', async () => {
  const r = await fetch(`${BASE}/robots.txt`);
  assert.equal(r.status, 200);
  const txt = await r.text();
  assert.ok(txt.includes('OAI-SearchBot') && txt.includes('GPTBot') && txt.includes('Sitemap: https://yesilaymutfak.com/sitemap.xml'));
});

await check('markdown twin exists', async () => {
  const r = await fetch(`${BASE}/projelendirme/index.md`);
  assert.equal(r.status, 200);
  assert.ok((await r.text()).includes('Ticari Mekân'));
});

await check('301 redirect endpoint preserves canonical hop', async () => {
  const r = await fetch(`${BASE}/mutfak-dolabi/`, { redirect: 'manual' });
  assert.equal(r.status, 301);
  assert.ok((r.headers.get('location') || '').endsWith('/izmir-mutfak-dolabi-imalati/'));
});

await check('404 returns real 404 with noindex', async () => {
  const r = await fetch(`${BASE}/olmayan-sayfa-kontrol-404`, { redirect: 'manual' });
  assert.equal(r.status, 404);
  const xrt = (r.headers.get('x-robots-tag') || '').toLowerCase();
  const body = (await r.text()).toLowerCase();
  assert.ok(xrt.includes('noindex') || body.includes('noindex'));
});

console.log(JSON.stringify({ site: target, results }, null, 2));
if (results.some((x) => !x.passed)) process.exitCode = 1;
