/* Yeşilay Mutfak — Tier-0 Deterministic Turkish Typo-Tolerant AI Assistant Engine
 * Zero external API cost, zero PII telemetry (K13), lazy-loads /assets/asistan-kb.json on open.
 * Features: Turkish diacritic folding, suffix stemming, keyboard-typo Damerau-Levenshtein,
 * bigram/trigram Jaccard similarity, colloquial/misspelling synonym map, smart WhatsApp escalation.
 */
(function () {
  'use strict';

  const WA_BASE = 'https://wa.me/905324261788';
  const KB_URL = '/assets/asistan-kb.json?v=20261224j';

  const SYNONYMS = {
    mtfak: 'mutfak', mtfk: 'mutfak', mufak: 'mutfak', mutfk: 'mutfak', mutfa: 'mutfak',
    dlap: 'dolap', dolb: 'dolap', dolab: 'dolap', dlbi: 'dolap', dlb: 'dolap', dolbi: 'dolap', dolaplari: 'dolap', kabin: 'dolap',
    fyt: 'fiyat', fiat: 'fiyat', fiyati: 'fiyat', fiyatlar: 'fiyat', fytlari: 'fiyat', fytlar: 'fiyat', fiyatlari: 'fiyat', ucret: 'fiyat', ucreti: 'fiyat',
    para: 'fiyat', kaclira: 'fiyat', nekadar: 'fiyat', maliyet: 'fiyat', butce: 'fiyat', tl: 'fiyat',
    tezg: 'tezgah', tezga: 'tezgah', tezgahi: 'tezgah', mermer: 'tezgah', granit: 'tezgah',
    bnyo: 'banyo', bnayo: 'banyo', bny: 'banyo', wc: 'banyo', tuvalet: 'banyo', dusa: 'banyo', dusakabin: 'banyo',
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
    bozulurmu: 'bozulur', sisermi: 'sisme', sararirmi: 'sararma', cizilirmi: 'cizik',
    catlarmi: 'catlama', kirilirmi: 'kirik', sizarmi: 'sizinti', kokuyormu: 'koku',
    sarkarmi: 'sarkma', akarmi: 'su', yagmurda: 'yagmur', paslanirmi: 'pas',
    kuf: 'kuf', kuflenirmi: 'kuf', rutubet: 'rutubet', bugu: 'bugulanma',
    terler: 'terleme', islik: 'islik', isinirmi: 'yazin isinir', ekmasraf: 'ek maliyet',
    gecikirmi: 'gecikme', yarim: 'yarim birakirsa', birakirsa: 'yarim birakirsa',
    dolandir: 'dolandiricilik', guvenilirmi: 'guvenilir', komsu: 'komsu',
    lagim: 'lagim', altkata: 'alt kata', toz: 'toz', moloz: 'moloz',
    faturasiz: 'fatura', pesin: 'pesinat', priz: 'priz',
    price: 'fiyat', cost: 'fiyat', kitchen: 'mutfak', bathroom: 'banyo', address: 'adres',
    location: 'adres', warranty: 'garanti', hours: 'saat', phone: 'telefon', villa: 'villa',
  };

  const STOPWORDS = new Set([
    've', 'ile', 'bir', 'bu', 'su', 'o', 'da', 'de', 'mi', 'mu', 'mı', 'mü', 'ne',
    'icin', 'için', 'gibi', 'kadar', 'cok', 'çok', 'var', 'yok', 'olan', 'olarak',
    'ben', 'sen', 'biz', 'siz', 'ama', 'fakat', 'ya', 'veya', 'hem', 'ki', 'en',
    'daha', 'bi', 'bize', 'size', 'beni', 'seni', 'is', 'the', 'a', 'an', 'in', 'to', 'of', 'for',
    'soru', 'sorusu', 'sorular', 'sorum', 'sormak', 'bilinmeyen', 'bilmiyorum', 'yardim', 'lutfen', 'acaba', 'merak', 'sey',
    'istiyorum', 'isterim', 'istiyoruz', 'istedim', 'istiyorm', 'istyrm', 'istiyrm', 'istyrum', 'lazim', 'gerek', 'gerekiyor', 'lazimdi',
    'alacagim', 'almak', 'yaptirmak', 'yaptiracagim', 'ariyorum', 'bakiyorum', 'dusunuyorum',
    'satiyor', 'yapiyor', 'ediyor', 'veriyor', 'musunuz', 'misiniz', 'miydiniz', 'yapabilir', 'alabilir',
    'bana', 'biri', 'hocam', 'usta', 'bey', 'hanim', 'efendim', 'olur', 'olabilir', 'mümkün', 'mumkun',
    'merhaba', 'selam', 'slm', 'mrb', 'meraba', 'mrba', 'gunaydin', 'selaam', 'hey'
  ]);

  const REPAIR_INTENT_RE = /(tamir|servis|bozuk|bozuldu|kirik|kirildi|sarkti|sisti|su aldi|raydan|tekerlek|amortisor|piston|ayar|mentese degis|kapak degis|sadece kapak|kulp kir|eski dolap|montaj hizmeti)/;
  const ANXIETY_INTENT_RE = /(bozulur mu|bozulurmu|siser mi|sisermi|sararir mi|sararirmi|cizilir mi|cizilirmi|catlar mi|catlarmi|kirilir mi|kirilirmi|su sizar|alt kata|koku|lagim|kuf|rutubet|bugu|terler|islik|ruzgar sesi|isinir mi|sera|yarim|gecikir|surpriz|ek maliyet|maliyet artar|pisman|muhatap|komsu|toz|soyulur|kalkar|akar mi|su alirsa|su alir mi|sarkar mi|guvenilir|fatura|pesin|basinc testi|site yonetimi|insaat yasagi)/;
  const BUY_INTENT_RE = /(istiyorum|istiyorm|istyrm|istiyrm|isterim|istiyoruz|istedim|almak|alacagim|satin al|yaptirmak|yaptiracagim|siparis|ariyorum|lazim|bakiyorum|modelleri|cesitleri|hazir|yeni)/;
  const GREETING_ONLY_RE = /^(merhaba|selam|slm|mrb|meraba|mrba|selaam|gunaydin|iyi gunler|iyi aksamlar|hey|hello|hi)$/;
  const DOMAIN_SUBJECTS = ['banyo', 'mutfak', 'kahve', 'cam balkon', 'balkon', 'gardirop', 'giyinme', 'salon', 'tv', 'genc', 'cocuk', 'camasir', 'kiler', 'vestiyer', 'portmanto', 'villa', 'ofis', 'klinik', 'kafe'];

  // Verified consultative sales framing (zero fabricated discounts/prices/scarcity!)
  const SALES_PROOFS = [
    '1998’den beri Buca Adatepe atölyemizden aracı komisyonu olmadan doğrudan üretim alırsınız.',
    'Tüm gövdelerimiz %100 18 mm E1 MDF-Lam (sunta yok), mekanizmalarımız orijinal Blum ve 10 yıl yazılı garantilidir.',
    'İzmir genelinde lazer rölöve ve fotogerçekçi 3D çizim ücretsizdir — onaylamadan üretime başlanmaz.',
    '2.850+ tamamlanan proje deneyimimizle sabit bütçe ve teslim tarihli resmi sözleşme imzalıyoruz.',
    'Numuneleri gün ışığında görmek isterseniz Buca Gaziler showroomumuzda (önü ücretsiz otopark) bekleriz.'
  ];

  const DISCOVERY_PROMPTS = {
    banyo: 'Banyonuzun lavabo genişliği yaklaşık kaç cm (ör. 80/100/120 cm) ve hazır model mi yoksa özel ölçü mü tercih edersiniz?',
    mutfak_l: 'L duvar ölçüleriniz yaklaşık kaç metre? Bir ucuna kahvaltı barı/ada veya boy kiler düşünür müsünüz?',
    mutfak_u: 'U planında duvar genişlikleriniz yaklaşık nedir? Fırın/ankastre boy dolapta mı olsun, tezgah altında mı?',
    mutfak_ada: 'Mutfağınızın yaklaşık ölçüsü nedir? Adaya ocak/evye mi yoksa sade hazırlık ve oturma barı mı planlıyorsunuz?',
    mutfak_hazir: 'Hangi yerleşim (180–240 cm düz veya L köşe) ve teslim zamanlaması sizin için uygun?',
    mutfak: 'Mutfağınız düz, L, U ya da ada planından hangisi ve hangi İzmir ilçesindesiniz?',
    cam_balkon: 'Balkonunuzun yaklaşık en × boy ölçüsü nedir? Katlanır mı, eşiksiz sürme mi yoksa motorlu giyotin mi düşünüyorsunuz?',
    kahve: 'Köşeyi ayıracağınız niş genişliği yaklaşık kaç cm? Ev için mi yoksa ofis/klinik için mi planlıyorsunuz?',
    tv: 'TV duvarınızın genişliği yaklaşık kaç cm? Elektrikli şömine veya akustik ahşap lambri ister misiniz?',
    gardirop: 'Odanızın duvar genişliği ve tavan yüksekliği yaklaşık nedir? Sürgülü mü yoksa menteşeli kapak mı tercih edersiniz?',
    oda: 'Odanızın yaklaşık ölçüsü ve önceliğiniz (depolama, çalışma masası, yatak) nedir?',
    tadilat: 'Daire/mekân yaklaşık kaç m² ve hangi İzmir ilçesinde? Önceliğiniz mutfak-banyo mu yoksa anahtar teslim tüm ev mi?',
    villa: 'Villanız hangi bölgede (Çeşme, Alaçatı, Urla, Güzelbahçe vb.) ve hedef teslim döneminiz ne zaman?',
    fiyat: 'Yaklaşık ölçüyü veya alanın 2–3 fotoğrafını WhatsApp’a bırakın; malzeme sınıfına göre şeffaf net bütçe çıkaralım.',
    b2b: 'Projeniz hangi sektör (ofis, klinik, kafe, mağaza, otel) ve yaklaşık kaç m²? B2B hattımız +90 544 634 83 44 ile de görüşebilirsiniz.',
    servis: 'Arızalı bölgenin yakın çekim 1–2 fotoğrafını WhatsApp’a gönderin; ustamız yola çıkmadan yapılacak işi ve bedeli net paylaşalım.',
    kaygi: 'Aklınıza takılan başka bir detay varsa hemen sorun — dilerseniz malzeme kesitlerini ve su yalıtım örneklerini Buca showroomumuzda canlı inceleyebilirsiniz.'
  };

  function detectTopicKey(query, entry) {
    const qf = fold(query);
    if (entry.cat === 'servis_tamir') return 'servis';
    if (entry.cat === 'kaygi_ve_cozum' && !/\b(banyo|mutfak|cam balkon|tezgah|villa|tadilat)\b/.test(qf)) return 'kaygi';
    if (entry.cat === 'ticari_b2b' || /\b(ofis|klinik|kafe|cafe|restoran|magaza|otel|b2b)\b/.test(qf)) return 'b2b';
    if (/\bbanyo\b/.test(qf)) return 'banyo';
    if (/\bl\s*mutfak\b|\bkose mutfak\b/.test(qf)) return 'mutfak_l';
    if (/\bu\s*mutfak\b/.test(qf)) return 'mutfak_u';
    if (/\bada\s*mutfak\b|\badali\b/.test(qf)) return 'mutfak_ada';
    if (/\bhazir\b/.test(qf) && /\bmutfak\b/.test(qf)) return 'mutfak_hazir';
    if (/\bmutfak\b/.test(qf)) return 'mutfak';
    if (/\bcam\s*balkon\b|\bbalkon\b|\bpergola\b|\bgiyotin\b/.test(qf)) return 'cam_balkon';
    if (/\bkahve\b|\bkk-\d{2}\b|\bbarista\b/.test(qf)) return 'kahve';
    if (/\btv\b|\bsalon\b|\bsomine\b/.test(qf)) return 'tv';
    if (/\bgardirop\b|\bgiyinme\b|\brayli dolap\b/.test(qf)) return 'gardirop';
    if (/\bcocuk\b|\bgenc\b|\bcamasir\b|\bkiler\b/.test(qf)) return 'oda';
    if (/\bvilla\b|\byazlik\b|\bcesme\b|\burla\b|\balacati\b/.test(qf)) return 'villa';
    if (/\btadilat\b|\bdaire\b/.test(qf)) return 'tadilat';
    if (/\bfiyat\b|\bbutce\b|\bmaliyet\b|\bmetretul\b/.test(qf)) return 'fiyat';
    return null;
  }

  function formatMasterSalesReply(entry, query, state) {
    const topic = detectTopicKey(query, entry);
    const isNonSales = entry.cat === 'asistan_sohbet' || entry.cat === 'english';
    if (isNonSales || !topic) {
      return { body: entry.a, discovery: '', proof: '', ctaLabel: 'WhatsApp ile sor ↗' };
    }
    const proof = SALES_PROOFS[state.turnCount % SALES_PROOFS.length];
    const showProof = !entry.a.includes('1998') && !entry.a.includes('2.850') && topic !== 'servis';
    const discovery = DISCOVERY_PROMPTS[topic] || '';
    const ctaMap = {
      servis: 'Fotoğraf Gönder, Fiyat Öğren ↗',
      fiyat: 'Fotoğrafla Net Teklif Al ↗',
      b2b: 'B2B Proje Görüşmesi Başlat ↗',
      banyo: 'Banyo Model & Fiyat Al ↗',
      mutfak_l: 'L Mutfak 3D Teklif Al ↗',
      mutfak_u: 'U Mutfak 3D Teklif Al ↗',
      mutfak_ada: 'Ada Mutfak 3D Teklif Al ↗',
      mutfak_hazir: 'Hazır Mutfak Modellerini Sor ↗',
      mutfak: 'Ücretsiz 3D Keşif Planla ↗',
      cam_balkon: 'Ücretsiz Balkon Keşfi Al ↗'
    };
    return {
      body: entry.a,
      proof: showProof ? proof : '',
      discovery,
      ctaLabel: ctaMap[topic] || 'WhatsApp ile Hızlı Teklif ↗'
    };
  }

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
        // Exact domain material nouns must NOT fuzzy-drift into unrelated model names (e.g., lake -> linea)
        if (['lake', 'akrilik', 'banyo', 'mutfak', 'kuvars', 'porselen', 'membran'].indexOf(qt) !== -1) continue;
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
    if (!qFold) return { best: null, alts: [], confidence: 0, rawScore: 0 };
    if (GREETING_ONLY_RE.test(qFold)) {
      const greetDoc = index.docs.find((d) => d.e.cat === 'asistan_sohbet' && d.qFold.includes('merhaba'));
      if (greetDoc) return { best: greetDoc.e, alts: [], confidence: 1, rawScore: 20 };
    }
    const baseTokens = tokenize(query);
    const expanded = expandFuzzy(baseTokens, index.vocab);
    const normQuery = qFold + ' ' + baseTokens.join(' ');
    const qTg = trigrams(normQuery);
    const modelCodeMatch = qFold.match(/\b(kk-\d{2}|model-\d+(?:-\d+)?)\b/);
    const isRepairQuery = REPAIR_INTENT_RE.test(normQuery);
    const isAnxietyQuery = ANXIETY_INTENT_RE.test(normQuery);
    const isBuyQuery = BUY_INTENT_RE.test(normQuery) && !isAnxietyQuery;
    const wantsReady = /\bhazir\b|\bmoduler\b|\bstok\b/.test(normQuery);
    const qSubjects = DOMAIN_SUBJECTS.filter((s) => normQuery.includes(s));

    let maxPossible = 0;
    baseTokens.forEach((t) => { maxPossible += (index.idf.get(t) || 2.0); });
    if (maxPossible < 1) maxPossible = 2.5;

    const scored = [];
    for (let i = 0; i < index.docs.length; i++) {
      const doc = index.docs[i];
      let score = 0;
      let tokenHits = 0;
      let phraseHit = false;

      const isLakeAkrilikCmp = normQuery.includes('lake') && normQuery.includes('akrilik');
      const isPorselenKuvarsCmp = normQuery.includes('porselen') && normQuery.includes('kuvars');
      const isComparisonQ = /\bvs\b|\bfark\b|\bhangisi\b/.test(normQuery) || isLakeAkrilikCmp || isPorselenKuvarsCmp;
      if (isComparisonQ && (doc.qFold.includes('fark') || doc.qFold.includes('mi yoksa') || doc.qFold.includes('daha iyi') || doc.qFold.includes('daha dayanikli'))) {
        if (isLakeAkrilikCmp && doc.qFold.includes('lake') && doc.qFold.includes('akrilik')) score += 12;
        if (isPorselenKuvarsCmp && doc.qFold.includes('porselen') && doc.qFold.includes('kuvars')) score += 12;
      }

      // Single-letter layout token priority: "L mutfak", "U mutfak"
      const isLMutfak = /\bl\s+mutfak\b|\bl\s+tipi\b/.test(qFold);
      const isUMutfak = /\bu\s+mutfak\b|\bu\s+tipi\b/.test(qFold);
      if (isLMutfak && doc.qFold.startsWith('l mutfak')) score += 12;
      if (isUMutfak && doc.qFold.startsWith('u mutfak')) score += 12;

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

      // Intent & cross-subject discipline:
      // 1. Never let repair/tamir answers hijack a sales/product query unless user explicitly mentions repair
      if (doc.e.cat === 'servis_tamir' && !isRepairQuery) {
        score *= 0.22;
      }
      if (doc.e.cat === 'fiyat_sozlesme' && /\b(fiyat|butce|maliyet|kac lira|metretul|ucret)\b/.test(normQuery) && !isRepairQuery) {
        score += 5.0;
      }
      // 1.5 Boost pain-point / anxiety Q&As on worry/fear questions (never hijack pure buy queries)
      if (doc.e.cat === 'kaygi_ve_cozum' && isAnxietyQuery) {
        score += 5.2;
      }
      // 2. Boost dedicated sales/product Q&As on buyer-intent queries (and clean non-repair queries)
      if (doc.e.cat === 'satis_urun' && !isRepairQuery && !isAnxietyQuery && (isBuyQuery || qSubjects.length > 0)) {
        score += isBuyQuery ? 4.5 : 2.2;
        if (!wantsReady && doc.qFold.includes('hazir')) score -= 1.8;
        if (wantsReady && doc.qFold.includes('hazir')) score += 2.6;
        if (doc.qFold.includes('satin almak') || doc.qFold.includes('yaptirmak')) score += 1.0;
        const hasSpecificKitchenLayout = /\b(l|u|ada|adali|duz|kucuk|dar|country|klasik|modern|kulpsuz|lake|akrilik|hazir)\b/.test(qFold);
        const isPriceQuery = /\b(fiyat|butce|maliyet|kac lira|metretul|ucret)\b/.test(normQuery);
        if (!hasSpecificKitchenLayout && !isPriceQuery && qSubjects.includes('mutfak') && doc.qFold.startsWith('mutfak dolabi satin almak')) {
          score += 2.2;
        }
        if (isPriceQuery && doc.e.cat === 'fiyat_sozlesme') {
          score += 5.0;
        }
      }
      // 3. Keep chat/edge-case answers from stealing product queries
      if (doc.e.cat === 'asistan_sohbet' && qSubjects.length > 0 && !/\b(hava|yemek|tarif|mac|futbol|dolar|euro|saka|fikra|siyaset|odev|ikinci el|kargo|basvuru|staj)\b/.test(normQuery)) {
        score *= 0.2;
      }
      // 4. Cross-subject guard (e.g., "banyo dolabı" must NEVER return "mutfak dolabı" or "klinik" answer)
      if (qSubjects.length > 0 && tokenHits > 0) {
        const docText = doc.qFold + ' ' + (doc.e.t || []).join(' ');
        const hitsPrimarySubject = qSubjects.some((s) => docText.includes(s));
        if (!hitsPrimarySubject) {
          score *= 0.25;
        }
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
    const convState = { turnCount: 0, lastIds: [], lastSubject: '' };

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
          '<strong>Hoş geldiniz.</strong> Hayalinizdeki mutfak, banyo, cam balkon veya ev yenilemesinde size özel <strong>en doğru malzeme ve yerleşimi</strong> birlikte seçelim. İstediğiniz ürünü veya yaklaşık ölçünüzü kısaca yazın; anında öneri ve ücretsiz 3D keşif planı çıkarayım.'
        );
      }
      loadKB()
        .then(() => {
          if (status) status.textContent = 'Mimari Danışman · Çevrimiçi';
        })
        .catch(() => {
          if (status) status.textContent = 'Doğrudan WhatsApp hattı aktif';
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
        let effectiveQuery = clean;
        const followUpRe = /^(fiyat|fiyati|ne kadar|kac lira|kac gun|teslim|garanti|hazir var mi|rengi|olcu|olculeri|nerede)\b/;
        const hasOwnSubject = DOMAIN_SUBJECTS.some((s) => fold(clean).includes(s));
        if (convState.lastSubject && !hasOwnSubject && followUpRe.test(fold(clean))) {
          effectiveQuery = `${convState.lastSubject} ${clean}`;
        }
        const res = searchKB(idx, effectiveQuery);
        if (res.best && res.rawScore >= 4.0) {
          let chosen = res.best;
          // Anti-repetition: if exact same answer was just shown, pick next relevant alternative
          if (convState.lastIds.slice(-2).indexOf(chosen.id) !== -1 && res.alts.length) {
            const freshAlt = res.alts.find((a) => convState.lastIds.slice(-2).indexOf(a.id) === -1);
            if (freshAlt) chosen = freshAlt;
          }
          convState.lastIds.push(chosen.id);
          convState.turnCount++;
          const detectedSubj = DOMAIN_SUBJECTS.find((s) => fold(effectiveQuery).includes(s));
          if (detectedSubj) convState.lastSubject = detectedSubj;

          const sales = formatMasterSalesReply(chosen, effectiveQuery, convState);
          const proofHtml = sales.proof ? `<p class="ym-ast-proof">${escapeHtml(sales.proof)}</p>` : '';
          const discoveryHtml = sales.discovery ? `<p class="ym-ast-discovery"><strong>Sonraki adım:</strong> ${escapeHtml(sales.discovery)}</p>` : '';
          const linkHtml = chosen.u && chosen.u !== '/'
            ? `<a href="${escapeHtml(chosen.u)}" class="ym-ast-link">Modelleri incele →</a>`
            : '';
          const waHtml = `<a href="${makeWaLink(clean)}" target="_blank" rel="noopener noreferrer" class="ym-ast-wa-inline" data-type="assistant_whatsapp_escalate">${escapeHtml(sales.ctaLabel)}</a>`;
          const altsHtml = res.alts.filter((a) => a.id !== chosen.id).length
            ? `<div class="ym-ast-alts"><span>Diğer merak edilenler:</span>${res.alts.filter((a) => a.id !== chosen.id).map((a) => `<button type="button" class="ym-ast-alt-btn" data-q="${escapeHtml(a.q)}">${escapeHtml(a.q.length > 52 ? a.q.slice(0, 50) + '…' : a.q)}</button>`).join('')}</div>`
            : '';
          appendMsg(
            'bot',
            `<p>${escapeHtml(sales.body)}</p>${proofHtml}${discoveryHtml}<div class="ym-ast-actions">${linkHtml}${waHtml}</div>${altsHtml}`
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
