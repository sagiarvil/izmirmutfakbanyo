/* Yeşilay Mutfak — Tier-0 Deterministic Turkish Typo-Tolerant AI Assistant Engine
 * Zero external API cost, zero PII telemetry (K13), lazy-loads /assets/asistan-kb.json on open.
 * Features: Turkish diacritic folding, suffix stemming, keyboard-typo Damerau-Levenshtein,
 * bigram/trigram Jaccard similarity, colloquial/misspelling synonym map, smart WhatsApp escalation.
 */
(function () {
  'use strict';

  const WA_BASE = 'https://wa.me/905324261788';
  const KB_URL = '/assets/asistan-kb.json?v=20261224b';

  const SYNONYMS = {
    mtfak: 'mutfak', mtfk: 'mutfak', mufak: 'mutfak', mutfk: 'mutfak', mutfa: 'mutfak',
    dlap: 'dolap', dolb: 'dolap', dolab: 'dolap', dolaplari: 'dolap', kabin: 'dolap',
    fyt: 'fiyat', fiat: 'fiyat', fiyati: 'fiyat', fiyatlar: 'fiyat', ucret: 'fiyat', ucreti: 'fiyat',
    para: 'fiyat', kaclira: 'fiyat', nekadar: 'fiyat', maliyet: 'fiyat', butce: 'fiyat', tl: 'fiyat',
    tezg: 'tezgah', tezga: 'tezgah', tezgahi: 'tezgah', mermer: 'tezgah', granit: 'tezgah',
    bnyo: 'banyo', bnayo: 'banyo', wc: 'banyo', tuvalet: 'banyo', dusa: 'banyo', dusakabin: 'banyo',
    khve: 'kahve', khave: 'kahve', kahfe: 'kahve', kafe: 'kahve', coffee: 'kahve', espresso: 'kahve',
    blkn: 'balkon', cambalkon: 'cam balkon', camblkn: 'cam balkon', giotin: 'giyotin', isicam: 'isicamli',
    grnt: 'garanti', garnti: 'garanti', garantisi: 'garanti',
    tslm: 'teslim', teslm: 'teslim', biter: 'teslim', nekadarsurer: 'teslim',
    nerde: 'adres', nerede: 'adres', nerdesiniz: 'adres', konum: 'adres', map: 'harita', maps: 'harita',
    yol: 'adres', tarif: 'adres', magaza: 'showroom', dukkan: 'showroom',
    tel: 'telefon', no: 'telefon', numara: 'telefon', wp: 'whatsapp', whatsap: 'whatsapp', watsap: 'whatsapp',
    mial: 'eposta', emial: 'eposta', mail: 'eposta', email: 'eposta',
    akrlk: 'akrilik', akrilk: 'akrilik', akirik: 'akrilik', lke: 'lake', memran: 'membran', membrn: 'membran',
    snta: 'sunta', suntalm: 'suntalam', mdf: 'mdf', mdflam: 'mdf',
    blm: 'blum', mntse: 'mentese', mentse: 'mentese',
    krsiyka: 'karsiyaka', karsyka: 'karsiyaka', bstnli: 'bostanli', mvs: 'mavisehir',
    brnva: 'bornova', ozknlr: 'ozkanlar', knk: 'konak', goztp: 'goztepe', alsnck: 'alsancak',
    nrldere: 'narlidere', gzlbc: 'guzelbahce', cesm: 'cesme', alacti: 'alacati', sirnyr: 'sirinyer',
    gardirop: 'gardirop', gardolap: 'gardirop', gardrop: 'gardirop', giyinme: 'gardirop',
    tvunitesi: 'tv unitesi', teve: 'tv', somne: 'somine',
    slm: 'merhaba', mrb: 'merhaba', meraba: 'merhaba', mrba: 'merhaba', selaam: 'merhaba', hi: 'merhaba',
    tsk: 'tesekkur', tesekur: 'tesekkur', saol: 'tesekkur', sagol: 'tesekkur', tskler: 'tesekkur',
    acikmi: 'saat', kacacak: 'saat', mesai: 'saat',
    tmr: 'tamir', bozuldu: 'tamir', kirildi: 'tamir', sarkiyor: 'tamir', sisti: 'tamir',
    kac: 'ne kadar', ucretsiz: 'ucretsiz', bedava: 'ucretsiz',
    taksit: 'odeme', kart: 'odeme', kredi: 'odeme', havale: 'odeme',
    ofis: 'ofis', klinik: 'klinik', magaza: 'magaza', dukkan: 'magaza', muteahhit: 'muteahhit',
    price: 'fiyat', cost: 'fiyat', kitchen: 'mutfak', bathroom: 'banyo', address: 'adres',
    location: 'adres', warranty: 'garanti', hours: 'saat', phone: 'telefon', villa: 'villa',
  };

  const STOPWORDS = new Set([
    've', 'ile', 'bir', 'bu', 'su', 'o', 'da', 'de', 'mi', 'mu', 'mı', 'mü', 'ne',
    'icin', 'için', 'gibi', 'kadar', 'cok', 'çok', 'var', 'yok', 'olan', 'olarak',
    'ben', 'sen', 'biz', 'siz', 'ama', 'fakat', 'ya', 'veya', 'hem', 'ki', 'en',
    'daha', 'bi', 'bize', 'size', 'beni', 'seni', 'is', 'the', 'a', 'an', 'in', 'to', 'of', 'for',
    'soru', 'sorusu', 'sorular', 'sorum', 'sormak', 'bilinmeyen', 'bilmiyorum', 'yardim', 'lutfen', 'acaba', 'merak', 'sey'
  ]);

  const SUFFIXES = [
    'larindan', 'lerinden', 'larimiz', 'lerimiz', 'mizdan', 'nizdan',
    'lari', 'leri', 'lar', 'ler', 'iniz', 'iniz', 'umuz', 'umuz',
    'dan', 'den', 'tan', 'ten', 'nin', 'nın', 'nun', 'nün', 'yim', 'yum',
    'yim', 'sun', 'sın', 'sınız', 'siniz', 'mus', 'muş', 'mis', 'miş',
    'lik', 'lık', 'luk', 'lük', 'yor', 'acak', 'ecek', 'dir', 'dır',
    'ya', 'ye', 'da', 'de', 'ta', 'te', 'yi', 'yı', 'si', 'sı', 'su', 'sü', 'in', 'ın'
  ];

  function fold(s) {
    return String(s || '')
      .replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/ı/g, 'i')
      .replace(/[^a-z0-9\- ]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function stem(w) {
    if (w.length <= 4) return w;
    for (let i = 0; i < SUFFIXES.length; i++) {
      const suf = SUFFIXES[i];
      if (w.length - suf.length >= 3 && w.endsWith(suf)) {
        return w.slice(0, -suf.length);
      }
    }
    return w;
  }

  function tokenize(s) {
    let f = fold(s);
    f = f.replace(/\bne kadar\b/g, 'nekadar');
    const raw = f.split(' ').filter(Boolean);
    const out = [];
    for (let i = 0; i < raw.length; i++) {
      const tok = raw[i];
      const mapped = SYNONYMS[tok] || tok;
      if (mapped.includes(' ')) {
        mapped.split(' ').forEach((p) => { if (!STOPWORDS.has(p)) out.push(p); });
        continue;
      }
      if (!STOPWORDS.has(mapped) && mapped.length >= 2) {
        out.push(mapped);
        const st = stem(mapped);
        if (st !== mapped && st.length >= 3) out.push(st);
      }
    }
    return Array.from(new Set(out));
  }

  function trigrams(s) {
    const f = '  ' + fold(s) + '  ';
    const set = new Set();
    for (let i = 0; i < f.length - 2; i++) set.add(f.slice(i, i + 3));
    return set;
  }

  function damerau(a, b) {
    const la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 2) return 99;
    if (!la) return lb;
    if (!lb) return la;
    const d = [];
    for (let i = 0; i <= la; i++) {
      d[i] = new Array(lb + 1);
      d[i][0] = i;
    }
    for (let j = 0; j <= lb; j++) d[0][j] = j;
    for (let i = 1; i <= la; i++) {
      for (let j = 1; j <= lb; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          v = Math.min(v, d[i - 2][j - 2] + 1);
        }
        d[i][j] = v;
      }
    }
    return d[la][lb];
  }

  let kbCache = null;
  let kbIndex = null;
  let kbLoading = null;

  async function loadKB() {
    if (kbIndex) return kbIndex;
    if (!kbLoading) {
      kbLoading = fetch(KB_URL, { credentials: 'omit' })
        .then((r) => {
          if (!r.ok) throw new Error('KB HTTP ' + r.status);
          return r.json();
        })
        .then((data) => {
          kbCache = data;
          const entries = data.entries || [];
          const df = new Map();
          const docs = entries.map((e) => {
            const qFold = fold(e.q);
            const tSet = new Set([...tokenize(e.q), ...(e.t || []).flatMap((tg) => tokenize(tg))]);
            tSet.forEach((tok) => df.set(tok, (df.get(tok) || 0) + 1));
            return { e, qFold, tSet, tg: trigrams(e.q + ' ' + (e.t || []).join(' ')) };
          });
          const idf = new Map();
          const N = docs.length || 1;
          df.forEach((cnt, tok) => idf.set(tok, Math.log(1 + (N - cnt + 0.5) / (cnt + 0.5))));
          const vocab = Array.from(df.keys()).filter((w) => w.length >= 4);
          kbIndex = { docs, idf, vocab, total: N };
          return kbIndex;
        });
    }
    return kbLoading;
  }

  function expandFuzzy(qTokens, vocab) {
    const out = new Set(qTokens);
    for (let i = 0; i < qTokens.length; i++) {
      const qt = qTokens[i];
      if (qt.length < 4) continue;
      const maxDist = qt.length >= 7 ? 2 : 1;
      for (let j = 0; j < vocab.length; j++) {
        const vw = vocab[j];
        if (Math.abs(vw.length - qt.length) > maxDist) continue;
        if (vw[0] !== qt[0] && vw[1] !== qt[1]) continue;
        if (damerau(qt, vw) <= maxDist) {
          out.add(vw);
          if (out.size >= 24) return Array.from(out);
        }
      }
    }
    return Array.from(out);
  }

  function searchKB(index, query) {
    const qFold = fold(query);
    if (!qFold) return { best: null, alts: [], confidence: 0 };
    const baseTokens = tokenize(query);
    const expanded = expandFuzzy(baseTokens, index.vocab);
    const qTg = trigrams(qFold);
    const modelCodeMatch = qFold.match(/\b(kk-\d{2}|model-\d+(?:-\d+)?)\b/);

    let maxPossible = 0;
    baseTokens.forEach((t) => { maxPossible += (index.idf.get(t) || 2.0); });
    if (maxPossible < 1) maxPossible = 2.5;

    const scored = [];
    for (let i = 0; i < index.docs.length; i++) {
      const doc = index.docs[i];
      let score = 0;
      let tokenHits = 0;
      let phraseHit = false;

      // Exact phrase / model code priority
      if (modelCodeMatch && doc.qFold.includes(modelCodeMatch[1])) {
        score += 18;
        phraseHit = true;
      }
      if (qFold.length >= 5 && doc.qFold.includes(qFold)) {
        score += 9;
        phraseHit = true;
      }

      // Weighted IDF token & fuzzy overlap
      for (let j = 0; j < expanded.length; j++) {
        const tok = expanded[j];
        if (doc.tSet.has(tok)) {
          const isExact = baseTokens.indexOf(tok) !== -1;
          score += (index.idf.get(tok) || 1.5) * (isExact ? 1.25 : 0.72);
          tokenHits++;
        }
      }

      // Prefer district-level overview over arbitrary neighborhood when query doesn't name that neighborhood
      if (tokenHits > 0 && doc.qFold.includes('hizmeti veriyor musunuz') && !doc.qFold.includes('mahallesine')) {
        score += 1.4;
      }

      // Character trigram Jaccard (resists broken/joined words & typos)
      if (qTg.size > 0 && doc.tg.size > 0) {
        let inter = 0;
        qTg.forEach((g) => { if (doc.tg.has(g)) inter++; });
        const jacc = inter / (qTg.size + doc.tg.size - inter);
        score += jacc * 7.5;
      }

      if (score > 1.2 && (tokenHits > 0 || phraseHit)) scored.push({ doc, score });
    }

    scored.sort((a, b) => b.score - a.score);
    const top = scored[0];
    if (!top) return { best: null, alts: [], confidence: 0, rawScore: 0 };

    const minAltScore = Math.max(3.6, top.score * 0.58);
    const normConf = Math.min(1, top.score / Math.max(4.8, maxPossible * 1.15));
    return {
      best: top.doc.e,
      alts: scored.slice(1, 4).filter((x) => x.score >= minAltScore).map((x) => x.doc.e),
      confidence: normConf,
      rawScore: top.score
    };
  }

  function makeWaLink(questionText) {
    const msg = questionText
      ? `Merhaba Yeşilay Mutfak, sitedeki asistana şu soruyu sordum: "${questionText.slice(0, 260)}" — yardımcı olabilir misiniz?`
      : 'Merhaba Yeşilay Mutfak, keşif ve teklif almak istiyorum.';
    return `${WA_BASE}?text=${encodeURIComponent(msg)}`;
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function initAssistant() {
    const dock = document.getElementById('sm-cb-link');
    const panel = document.getElementById('ymAssistantPanel');
    const closeBtn = document.getElementById('ymAssistantClose');
    const form = document.getElementById('ymAssistantForm');
    const input = document.getElementById('ymAssistantInput');
    const log = document.getElementById('ymAssistantMessages');
    const status = document.getElementById('ymAssistantStatus');
    const mobileBtn = document.getElementById('ymMobileAssistantBtn');
    if (!panel || !form || !input || !log) return;

    let open = false;
    let greeted = false;

    function scrollBottom() {
      log.scrollTop = log.scrollHeight;
    }

    function appendMsg(role, html) {
      const div = document.createElement('div');
      div.className = role === 'user' ? 'ym-ast-msg ym-ast-msg--user' : 'ym-ast-msg ym-ast-msg--bot';
      div.innerHTML = html;
      log.appendChild(div);
      scrollBottom();
    }

    function openPanel() {
      open = true;
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      document.body.classList.add('ym-ast-open');
      if (!greeted) {
        greeted = true;
        appendMsg(
          'bot',
          '<strong>Merhaba.</strong> Yeşilay Mutfak’ın doğrulanmış <strong>1.000+ soru-cevap</strong> bilgi tabanıyla size anında yardımcı olabilirim. Yanlış veya eksik yazsanız da anlayabilir; yanıtlayamadığım özel soruları tek tıkla <strong>WhatsApp hattımıza</strong> aktarırım.'
        );
      }
      loadKB()
        .then((idx) => {
          if (status) status.textContent = `${idx.total.toLocaleString('tr-TR')} doğrulanmış yanıt`;
        })
        .catch(() => {
          if (status) status.textContent = 'Doğrudan WhatsApp yönlendirmesi aktif';
        });
      setTimeout(() => input.focus(), 120);
    }

    function closePanel() {
      open = false;
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('ym-ast-open');
    }

    async function handleQuery(qText) {
      const clean = qText.trim();
      if (!clean) return;
      appendMsg('user', escapeHtml(clean));
      input.value = '';
      try {
        const idx = await loadKB();
        const res = searchKB(idx, clean);
        if (res.best && res.rawScore >= 4.0) {
          const linkHtml = res.best.u && res.best.u !== '/'
            ? `<a href="${escapeHtml(res.best.u)}" class="ym-ast-link">İlgili sayfayı incele →</a>`
            : '';
          const waHtml = `<a href="${makeWaLink(clean)}" target="_blank" rel="noopener noreferrer" class="ym-ast-wa-inline" data-type="assistant_whatsapp_escalate">WhatsApp ile sor ↗</a>`;
          const altsHtml = res.alts.length
            ? `<div class="ym-ast-alts"><span>İlgili:</span>${res.alts.map((a) => `<button type="button" class="ym-ast-alt-btn" data-q="${escapeHtml(a.q)}">${escapeHtml(a.q.length > 52 ? a.q.slice(0, 50) + '…' : a.q)}</button>`).join('')}</div>`
            : '';
          appendMsg(
            'bot',
            `<p>${escapeHtml(res.best.a)}</p><div class="ym-ast-actions">${linkHtml}${waHtml}</div>${altsHtml}`
          );
        } else {
          appendMsg(
            'bot',
            `<p>Bu soruyu bilgi tabanımda kesin olarak doğrulayamadım. Uydurma bilgi vermek yerine sorunuzu doğrudan Buca atölyemizdeki mimarımıza iletmeniz için hazır WhatsApp bağlantısı oluşturdum:</p>
            <div class="ym-ast-actions">
              <a href="${makeWaLink(clean)}" target="_blank" rel="noopener noreferrer" class="ym-ast-wa-cta" data-type="assistant_whatsapp_fallback">Soruyu WhatsApp ile Bize İlet ↗</a>
              <a href="tel:+905324261788" class="ym-ast-link">0532 426 17 88</a>
            </div>`
          );
        }
      } catch (err) {
        appendMsg(
          'bot',
          `<p>Şu an çevrimdışı yanıt veremiyorum. Mesajınızı tek tıkla WhatsApp üzerinden iletebilirsiniz:</p>
          <div class="ym-ast-actions">
            <a href="${makeWaLink(clean)}" target="_blank" rel="noopener noreferrer" class="ym-ast-wa-cta" data-type="assistant_whatsapp_fallback">WhatsApp ile İlet ↗</a>
          </div>`
        );
      }
    }

    if (dock) {
      dock.addEventListener('click', (e) => {
        e.preventDefault();
        open ? closePanel() : openPanel();
      });
    }
    if (mobileBtn) {
      mobileBtn.addEventListener('click', (e) => {
        e.preventDefault();
        open ? closePanel() : openPanel();
      });
    }
    closeBtn?.addEventListener('click', closePanel);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && open) closePanel();
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleQuery(input.value);
    });
    panel.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-q]');
      if (chip) {
        handleQuery(chip.getAttribute('data-q') || '');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAssistant);
  } else {
    initAssistant();
  }
})();
