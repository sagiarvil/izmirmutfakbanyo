# Antigravity için site geneli SEO, AEO ve GEO uygulama sözleşmesi

**Sürüm 2.0 · 7 Aralık 2026 · Her projede ayrı uygulanır**

## 1. Görev ve teslim ölçütü

Bu metni uygulama talimatı olarak kabul et. Açık web projesinin kaynak kodunu, yayın sistemini, herkese açık sayfalarını ve mevcut iş hedefini incele. İnsanların aradığı ürün, hizmet ve sorular için doğru sayfayı bulmasını, arama ve yanıt motorlarının o sayfaya erişebilmesini, ziyaretçinin de gerçek bir ticari işlem başlatabilmesini sağla. Mevcut kodu düzenle, projeyi çalıştır, kabul testlerini yürüt. Plan, örnek bileşen, ekran görüntüsü veya ana sayfa demosu teslimi tamamlamaz.

**Başlatma.** Kullanıcı bu dosyayı açık projenin Antigravity sohbetine ekleyebilir veya proje çalışma alanındaki konumunu belirtebilir. Bir defalık komut yeterlidir.

> Açık projede bu sözleşmeyi uygula. Önce gerçek router ve yayınlanmış içerik kayıtlarından bütün alt sayfaları, dilleri ve satış yollarını çıkar. Düzeltmeleri ortak şablonlara ve yayın akışına işle. Aynı sürümde her beklenen URL’yi canlı HTTP ile, her şablon ve dilin müşteri yolunu mobil ve masaüstünde sınayıp kapsamı sayılarla göster. WhatsApp tıklamasını, ulaşan talebi ve kazanılan satışı ayrı ölç. K01–K16 sonuçlarını kanıtlarıyla teslim et. Eksik veya başarısız işler açık kalsın. Tam teknik kabul için Bölüm 9’u çalıştır.

**100/100’ün anlamı.** Yedi aşama aynı canlı sürümde geçerse ve 16 kabul maddesinin 32 alt kontrolü bağımsız kanıta bağlanırsa bu sözleşmenin **teknik ve ölçümsel kabulü** 100/100’dür. Bir canlı hedef verilmeden yalnız sözleşme ve denetim aracı teslim edilmiş olur. Tam puanın toplantıda okunacak kanıtı canlı raporun `outcome=LIVE_VERIFIED` ve `verified_score=100` alanları, doğrulanan kapsam ile bağımsız çalışma kimliğidir. `FAIL` veya `INCOMPLETE` raporunda en önemli üç engeli gerçek URL/şablonla, çözümü ve doğrulama komutuyla yaz. Teknik uygunluğun yanında gerçek indeks, atıf, nitelikli talep ve ek net katkıyı kendi kaynaklarında sayısal olarak raporla.

1. Önce mevcut sürümü ve çalışma ağacını kaydet. Özel değişiklikleri koru. Teknolojiyi, gerçek yayın kökünü, ortamları, müşterinin satın alma biçimini ve eldeki hesap yetkilerini keşfet. Marka, telefon, alan adı, fiyat, hedef ülke veya hosting sağlayıcısını eski bir projeden taşıma.
2. Uygun eski parçaları kullan. Aynı etiketin iki üreticisi, yeni SEO eklentisiyle mevcut eklentinin çakışması veya yayındaki eski kural ile güncel sağlayıcı belgesi arasında çelişki varsa dosya, madde, delil ve en küçük düzeltmeyi kaydet. Eski paketin kurulumunu yeni projede otomatik çalıştırma. Genel ajan kurallarını, Git kancalarını ve hosting başlıklarını topluca değiştirme.
3. Önemli bir iddiayı **sağlayıcı kuralı**, **projeye ait mühendislik kararı** veya **ölçülecek ticari hipotez** olarak tanımla. Sağlayıcı kuralına resmî bağlantı ve kontrol tarihi, projeye ait karara gerekçe ve test, hipoteze ölçüm yöntemi ver. Gerçek dünya verisine sahip değilsen değeri boş bırak ve doğrulama kaynağını belirt.
4. İlgili her yükümlülük için sonuç ver. Düzeltilebilen hatayı düzeltip aynı testi yeniden çalıştır. Bir hesaba erişilemiyorsa bağımsız kod ve test işlerini sürdür. Belirli URL’nin indekslenmesi, üst sıra, bir modelin tavsiyesi ve 100.000 USD gelir motorların ve müşterilerin sonradan vereceği kararlardır. Kabul metrikleri teknik uygunluğu, gerçek gözlemi ve ticari etkiyi ayrı tutar.
5. Kaynak denetimi, geri alınabilir kod ve şablon değişiklikleri **[Geri döndürülebilir]**. Yetkili yayında sürüm ve geri alma noktası kullan. Özel verinin açılması, geçmiş URL’lerin kalıcı silinmesi, alan adı sahipliği/yayın hakları veya hak sahibinin belirlediği eğitim politikasının değişmesi ayrı bir işletme kararıdır. **[Geri döndürülemez]** sonuç doğurabilecek uygulamayı mevcut yetki ve veri olmadan yürütme. Dosya, test, özel envanter, müşteri ve rapor verilerini herkese açık yayın dizininin dışında tut.

## 2. Proje envanteri ve kapsama denklemi

**K01 · Beklenen adresleri siteden bağımsız oluştur.** Aynı yayın sürümünde aşağıdaki kaynakları birleştir. Hem pozitif hem negatif kapsamı oluştur. Sadece iç linklerden gezerek veya mevcut sitemap’i CSV’ye çevirerek ikinci bir kaynak üretmiş sayılma.

| Kaynak | Yapılacak iş | Kanıt |
|---|---|---|
| Router, web sunucusu, statik kaynaklar | Sabit rotaları, rewriteları, dinamik kalıpları, dil ve tenant sınırlarını bul. | Dosya yolu, kod satırı/commit, şablon listesi |
| CMS, veritabanı, katalog, çeviri deposu | Yayımlanmış gerçek kayıtlarla dinamik rotaları somutlaştır. Sayfalama ve dil eşlerini üret. Boş şablon ile sıfır yayımlanmış kaydı ayır. | Aynı snapshot’a ait kaynak kimliği, kayıt sayısı, üretim zamanı |
| Var olan sitemap, gerçek HTML bağlantıları | Uygulamanın yayımladığı URL’leri ve her birine gelen gezinilebilir iç bağlantıları ayrı çıkar. | Sitemap dosyaları, yönlü iç bağlantı grafiği, HTTP çıktısı |
| Tarihsel arama verileri ve eski adresler | Erişim varsa GSC/Bing, analitik açılış sayfaları, eski sitemap/redirect tablosu ve anonimleştirilmiş loglarla kayıp sayfaları bul. | Kaynak, tarih aralığı, erişim/veri düzeyi, yönlendirme kararı |

Sürüm, zaman, host, dil ve yayın durumu tüm sayımda aynı olsun. Dinamik katalogda sabit snapshot veya sürümlü liste kullan. Test sırasında yayımlanan değişiklikleri sonraki işlem listesine al. Sınırsız arama, sıralama ve filtre parametrelerinde her dizgeyi üretmek yerine kuralı, sınır örneklerini ve izin verilen sonlu açılış sayfalarını kaydet.

**Ana envanterin asgari sütunları**

```text
url | template | locale | entity_id | source | intent | business_goal | policy
expected_status | canonical_target | sitemap_expected | translation_group | evidence
```

`policy` için en az şu ayrımları yap. `index` herkese açık kanonik içeriktir. `duplicate` aynı içeriğin alternatif URL’sidir. `noindex` taranabilen ve dizin dışında tutulacak kamu sayfasıdır. `private` yetki gerektirir. `redirect` taşınmış, `gone` kaldırılmış adrestir. Sonsuz kümelerde `pattern` kaydı ve örnek testleri tut. Kişisel URL ve parametreleri kanıt dosyasında maskele. Ayrı yayın hostları ve diller ayrı toplamlarla gösterilir. Çok büyük veya sık güncellenen sitelerde doğrulanmış bot loglarından önemli şablonların son tarama zamanı, güncellemeden taramaya geçen süre, gereksiz parametre yükü ve 429/5xx oranı çıkarılır. Tek bir gün logda görünmemek yetim sayfa kanıtı değildir. [Google tarama bütçesi](https://developers.google.com/crawling/docs/crawl-budget)

**Kapsamın ispatı.** E = bağımsız kaynaktan beklenen, sitemap’e girecek kanonik adresler. S = etkin genel sitemap’lerden okunan tekil sayfa/dosya adresleri. H = bu sürümde gerçekten HTTP denetimi yapılan beklenen adresler. N = hariç sınıflar ve sınır testleri. Sayfa sitemap kapsamını mümkün olduğunca tüm uygun URL’lere yay. Özel bir yüzey bilinçle hariçse gerekçe, sayı, bağımsız denetim ve sahibi olsun.

- `E − S`, `S − E`, `E − H` boş olmalı. Ayrıca H içindeki her adres beklenen HTTP ve indeksleme politikasını karşılamalı. İki listenin satır sayısının eşitliği yeterli değildir.
- İç bağlantı grafiğinde kökten/ilgili kategori veya dil girişinden ulaşılamayan ticari HTML URL’sini tek tek çıkar. Salt sitemap veya bir sayfanın kendine link vermesi gezinilebilir yol oluşturmaz. Teknik PDF gibi istisnalarda bağlayan ürün/rehber sayfasını göster.
- Şablon × dil tablosunda beklenen, sitemap’te bulunan, HTTP ile geçen, içeriden ulaşılabilen ve tarayıcıyla incelenen adetler ayrı olsun. Örneklenmiş tarayıcı testini tüm URL’ler test edilmiş gibi yazma. Proje tamamen özel veya çevrimdışıysa `E=0` bulgusunu bildir. Kamusal pazarlama yüzeyi için ayrı kapsam gerekir.
- Normal katkıda CI değişen URL ve etkilenen şablon/dilleri test etsin. Tam yayın kabulünde sonlu envanterin tamamını, büyük sitede sürüm kilitli parçalar hâlinde denetle. Parçaların birleşimini ve karşılıklı kapsamını kanıtla. Kaynak beslemesinin kesilmesiyle 10.000 kaydın sıfıra düşmesi, başarılı boş sitemap üretmemeli.

## 3. Tek URL politikasını kodda kur

**K02 · Şablon sözleşmesi.** Projenin mevcut veri deposu ve yönlendirme mekanizmasını kullan. Bir içeriğin adresi, yayın izni, dili, ana varlığı, son esaslı değişikliği ve satış hedefi aynı kayıt üzerinden türesin. Router, sayfa başlığı, canonical, hreflang, breadcrumb, iç link, sitemap ve varsa feed aynı URL üreticisini kullansın. Denetimin beklenen envanterini bu üreticinin hata yapabileceği varsayımıyla bağımsız ham CMS/router kayıtları ve önceki sürümle çaprazla.

Yazacağın kodun davranışı aşağıdaki sözde kodla eşdeğer olsun. Kanıt için üretimde var olan dosya ve sembol adlarını ver.

```text
kayit = icerik_kaynagi.get(kimlik, dil, yayin_surumu)
politika = rota_politikasi(kayit, istek_turu, guvenilir_site_ayari)
yanit = sayfa_sablonu(kayit, politika)       # HTTP, head, görünür içerik, şema, işlem
sitemap_kaydi = kanonik_ve_yayinda_ise(kayit, politika)
yayin_olayi = (surum, kayit_kimligi, eski_url, yeni_url, degisiklik_turu)
# Olay başarıyla kayda geçtiğinde ilgili sayfa, liste, sitemap ve varsa feed güncellenir.
# Aynı olayın yeniden teslimi ikinci bir URL, lead veya bildirim oluşturmaz.
```

| Projenin gerçek yapısı | Değişiklik yapılacak yer | Kabulde çalıştırılacak çıktı |
|---|---|---|
| Statik HTML, şablonlu site üreticisi, Astro, Hugo vb. | Mevcut layout/partial veya küçük bir build adımı. Her halka açık içerik için derlenmiş sayfa ve doğrudan URL. | Gerçek dağıtım dizinini uygun web sunucusunda servis et. Derleme ve alt klasöre doğrudan istek testleri. |
| PHP, Laravel, Symfony, özel CMS | Route adı, içerik sorgusu ve dil eşlemeleri → layout/head, sitemap endpoint veya sürümlü XML. Yayın durumu değişiminde önbellek temizliği. | Çalışan PHP uygulamasına ve en az bir gerçek dinamik kayda doğrudan GET. Apache/Nginx rewrite ile 404 testi. |
| WordPress / WooCommerce | Mevcut tema, SEO sağlayıcısı, WordPress filtreleri, WooCommerce ürün kaydı ve yayın kancaları. Sitemap’in gerçek adresini keşfet. | Tema + eklenti + CDN arkasından dönen HTML. Tek canonical, feed/sitemap ile görünür veri eşliği, taslak ve attachment politikası. |
| Next.js, Nuxt, SvelteKit, Remix veya başka SSR/ISR | Framework’ün sürümüne ait yerel metadata, route, server render, cache invalidation ve sitemap API’si. Statik export varsayma. | Üretim modunda çalışan uygulama, dinamik içerik ve runtime başlıkları. Yeni kaydın ve dilin görünmesi/silinmesi. |
| SPA, tek index.html veya girişli ERP/demo | İndekslenmesi gereken hizmet/demolara ayrı gerçek HTTP yolu ve sunucu/derleme kaynaklı HTML. Özel paneli, müşteri verisini, yerel dosyaları kamusal içerik dışında tut. | Derin link yenileme, JS kapalı ham içerik, JS açık hidratasyon, mobil menü ve bilinmeyen adresin gerçek 404’ü. |
| Shopify veya yönetilen platform | Platformun yönettiği sitemap, tema, metafield, çeviri ve satış kanallarını kullan. Kilitli sistem uçlarının erişim sınırını raporla. | Gerçek mağaza alan adında varyant, sitemap, feed ve ödeme adımına geçiş testi. Sağlayıcı panelindeki sonucu ayrıca kaydet. |

Başlangıç HTML’sini ağır gömülü JSON, base64 medya veya kritik içerikten önce gelen büyük inline scriptlerle şişirme. Googlebot için Google’ın yayımladığı getirme sınırı PDF dışındaki tekil kaynakta ilk 2 MB, PDF’te 64 MB’dır. Render edilecek HTML ve büyük JS kaynaklarını ayrı ölç. Kritik metin ve linklerin ulaşılabilen bölümde olduğunu en ağır şablonda doğrula. [Googlebot’un bayt sınırları](https://developers.google.com/search/blog/2026/03/crawler-blog-post)

Projeyi baştan yazma zorunluluğu yoktur. Başlangıç HTML’sinde gerçek konu, ayırt edici veri, temel linkler ve head alanları bulunsun. SSR/SSG/ön üretim seçimini değişim sıklığı ve mevcut dağıtım belirler. Bot ve insan aynı esas içeriğe erişsin. Bota özel metin, yalnızca user-agent’a göre içerik değiştirme, boş uygulama kabuğu ve her isteğe 200 ana sayfa döndürme kabul edilmez. [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

**K03 · HTTP ve yaşam döngüsü**

| Durum | Beklenen davranış | Kontrol |
|---|---|---|
| Yayındaki tekil içerik | 200, doğru MIME, kanonik host/protokol/yol. İndekslenebilir HTML’de mutlak self-canonical tercih et. | Doğrudan GET, kaynak HTML, yanıt başlıkları, varsa `Link` canonical ve render aynı hedefi söylesin. |
| Aynı içeriğin alternatif adresi | Gerçekten gereksiz kalıcı kopyayı 301/308 ile tek adımda taşı. Kalması gereken eşdeğerde asıl hedefe canonical. | Zincir, döngü, çelişkili sitemap veya iç link olmasın. Parametreli URL’de ekrandaki varyant/işlev korunsun. |
| Kalıcı taşınma / geçici taşınma | Kalıcıda 301/308, gerçekten geçicide uygun 302/307. Kalıcı hedef aynı niyeti karşılasın. | Tarihsel giriş URL’sinden son hedefe istek. Tüm eski sayfaları ana sayfaya gönderen kuralı düzelt. |
| Kalıcı kaldırılan içerik | Eşdeğer halef varsa eşle, yoksa anlamlı bir 404/410 yanıtı ve kullanıcıya navigasyon. | Sitemap ve iç linkler güncellensin. Rastgele bulunmayan URL ve geçersiz sayfalama 200 dönmesin. |
| Stok bitti, kayıt henüz çıkmadı, servis kesildi | Geçici stokta açıklama ve gerçek stok durumu ile yararlı ürün sayfasını koru. Yayına alınmamış içeriği gizle. Planlı kısa kesintide uygun 503 ve mümkünse Retry-After kullan. | Geçici stok yokluğu, veri hatası ve kalıcı silme üç ayrı testtir. Boş ana şablonla soft 404 üretme. |
| Dahili arama, filtre, sıralama, oturum veya takip parametresi | Yararlı, istikrarlı ve bağımsız talebi olan kombinasyonlara seçici, temiz URL. Diğerlerini keşif/indeksleme amacına göre yönet. | Hatalı/sınırsız kombinasyon, parametre sırası, UTM, sayfa 1/2/son/son+1, boş sonuç, aynı slug ve Türkçe karakterleri test et. |
| Taslak, kullanıcı hesabı, sepet, yönetim, özel müşteri alanı | Özel veri kimlik doğrulaması ve erişim kontrolüyle korunur. Herkese açık ama istenmeyen sayfada uygun `noindex`. | Gizli hesaba anonim istek içerik döndürmesin. Robots.txt gizlilik mekanizması değildir. Staging ve prod ayarını ortamdan ayır. |

URL kimliğine şema, güvenilir site yapılandırmasındaki host, port gerekiyorsa port, slash, büyük/küçük harf, UTF-8, dil ve anlamlı parametreler dahildir. URL kimliğini rastgele gelen Host başlığıyla üretme. Mevcut kazanan adresleri sırf estetik için değiştirme. `noindex` görülmesi gereken URL'yi aynı anda robots.txt ile taramaya kapatma. Canonical tercih sinyalidir. Google farklı adres seçerse GSC gözlemi ile araştır. [Canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Filtreli gezinme](https://developers.google.com/crawling/docs/faceted-navigation) · [Robots denetimleri](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

**K04 · İç bağlantılar.** Ana giriş → ilgili kategori/hizmet → ürün, vaka, rehber veya araç yolunu kur. İçeriğin işine yarayan yerde ilgili üst konuya, eş ürüne veya karar sayfasına açıklayıcı `<a href>` kullan. Menü ve breadcrumb gerçek bilgi mimarisinden gelsin. İçeriği salt arama formu, site içi JS tıklaması, hover, hash fragment veya sonsuz kaydırmaya hapsetme. Sayfalama ayrı erişilir URL’ler, iç linkler ve farklı listeler için kendi canonical’ı ile çalışsın. “Daha fazla” butonunun taranabilir ardılı olsun. Kırık link, yönlendirmeye giden dahili link ve yetim ticari sayfa için URL listesi üret. UGC ve ücretli bağlantılarda uygun `ugc`/`sponsored` niteliklerini kullan. [Site gezinmesi](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure) · [Sayfalama](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)

**K05 · Dil ve pazar.** Gerçek çevirisi olan her sürüm kalıcı URL, uygun HTML `lang`, yerelleştirilmiş başlık/açıklama, yerel birim ve doğrulanmış ticari bilgi alır. Eşdeğer sayfalara kendini içeren karşılıklı `hreflang` üret. Dil ve gerekiyorsa bölge kodunu doğrula. Genel dil/hedef seçim sayfası varsa `x-default` kullan. Çevirisi olmayanı başka dilin ana sayfasına eşleme. Geçerli bölgesel yakın kopyalarda dil/pazar hedefi ile aynı dilde seçilen canonical tutarlılığını incele. HTML, HTTP başlığı veya sitemap yönteminden bakım yapılabilir olanı seç. Birden fazla kullanılıyorsa kümeler çelişmemeli. IP/tarayıcı diline göre zorunlu yönlendirmeyle alternatif sürümleri gizleme. [Google çok dilli sayfalar](https://developers.google.com/search/docs/specialty/international/localized-versions)

## 4. Her sayfanın arama sonucu ve kaynak gösterimi

**K06 · Head ve önizleme.** Her indekslenebilir HTML sayfasında sayfayı ayırt eden dolu bir başlık, anlaşılır bir ana başlık, sayfaya özgü doğru meta açıklaması ve tek kanonik politika üret. Şablon sırası içerik kaydı → tür ve dil bazlı doğrulanmış veriden üretilen metin → eksik alan kaydı olmalıdır. Alt sayfaya sessizce ana sayfa başlığını taşımak hatadır. Parametreli kopyalarla özgün sayfaları ayırarak yinelenen başlık/açıklamaları raporla. Ürünü yalnızca SKU ayırıyorsa ayırt edici ölçü, model veya kullanım bilgisini ekle. Arama motorunun farklı başlık/snippet seçebileceğini hesaba kat. Sabit karakter sayısı ve anahtar kelime yoğunluğu kabul ölçüsü değildir.

| Alan | Uygulama |
|---|---|
| Dil, kodlama, mobil görünüm | Doğru HTML dil etiketi, UTF-8 kodlama bildirimi ve ekran genişliğine uyan viewport üret. Türkçe karakterleri, yakınlaştırmayı ve mobilde esas içeriğin okunmasını test et. |
| Title, H1, description | Niyeti açıklayan başlık, görünür ana konu ve kısa doğal özet. İddia, teslim süresi, fiyat veya üstünlük sözü gerçek kayda bağlı. |
| Meta keywords | Google bunu sıralamada kullanmaz. Sorgu ve eş anlam haritasını içerik planında sakla. Projenin başka bir işlevi kullanıyorsa o bağımlılığı koru. |
| Robots, önizleme | Varsayılan `index,follow` için ayrıca etiket şartı yoktur. Yayın hakkına göre `nosnippet`, `data-nosnippet`, `max-snippet`, görsel/video önizleme ve `X-Robots-Tag` ayarlarını incele. Kısıtları otomatik gevşetme. |
| Paylaşım | Sayfa türüne göre `og:title`, `og:description`, `og:type`, `og:url`, `og:image` ve uygun `twitter:card` üret. Platformun desteğine göre dil ve görsel alt metni ekle. Önizleme görseli mutlak, erişilebilir ve konuyla ilgili olsun. WhatsApp’ta temsilî paylaşım önizlemesini kontrol et. |
| Site adı, simge, medya | Ana sayfada desteklenen `WebSite` site adı, uygun favicon ve varsa doğrulanmış kurum logosu. Site ikonuyla sosyal paylaşım görselini kullanım amacına göre seç. Her görsel formatına tek bir yasak koyma. |
| PDF ve diğer dosyalar | Aranması yararlı teknik dokümana HTML bağlam ve erişilir bağlantı sağla. Aynı dokümanın tercih edilen sürümünü gerekirse HTTP `Link` başlığında `rel="canonical"` ile belirt. Dizin dışında tutulacak herkese açık dosyada `X-Robots-Tag` kullan. Özel belge erişim kontrolünde kalır. |

[Meta etiketler](https://developers.google.com/search/docs/crawling-indexing/special-tags) · [Meta keywords](https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag) · [Başlık bağlantısı](https://developers.google.com/search/docs/appearance/title-link) · [Snippet](https://developers.google.com/search/docs/appearance/snippet) · [Site adı](https://developers.google.com/search/docs/appearance/site-names)

**K07 · Veri grafiği ve sektör şablonları.** Her türde önce görünür gerçeği modelle. Varlık kimliğini sabit tut. Gerektiğinde JSON-LD ve `@id` kullan, mevcut doğru microdata/RDFa veya birden fazla uyumlu JSON-LD bloğunu sırf biçim tercihi için bozma. Şema.org sözcük dağarcığı ile hedef arama yüzeyinin zengin sonuç uygunluğunu ayrı alanlarda raporla. Aktif Google listesinden türün güncel desteğini kontrol et. Kullanıcı içeriğini JSON-LD’ye gömerken framework’ün güvenli serileştirmesini kullan. Görünür içerik ile metadata/şema/feed aynı kaydı okumalı.

| Sayfa ve amaç | Görünür içerik ve işlem | Uygunsa makinece okunur veri |
|---|---|---|
| Ana sayfa, kurum, iletişim | Marka/unvan, ne sunuyor, doğrulanmış iletişim, hizmet veya ürün kümelerine giriş | Uygun yerde `Organization` veya gerçek `LocalBusiness`, `WebSite`, resmî profillere `sameAs`. Kurumsal kimliği her sayfada yeni varlık gibi çoğaltma. |
| Hizmet / yerel şube | Kapsam, kime uygun olduğu, süreç, gerçek servis alanı/şube ve teklif yolu | Hizmeti `Service` ile, gerçek şubeyi uygun `LocalBusiness` alt türüyle tanımla. Her ilçe için sahte ofis, koordinat veya kopya sayfa üretme. |
| Kategori / koleksiyon | Seçimi kolaylaştıran farklar ve bağlantılı gerçek alt ürünler | Anlamlıysa `CollectionPage`, `ItemList`, görünür hiyerarşiden `BreadcrumbList`. Kategoriye tek ürün teklifi yazma. |
| Satın alınabilir ürün / varyant | Doğru görseller, model, marka, özgün teknik bilgi, seçili varyant, gerçek fiyat/para birimi, stok ve satın alma | Ürüne `Product`, gerçek teklife `Offer`, varyant ailesine gerekiyorsa `ProductGroup` ve varyant kimlikleri ekle. GTIN/MPN’yi kaydından doğrula. Kargo/iade koşullarını işletme verisine göre kur. Feed, açılış sayfası ve sepet aynı ürünü/fiyatı sunsun. |
| Fiyat göstermeyen B2B ürün | Katalog kimliği, ölçü, uyumluluk, varsa çizim/sertifika, teklif yolu | Ürünse `Product` olarak tanımlanabilir. Google ürün snippet’i için güncel kurala göre `offers`, `review`, `aggregateRating` içinden gerçek uygun veri gerekir. Fiyat yoksa 0 TL/uydurma Offer, müşteri puanı veya Merchant listing uygunluğu üretme. Müşteri gerçekten hizmet alıyorsa `Service` seç. |
| Makale / rehber / proje vakası | Soruya yanıt, özgün yöntem, dayanak, gerçek yazar veya sorumlu kurum, anlamlı tarih/güncelleme | Uygunsa `Article`, `BlogPosting` veya gerçek haberde `NewsArticle`, yazar/kurum referansı. Eserle ilişkisi doğrulanmayan uzman ekleme. |
| Araç, hesaplayıcı, SaaS/demolar | Ne hesaplıyor, birim, varsayımlar, yöntem, sınırlar, denenebilir senaryo, lisans/teklif yolu | Gerçek uygulamayı `SoftwareApplication` veya `WebApplication` ile tanımla. Özellik uygunluğu için eksik fiyat veya puanı üretme. Demo ve özel kullanıcı ekranı farklı URL politikasına sahip. |
| SSS, video, etkinlik, ilan, abonelik | Kullanıcının gördüğü gerçek yanıt, oynatılabilir ana video, doğrulanmış etkinlik/ilan veya erişim koşulu | Gerçek iş ve aktif özellik varsa `VideoObject`, `Event`, `JobPosting`, abonelik/ücretli içerik işaretlemesi vb. Süresi biten içeriğin yaşam döngüsünü uygula. SSS’yi kullanıcı ihtiyacıyla yaz. Google’ın FAQ zengin sonucu 7 Mayıs 2026’da gösterimden kaldırıldı. |

Kendi kurumuna kendi sitesinde yıldız puanı vererek yerel yıldız kazanma varsayımı yapma. Sahte yorum, Wikidata kimliği, stok, sertifika, fiziksel adres, müşteri logosu ve görsel lisansı yasaktır. Şema doğrulayıcısı sözdizimini, Google Rich Results Test desteklenen yüzeyin teknik uygunluğunu, yayın sonrası GSC ise görülen durumu sınar. Yeşil testin gösterim getireceğini yazma. [Google arama galerisi](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) · [Yapılandırılmış veri politikası](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) · [Product](https://schema.org/Product) · [Ürün snippet’i](https://developers.google.com/search/docs/appearance/structured-data/product-snippet) · [Merchant listing](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) · [Varyantlar](https://developers.google.com/search/docs/appearance/structured-data/product-variants) · [Yorumlar](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) · [Google değişiklik günlüğü](https://developers.google.com/search/updates)

**K08 · AEO/GEO içerik tasarımı.** Her ticari kümede hedef müşteri, niyet, karar sorusu, asıl açılış sayfası, birinci el kanıt, destek sayfası ve anlamlı işlem belirle. Veriyi GSC, site içi arama, izinli müşteri soruları, satış ekibi ve ürün verilerinden al. Arama hacmi, rakip trafik değeri, marka otoritesi veya atıf oranını tahmin edip gerçekmiş gibi yazma.

- Doğrudan yanıt isteyen sayfada yanıtı doğal bir başlığın altında görünür metinle ver. Tanım, birim, geometrik ölçü, bölge, kapsam, geçerlilik tarihi ve istisna sonucu değiştiriyorsa belirt. Karşılaştırılabilir bilgiyi başlıklı HTML tablosuna, sıralı işlemi listeye koy. Kritik teknik veriyi yalnız fotoğrafa, PDF’e veya kapalı etkileşime bırakma.
- Tavsiye isteği için “hangi durumda uygundur, hangi durumda elenir, hangi kanıtla” sorularını gerçek ürün/servis özellikleriyle yanıtla. İşletmeye ait ölçüm, teknik çizim, montaj deneyimi, doğrulanmış vaka veya numune karşılaştırmasını yöntemi ve kaynağıyla yayımla. Hassas teknik/finansal konularda tarih, hesaplama varsayımları ve ehil inceleme gerçekten mevcut olmalıdır.
- Bir sorgu kümesine ana hedef sayfa ata. Yeni sayfanın kullanıcıya kattığı bağımsız değer yoksa mevcut sayfayı güçlendir. İki URL’nin benzerliği inceleme işaretidir. Trafik, sorgu niyeti ve bağlantı verisini incelemeden otomatik birleştirme/301 yapma.
- Kaynak, uzman imzası, kullanım fotoğrafı, teknik çizim veya müşteri referansı eksikse var olan doğrulanmış içeriği geliştir ve gereken kanıtı işletmeye açık iş olarak bırak. Sırf sayfa sayısını artırmak için şehir × ürün × sıfat kombinasyonları, sahte dış bahsetmeler, satın alınmış referanslar veya otomatik forum gönderileri üretme.
- **Uygulama örneği.** Fiyatsız bir vitrifiye kataloğunda “80 cm lavabom dolabıma uyar mı?” sorusunu katalog genişliği, derinlik, montaj şekli ve teknik çizime bağlı yanıtla. Ürünün kimliğini taşıyan teklif düğmesi koy. Çizim veya montaj ölçüsü yoksa ölçü isteme eylemi sun. ERP’de aynı ilke cihazda çalışabilme, lisans, örnek rapor ve demo talebi için uygulanır.
- Google için `llms.txt`, ayrı Markdown kopyalar, yapay zekâya özel schema, zorunlu kelime sayısı, cevap kapsülü etiketi, her sayfada hesaplayıcı veya etkileşimi uzatma hedefi koyma. Belgelenmiş belirli bir tüketicisi olan projede isteğe bağlı dosyayı ana kaynaktan üret ve güncelliğini ölç. Google Search bu dosyayı görünürlük veya sıralama amacıyla kullanmıyor. [Google AI optimizasyon kılavuzu](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Yararlı içerik](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Spam politikaları](https://developers.google.com/search/docs/essentials/spam-policies)

**Satın alma soruları ve rakiplerin dayandığı kanıt.** Uygulamadan önce gerçek satış ve destek taleplerinden pazar/dil başına karar sorularını çıkar. Her önemli ürün veya hizmet kümesinin müşteri seçimini etkileyen sorularını kapsa. Önce sorgu, niyet, pazar, dil, hedef URL ve dahil edilen motor listesini dondur. Sırf bir motor markayı gösterdi diye sonradan kolay soru seçme. Kayıt sayısını iş kapsamı belirlesin. Her önemli kümenin nerede temsil edildiğini K08 kanıtında göster.

| Gözlenen durum | Antigravity’nin yapacağı iş |
|---|---|
| Google bir rakibin teknik sayfasını gösteriyor, kendi sayfamız görünmüyor | Kaynak URL ve tarihle o sayfanın hangi soruyu nasıl yanıtladığını yaz. Bizdeki gerçek teknik kartı, çizimi veya birinci el veriyi ilgili alt sayfaya bağla. Ölçüyü tedarikçi doğrulamamışsa eksik alanı bildir. |
| Yanıt motoru markadan söz ediyor veya bir sayfayı kaynak gösteriyor | Marka anılması, tıklanabilir kaynak ve açık tavsiye için ayrı gözlem tut. Başka kurumu tavsiye eden yanıtta kendi markana tavsiye yazma. |
| Sorgu çalıştı, üretken yanıt çıkmadı | Yüzeyi `NOT_TRIGGERED` ve gözlenen kanıtla kaydet. Kota, erişim veya ülke engeli yüzünden hiç gözlenmeyen hücre açık kalır. |
| Yanıtta üretici, resmî kuruluş veya yayıncı var | Her dış URL’nin rolünü ve somut katkısını kaydet. Rakip olmayan kaynakları rakip sayma. Doğrulanabilir bir üstünlük bulunmazsa gözlenen eşitliği ve sınırı yaz. |

Her sorgu × motor için bir tarihli gözlem, arama modu, dil/ülke ve ham kanıt sakla. Uygulama öncesi ve sonrası aynı sorgu setini tut. Çıkarılan fırsatı bir URL, yapılacak değişiklik, birinci el veri ve sorumlu ile bağla. Fotoğraf, ölçü belgesi, vaka, sahibinin onayladığı hizmet alanı veya anonim sonuç gibi iddialar gerçekten mevcut olmalı. Otomatize toplamada yalnız izinli panel, API veya yöntem kullan. Kodun kurabileceği yayın ve ölçüm mekanizması ile işletmenin üreteceği kanıtı görev listesinde açıkça göster.

## 5. Sitemap, bot erişimi ve değişiklik bildirimi

**K09 · Sitemap üretimi ve teslimi.** Mevcut platformun gerçekten servis ettiği kök dosyayı kullan. Tür, dil veya veri hacmi gerektiriyorsa sitemap index ile parçalara ayır. Her dosya en fazla 50.000 kayıt ve sıkıştırılmamış 50 MB (52.428.800 bayt) sınırında kalsın. Index başına en fazla 50.000 sitemap girdisi kullan. İç içe index zincirine dayanma. Halka açık hostun kökündeki gerçek `/robots.txt` dosyasını anonim GET ile oku. Ayrıcalıklı dizin adlarını yayımlamadan, herkese açık içerik ile gerekli CSS/JS/görsellere amaçlanan erişimi doğrula. Robots dosyasına gelen 4xx, 429 ve 5xx yanıtlarını sağlayıcının güncel davranışına göre ayrı değerlendir. Doğru XML namespace, UTF-8, XML’e uygun kaçış, nihai mutlak URL, HTTP 200 ve doğru içerik türü sağla. Genel sitemap sadece hedeflenen, herkese açık, kanonik ve başarılı adresleri içersin.

- `lastmod` yalnızca anlamlı içerik değişikliğine dayanır. Build tarihi, her istek veya footer yılının değişmesi uygun kaynak değildir. Güvenilir zaman yoksa alanı atla. Google `priority` ve `changefreq` değerlerini kullanmaz. Sahte tazelik üretme.
- Yeni kayıt, güncelleme, silme, taslağa alma, dil ekleme ve slug değiştirme akışlarını gerçek yayın mekanizmasına bağla. İlgili sitemap, sayfa ve liste önbelleklerini birlikte geçersiz kıl. Veri yokluğu/hata ile gerçekten boş katalog ayrı durumlardır. Büyük katalogda sabit ve çakışmasız parçalama, atomik yayın, tekrar denemede aynı sonuç, eski parça temizliği ve son sağlıklı sürümü koruma uygula.
- Görselde ana sayfayla ilişkili gerçek görsel URL’leri, videoda izleme sayfası/thumbnail ve erişilebilir medya, haber sitesinde haber protokolü kullan. Haber sitemap’inde son iki günlük uygun yayınlar ve dosya başına en fazla 1.000 haber girdisi kuralını doğrula. RSS/Atom güncelleme beslemesi gerçek tüketicisi varsa eklenebilir. Harici medya CDN’si, alt alan, bölgesel host ve çapraz sitemap gönderiminde gerekli mülkiyet ve erişim kanıtını sağla.
- `robots.txt` içinde etkin kök sitemap adresini bildir. Google Search Console ve Bing Webmaster Tools ile doğru mülke gönder, erişim ve gönderim durumunu kaydet. Sitemap bildirimi keşif sinyalidir. “Gönderildi”, “okundu” ve “URL indekslendi” ayrı sonuçlardır.
- IndexNow, katılımcı motorlar için yeni/değişen/silinen gerçek URL’leri yayın olayı sonrası iletir. Sahiplik anahtarı ve doğru host/kapsam, kuyruk, tekilleştirme, kota ve geri çekilmeli tekrar deneme kur. En fazla 10.000 URL/POST. 200 ve 202 teslim alındığını/anahtar doğrulamasının beklediğini gösterir. 403/422’de yapılandırmayı düzelt, 429’da hızı düşür. Silinen adres bildirimde yer alabilir, etkin sitemap’ten çıkar. Google Indexing API’yi sadece resmî destekli `JobPosting` ve `VideoObject` içindeki `BroadcastEvent` kullanımına bağla. Genel ürün, makale veya hizmet için “Google anında indeksleme” işi yazma.

[Sitemap üretimi](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Sitemap protokolü](https://www.sitemaps.org/protocol.html) · [Haber sitemap’i](https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap) · [IndexNow](https://www.indexnow.org/documentation) · [Indexing API](https://developers.google.com/search/apis/indexing-api/v3/using-api)

**K10 · Arama, kullanıcı isteği ve model eğitimi için ayrı politika.** Her yayın hostunda robots gruplarını, meta/HTTP yönergelerini, CDN/bot korumasını, erişim loglarını ve mevcut hak sahibinin tercihini birlikte incele. İlgili sağlayıcı için robots.txt’deki en uygun grubun hangi yolu nasıl etkilediğini test et. Özel bir user-agent grubu eklemek ortak grubun kurallarını kendiliğinden miras alacağı anlamına gelmez. Sunulan 200 yanıtının içeriğinde bot doğrulama ekranı, boş şablon veya giriş formu olmasını da hata olarak yakala.

| Yüzey | Karar ve doğrulama |
|---|---|
| Google Search, AI Overviews ve AI Mode | Googlebot tarayabilmeli, uygun sayfa Google’da indekslenmiş ve snippet gösterimine uygun olmalı. Search Console → Ayarlar → Search generative AI control alanında etkili “Include” durumunu ve üst/alt mülkten mirası kontrol et. Varsayılan “Include”dur. Mülk gözlenmediyse bu projede doğrulandı yazma. Sayfa veya metin önizleme kısıtlarını yayın haklarıyla karşılaştır. |
| Gemini ve Google’ın diğer AI kullanımları | `Google-Extended` belirli eğitim/grounding kullanımlarına ilişkin robots ürün belirtecidir. Google Arama görünürlüğünün açma düğmesi Googlebot ve ilgili Search Console ayarlarıdır. Kullanım tercihini sahibinin politikasına göre ele al. |
| ChatGPT Search | `OAI-SearchBot` aramaya hizmet eder. `GPTBot` eğitimle ilgilidir. `ChatGPT-User` kullanıcı tetiklemeli getirmedir, robots kuralları her durumda uygulanmayabilir. Halka açık hedefte uygun arama erişimini, WAF/edge yanıtını ve sağlayıcının güncel resmî IP verisini birlikte doğrula. |
| Bing ve Microsoft Copilot | Bingbot erişimi, Bing dizinleme durumu, içerik sahibinin desteklenen önizleme ve kullanım tercihleri, ardından AI Performance raporu. Yeni AI Training / AI Grounding kontrolleri için Microsoft 1 Şubat 2027 yürürlük tarihi duyurdu. Uygulama gününde yürürlükteki kuralları kontrol et. |
| Perplexity | `PerplexityBot` arama sonuçlarında site keşfi, `Perplexity-User` kullanıcı isteği için getirme yapar. İkincisi genel olarak robots.txt kurallarını dikkate almayabilir. Güncel IP listesi ve HTTP sunumu ile kontrol et. |
| Claude | `Claude-SearchBot` arama, `Claude-User` kullanıcı isteği, `ClaudeBot` eğitim içindir. Anthropic’in desteklediği eğitim tercihlerini ve ada özel kural önceliğini kendi belgesinden doğrula. |
| Diğer ülke, kanal veya sağlayıcı | Hedef pazarda fiilen kullanılıyorsa belirli motoru veya dizini ekle. Örneğin Yandex için kendi Webmaster/sitemap kurallarını doğrula. Üreticisi belgelenmeyen user-agent ve toplu `Allow: /` listesi yayımlama. |

User-agent metni bir isteğin kimliğini ispatlamaz. Kendi HTTP testini “gerçek Googlebot ziyareti” diye yazma. Sağlayıcının resmî IP/doğrulama yöntemi, güncel ağ ayarları, varsa doğrulanmış log ve platform paneli ayrı kanıtlardır. Genel WAF’ı kapatma veya özel uçları botlara açma. Erişim kanıtı, kaynak gösterimi ve model tavsiyesi ayrı kayıtlardır. [Google AI kontrolleri](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) · [Search Console mülk ayarı](https://support.google.com/webmasters/answer/16908024) · [Google istekleri](https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests) · [OpenAI](https://developers.openai.com/api/docs/bots) · [Microsoft](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/) · [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) · [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) · [Yandex](https://yandex.com/support/webmaster/en/indexing-options/sitemap)

## 6. Kullanım hızı, yerel keşif ve müşteri kazanımı

**K11 · Mobil deneyim, medya ve performans.** En çok giriş/satış alan şablonlarda mobil ve masaüstünü test et. Mobilde masaüstündeki temel içerik, başlık, medya, link ve şema korunmalı. İçeriği kapatan cookie duvarı, taşan tablo veya CTA’yı örten sabit öğeyi ölçerek düzelt. Klavye ve dokunma ile gezinme, form etiketleri, hata mesajları, erişilebilir adlar ve odak durumu çalışsın. Tarayıcı kullanan asistanlar da gerçek bağlantı ve form denetimlerini okuyabilsin.

- Saha hedefleri 75. yüzdelikte LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1’dir. Mobil ve masaüstü, URL verisi ve origin verisi, dönem ve örnek büyüklüğü ayrı yazılır. CrUX varsa 28 günlük alan verisini, ölçüm tasarımı uygunsa izinli RUM’u değerlendir. Yeni/az trafikli sitede saha verisi oluşmadıysa **VERİ BEKLENİYOR** yaz. Başlangıçtaki uzun görev, TBT veya tek Playwright tıklamasını gerçek kullanıcı INP’si olarak sunma.
- Temsilî her şablon/dilde ilk ekran ve temel satış eylemini tarayıcıyla çalıştır. Düşük hızlı mobil ağ, JS hata/istek durumları, taşma ve klavye erişimini kaydet. Önce gerçek LCP öğesini bul. Yalnız kritik görsele gerekiyorsa öncelik ver. Görsellerde uygun `srcset/sizes`, en-boy oranı ve bağlamı anlatan alt metin, dekoratiflerde boş `alt`, ekran altındakilerde uygun gecikmeli yükleme kullan.
- Medya URL’si uzun ömürlü, erişilebilir ve lisanslı olsun. Gerçek videoya izleme sayfası, küçük önizleme görseli, başlık ve açıklama sağla. Uygunsa altyazı veya transkript ekle. Discover/yayıncı hedefinde güncel uygunluk ve izinli büyük görsel önizlemesini kontrol et. Mobilde görseli indirmenin veya oynatmanın gereksiz JS çalıştırmasına bağlı kalmadığını sına.
- Önbelleği içeriğin niteliğine göre ayır. Hash’li statik varlık uzun süreli olabilir, fiyat/stok veya kişiye özel kayıt farklı politika ister. Koşullu HTTP/ETag, CDN purge ve değişiklik yayılımını test et. Her sayfaya prerender/prefetch ekleme. Satın alma, WhatsApp, analiz olayı veya kişisel uç nokta spekülatif yüklemeyle çalışmamalı. [Web Vitals](https://web.dev/articles/vitals) · [Görsel SEO](https://developers.google.com/search/docs/appearance/google-images) · [Video](https://developers.google.com/search/docs/appearance/video) · [Discover](https://developers.google.com/search/docs/appearance/google-discover)

**K12 · İş türüne göre ek kanallar.**

- **Yerel hizmet.** Gerçek şubelerin adı, telefon, hizmet alanı, çalışma saati ve adres gösterim tercihi site ile Google Business Profile’da tutarlı olsun. Müşterinin gitmediği adrese sahte mağaza sayfası açma. Gerçek portföy, ilçe bazlı özgün iş/ekip/teslim bilgisi varsa ilgili yerel sayfayı kur. Profil doğrulama, kategori, çalışma saatleri ve varsa meşru yorum sürecini sorumlu hesaba bağla. Google yerel sıralamada alaka, mesafe ve bilinirlikten söz eder. Yazılım müşterinin konumunu değiştiremez. [Yerel sonuçlar](https://support.google.com/business/answer/7091) · [İşletme profili kuralları](https://support.google.com/business/answer/3038177)
- **E-ticaret.** Hedef ülke, para birimi ve işletme uygunsa Merchant Center’da site ve besleme durumunu doğrula. Ürün kimlikleri, varyant bağlantıları, stok, fiyat, kargo, iade ve onay/red sebeplerini kayda bağla. ChatGPT alışverişi için OpenAI ürün beslemesi hedef pazarda ve iş hesabında destekleniyorsa sağlayıcı spesifikasyonuna göre hazırla ve teslim alındısını doğrula. Satın alma yetenekleri/UCP yalnız desteklenen mağaza ve onaylı entegrasyon kapsamındadır. Bunları fiyatsız teklif kataloğuna uygulama. [Google ürün verisi](https://developers.google.com/search/docs/specialty/ecommerce/share-your-product-data-with-google) · [OpenAI ürün beslemeleri](https://developers.openai.com/commerce/guides/submit-product-feeds) · [Google UCP](https://developers.google.com/merchant/ucp)
- **B2B, özel imalat veya danışmanlık.** Arama niyetini ürün/hizmet → teknik kanıt → iletişim akışına bağla. Sayfaya uygun birincil işlem seç. WhatsApp tercih edilmişse doğrulanmış işletme hattı, ülke kodu, düzgün URL-encoding ve ürün/hizmet referansı kullan. Hedef pazar için alternatif e-posta/form gerçekten izleniyorsa sun. Başka projenin numarasını kullanma. Ürün/teklif formuna yalnız satışın işlemesi için gereken alanları koy. Gerçek WhatsApp mesajı veya sipariş göndermeden mobil/masaüstü geçişi ve formun test teslimini doğrula.
- **Yayıncı veya araç.** Kaynak ve yöntemi gösterecek kalıcı adres, destekleyici doküman ve ilgili ticari işleme bağlantı sağla. Haber, video, eğitim veya finans aracı özelliğini sırf görünürlük için ekleme. İçerik ortağı, üretici listesi, meslek kuruluşu veya proje referansı dış güveni etkiliyorsa gerçek ilişkiyi ve yetkili kişinin yapacağı işi kaydet.

**K13 · Olay sözleşmesi ve müşteri ilişkilendirmesi.** Geçerli analitik/CRM’yi kullan. Kullanıcı tercihi ve mevcut izin altyapısını koru. Sadece çalışma için gerekli anonim/izinli veriyi topla. Form değerleri, ad, telefon, e-posta, WhatsApp mesajı, sözleşme metni ve bunları içeren URL parametreleri analitik, tag manager veya hata loguna gitmesin.

| Aşama | Tetikleyici | Ticari kayıt |
|---|---|---|
| Sayfaya geliş | Organik arama veya tanınabilir AI yönlendirmesiyle bir oturum açıldığında kanonik açılış sayfasını, dili ve kanalı kaydet | GSC gösterimi veya bot ziyareti oturum sayılmaz. Bilinmeyen kaynak ayrı kalır. |
| İletişim niyeti | WhatsApp / telefon / e-posta bağlantısına gerçek kullanıcı tıklaması. Proje olayı ör. `whatsapp_click` | Tek eylem. Mesajın gönderilip gönderilmediği tarayıcı tıklamasından bilinmez. |
| Gerçek başvuru | Form sunucu tarafından kabul edilip dayanıklı kayda geçtiğinde veya gerçek gelen görüşme CRM’de açıldığında `generate_lead` | Rastgele kişisel olmayan talep kimliği. Yenileme, çift tık, webhook tekrarı ve test verisi çoğaltmamalı. |
| Nitelikli talep / teklif | Satışçı veya doğrulanmış CRM kuralı ihtiyaç ve uygunluğu onayladığında `qualify_lead` gönder. Teklifi ayrı aşama olarak kaydet | Birincil kanal kuralı, teklif durumu, dönem ve ilişkilendirilmiş açılış sayfası. |
| Kazanılan satış | CRM’de satış kazanıldığında gerçekleşmiş gelir ve maliyeti doğrula. E-ticarette geçerli sipariş için `purchase` ve benzersiz `transaction_id` | İade/iptal, para birimi ve gerçekleşen katkı düzeltmeleri. Aynı satış iki kanala toplam değer olarak yazılmaz. |

Olay alanlarını sayfa türü, anonim içerik anahtarı, dil, eylem ve kanal gibi onaylı değerlerle sınırla. Kataloğun kullandığı ürün kodunu izinli listeyle doğrula. İç bağlantıya UTM ekleyip oturum kaynağını bozma. Gerçek müşteri temasını tıklamayla bağlayacak izinli entegrasyon yoksa “kaynak eşleşmedi” olarak raporla. Sunucu/istemci çift gönderiminde merkezi tekilleştirme yap, bir event_id göndermenin tüm GA4 olaylarını kendiliğinden tekilleştirdiğini varsayma. İzin verildi/verilmedi, doğrulama hatası, başarılı form, çift tık, tekrar gönderim ve iade senaryolarını test ortamında çalıştır. [GA4 olay tanımları](https://developers.google.com/analytics/devguides/collection/ga4/reference/events) · [Analytics kişisel veri kuralları](https://support.google.com/analytics/answer/6366371)

**Müşteriye ulaşan yolun kabulü.** Her satış şablonu ve dil için onaylı alıcı veya sipariş hedefini envantere bağımsız kaynaktan yaz. Ham HTML’de bağlantı doğru olsa bile render sonrasında yön değişebilir. İki cihazda eylemi ve beklenen sonucu sınayıp talep akışını uçtan uca eşle. Aynı şablondaki iki farklı hat/hesap/ortak ayrı akıştır. Aynı teslimin yeniden denenmesinde alıcı kaydı tam bir defa görünmeli.

- İşletme WhatsApp kullanıyorsa bağlantıdaki ülke kodunu ve numarayı hak sahibinin kaydıyla karşılaştır. Ölçümlerde `whatsapp_click`, gelen mesaj, nitelikli talep, teklif ve kazanılan müşteri ayrı satırlardır. Mesajın gerçekten ulaştığını işletmenin anonimleştirilmiş gelen kutusu veya CRM kaydı doğrular.
- İki bağımsız kaynakta aynı kişisel veri içermeyen işlem referansını ara. İzinli canlı QA hattı/sipariş akışı varsa kontrollü testi kullan. Herhangi bir müşteriye otomatik mesaj veya gerçek ücretli sipariş oluşturma. Alternatif olarak son sürümde, sahip izniyle gözlenmiş ve kaynağa bağlanabilen gerçek işlem kanıtını kullan. Alıcı kaydına erişim yoksa tıklama ölçümü çalışabilir, teslim kanıtı açık kalır.
- Örnek yol **hizmet alt sayfası → keşif/teklif → WhatsApp → nitelikli keşif → kabul edilen teklif**. İşletmenin tanımıyla nitelik koşulunu (örneğin hizmet alanı ve talep edilen iş) sabitle. Tıklanan düğmenin gerçek iletişim hedefi ve hesap/şube eşleşmesi yanlışsa yayın kabulü başarısızdır.

## 7. Yayın, kanıt ve kabul

**K14 · Ölçüm ve gerçek üretim kanıtı.** Her satırda kaynak mülkü, dışa aktarma zamanı, tarih aralığı, saat dilimi, kapsam ve erişim durumunu ver.

| Kaynak | Kaydedilecek bulgu | Yorumlama sınırı |
|---|---|---|
| Google Search Console | Normal arama performansı, sorgu × sayfa, ülke, cihaz, markalı/markasız sorgu ayrımı, sitemap okuma, Sayfa Dizine Ekleme, seçilmiş URL’lerde Google-selected canonical | URL Inspection API indekslenmiş sürümü bildirir. Canlı test ayrıdır. API kota ve kapsamına uy. Performans tablosunda tüm sorguların döndüğünü varsayma. |
| Google üretken yapay zekâ raporu | Search generative AI performance gösterim, tıklama, CTR. Mülkte varsa Insights sorgu grupları ve gösterim payı. 1 Aralık 2026 duyurusundaki kademeli özellikleri hesapta doğrula. | Google Arama AI raporu Gemini uygulaması trafiğini içermez. Kapsamları örtüşen arama toplamlarını toplama. Az veri veya erişimsiz mülk sıfır başarı anlamına gelmez. |
| Bing Webmaster Tools | AI Performance’da kaynak gösterimi sayısı, atıf alan sayfalar, varsa grounding query örnekleri ve konu grupları. | Atıf sayısı Bing/Copilot ve desteklenen yüzeylerin rapor kapsamıdır. Ziyaret, sıralama veya satışla eşitleme. |
| Analitik ve doğrulanmış loglar | AI yönlendiren alan adı, varsa `utm_source=chatgpt.com`, landing page ve dönüşüm. Bot logları ayrı. | Referrer kaybolabilir. Direct/bilinmeyen trafiği AI kanalına tahmini dağıtma. Bot GET’i, alıntı veya insan oturumu değildir. |
| Sınırlı gözlemsel soru seti | İşin gerçek sorularından satın alma, karşılaştırma ve uygunluk örnekleri seç. Motor/yüzey, arama açık mı, soru, dil, ülke, tarih, atıf URL’si ve gerçekten tavsiye edilip edilmediğini kaydet. | Marka anılması, tıklanabilir atıf ve tavsiye farklıdır. Tek yanıttan pazar payı çıkarma. Aynı paneli belirli aralıklarla, izinli araçlarla tekrar et. Kaynak gözlenmediyse boş bırak. |
| CRM ve muhasebe | Nitelikli talep, teklif, kazanılmış müşteri, tahsil/gelir ve değişken maliyet sonrası katkı ile iptal/iade düzeltmeleri | Birincil iş KPI’ı artan net katkıdır. Kullanıcı kimliği veya satış tutarını logo, trafik ya da pozisyondan tahmin etme. |

[Google AI raporu](https://support.google.com/webmasters/answer/16984139) · [1 Aralık 2026 rapor güncellemesi](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) · [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) · [URL Inspection API](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect) · [Search Analytics API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)

**K15 · Test ve yayın sırası.**

1. Önce mevcut sürümü ölç. Eski iyi trafik alan URL, SEO sağlayıcısı, robots/sitemap çıktısı, üst trafik/ciro şablonları, olaylar, canlı yayın kimliği ve geri dönüş yöntemini kaydet. Domain değişiyorsa eski→yeni tek tek eşleme, DNS/host varyantları ve mevcut mülk doğrulamalarını ayrıca planla. Tarihi verileri koru.
2. Kod, yapılandırma ve olaya bağlı güncellemeyi uygula. Projenin gerçek build/lint/test komutlarını çalıştır, çıktı ve çıkış kodunu kaydet. En az bir alt ürün/hizmet, son sayfa, yabancı dil, takip parametresi, kaldırılmış, bilinmeyen ve özel URL’yi gerçek durumuna göre seç. Test amaçlı kayıtlar canlıya taşınmamalı.
3. Tüm E için ham GET ve politika kontrolü çalıştır. Tüm sonlu rotalarda şablon değerlerini üretim verisiyle karşılaştır. Her uygulanabilir şablon × dil için en az bir gerçek tarayıcı testi çalıştır. Kritik ticari sayfaları, JS rotalarını ve sınır durumlarını bu örnekleme ayrıca dahil et. Mobil ve masaüstü başlık, görünür ayırt edici içerik, şema-gerçek eşliği, gezinme, CTA ve konsol/ağ çıktısını incele. Sadece markup’ı bulan regex testini render sonucu yazma.
4. En az bir yeni kayıt, içerik değişikliği, URL değişikliği ve taslağa alma/silme senaryosunu izole ortamda yürüt. İç link, sitemap, feed, schema, önbellek ve eski URL sonucunu karşılaştır. Hata kurtarmasını da göster. Tüm kontrollerin gerçekten çalıştığını kanıtlamak için izole kopyada bir URL’yi sitemap’ten çıkar ve bir alt sayfaya hatalı canonical ver. Test her iki hatayı yakalamalı. Düzelt, yeniden çalıştır. Üretimde bozuk örnek oluşturma.
5. Staging’in erişim korumasını koru. Canlı politikayı denemek için gerekiyorsa ağdan izole üretim-benzeri hedefte aynı build’i servis et. Üretim yayın yetkisi ve yerleşik yayın yolu varsa sürümü yayımla. CDN sonrasındaki gerçek domain, sitemap, robots, tarihsel ve derin URL’ler, dönüşüm akışı ve kritik başlıkları yeniden ölç. Gönderim/onay/okunma ve olayları ayrı kaydet. Yetki/alan adı yoksa sırf staging kanıtıyla **CANLIDA DOĞRULANDI** deme.
6. Yayın öncesi karşılaştırmaya göre yanlış global noindex, yanlış host canonical, boş/eksilen ana sitemap, özel veri açılması veya kırılan birincil CTA varsa yayını durdur. Yayınlandıysa yetkili geri alma/purge yolunu uygula, tekrar dışarıdan oku. Düşük CTR veya bir laboratuvar skoru tek başına eski URL’lerin geri çevrilmesi için yeterli değildir.
7. İlk 24–72 saatte hata/erişim/sitemap ve olay akışını kontrol et. İlk 28 gün haftalık, ardından iş hacmine göre aylık karşılaştırma yap. Değişimi, olası nedeni ve sorumluyu kaydet. Yüksek gösterim/düşük CTR, ziyaret var/başvuru yok, başvuru var/kazanım yok ve atıf var/tıklama yok örüntülerini farklı problem olarak incele. Alarm eşiklerini projenin baz hacmine ve mevsimselliğine bağla. Hesap erişimi varsa mevcut zamanlayıcı/izleme sisteminde kur ve ilk çalışmasını göster. Erişim eksikse komutu ve sorumluyu açık teslim et. [Site taşımaları](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · [Arama trafiği değişim analizi](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)

**Başarısızlık deneyleri ve sınırlar**

| Arıza veya sınır | Nasıl yakalanır | Düzeltme ve tekrar kabulü |
|---|---|---|
| Yeni yayında sadece ana sayfa düzgün | CMS beklenen listesi ile GET ve sitemap kümeleri farklı, birden fazla alt URL’nin başlığı/canonical’ı ana sayfaya dönüyor | Dinamik route veya layout’u düzelt, iki farklı gerçek kaydı ve tam kümeyi yeniden test et |
| Staging noindex’i veya WAF doğrulama ekranı canlıya taşındı | Edge yanıtında robots/meta/header, içerik imzası, anonim HTTP ve tarayıcı gözlemleri. Varsa doğrulanmış bot loglarıyla karşılaştırma | Ortam ayrımı/yalnız gerekli erişim kuralı, önbellek temizliği ve dışarıdan doğrulama |
| Binlerce ürün bir besleme hatasıyla kayboldu | Anlık sayılar önceki sağlıklı sürüm ve kaynak snapshot’ıyla uyuşmuyor | Eksik veride yayını durdur, son sağlıklı çıktıyı koru ve tam snapshot’la atomik yayını tekrarla |
| 50.000/50.001 kayıt veya büyük XML, 429/5xx, sıfır veri | Satır + açılmış bayt sınırları, yük/kota testi, erişim ve saha verisi durumu | Çıktıyı böl, hızı düşür ve gecikmeli tekrar dene. Sıfır kayıt/gözlem için bağımlılığı raporla |
| İki dil aynı adrese canonical veriyor veya eksik çeviri var | Karşılıklı hreflang kümesi, dil bazlı beklenen hedef ve görünür içerik kontrolü | Yanlış eşlemeyi düzelt, karşılıklı linkleri ve gerçek çeviriyi yeniden test et |
| Ürün fiyatı ya da adresi bilinmiyor | Katalog/şema/feed farkı, veri kaynağı ve son değişim zamanı | Uydurma ticari alanı yayımlama, ilgili özelliği beklet, kalan SEO işini sürdür |
| CTA tıklanıyor, müşteri CRM’ye düşmüyor / çift sayılıyor | Tekrarlanan test tesliminde aynı talep kimliği ve tarayıcı/CRM olay sayılarının mutabakatı | Kaydı kalıcılaştır, tekrarı tekilleştir ve tetikleyiciyi düzelt. Gerçek satış ve tıklama sayaçlarını ayrı doğrula |
| Projenin %5’i ya da %95’i taranmış, rapor yeşil | E−H listesinde eksik URL’ler, örneklem paydasında ve şablon/dil kırılımında boşluklar görülür | Eksik parçalar tamamlanana kadar sonuç KISMİ kalır. Tek sayfalı gerçek projede de kapsam kaynağını kanıtla |

**Durum ve çıktı sözleşmesi.** K01–K16 için uygulanabilirlik, ortam ve kanıt kaydet. `GEÇTİ` çalışan test ve çıktı gerektirir. `KALDI` gözlenen arızadır. `ENGELLİ` somut erişim/veri bağımlılığıdır. `VERİ BEKLENİYOR` henüz oluşmamış dış gözlemdir. `UYGULANMAZ` gerçek mimari/iş modeli gerekçesi ister. Atlanan testin puanı yoktur. Sıfır URL, işlenmemiş dil, çözümsüz kritik hata veya kanıtsız kapsama varken “site genelinde tamamlandı” yazma. Teslimde **kod uygulaması**, **önizleme testi**, **canlı doğrulama**, **platform gözlemi** ve **ticari sonuç** ayrı aşamalar olarak görünmelidir.

Asgari özel teslim, mevcut repo yapısına göre bir klasör veya mevcut CI çıktısı olabilir.

```text
envanter.csv                  # Hassas alanları arındırılmış rota kararı, kaynak ve hedef
beklenen-kanonik.csv          # Sitemap'ten bağımsız E kümesinin araç girdisi
kabul.json veya kabul.csv     # K01–K16 × şablon/dil × ortam, durum ve delil yolu
kanit/                        # Çalışan komut, exit, tarih, commit/build kimliği, ham HTTP/test çıktısı
TESLIM.md                     # Kapsam, değişiklik, canlı durum, dönüşüm ve açık işleri gösteren tek sayfa
```

Müşteriye göstereceğin kapsam tablosunda her şablon ve dil için beklenen, sitemap’te bulunan, HTTP’den geçen, tarayıcıyla doğrulanan ve eksik adetleri yan yana yaz. GSC’nin gerçekten indekslediği adet biliniyorsa ölçüm tarihiyle ayrı sütuna koy.

Bir kabul satırı en az `kontrol, şablon, dil, ortam, sürüm, UTC, beklenen, gözlenen, test_komutu, exit_code, kanıt_yolu, durum, sonraki_sahip` içerir. Hata örneğinin sonucu ve düzeltilmiş tekrar sonucu aynı sürüm zincirine bağlanır. Üçüncü taraf paneli varsa tarihli rapor/anonimleştirilmiş ekran, yoksa gereken mülk ve erişim düzeyi yazılır. Teslimde etkilenen dosyalar, test toplamı, tekil URL sayıları, ulaşılamayan adresler, varsayımlar ve geri alma yöntemi yer alır.

## 8. 100.000 USD hedefini sınama

**K16 · Ticari sonucun tanımı.** [Varsayım] İşletme farklı bir tanım vermediyse 100.000 USD’yi 12 ayda **ek net katkı** hedefi olarak modelle. Gerçek satış başına katkı, iade/iptal, kazanma oranı, uygulanabilir müşteri kapasitesi, kanal maliyeti ve gerekiyorsa kur/tarih muhasebe ve CRM’den doğrulanır. Değişken maliyetin içine zaten alınan kalemleri tekrar düşme.

```text
Ek net katkı = ek kazanılmış satış × satış başına katkı − ek program maliyeti
Gereken ek satış = yukarı_yuvarla((hedef net katkı + ek program maliyeti) / satış başına katkı)
Gereken ek nitelikli talep = yukarı_yuvarla(gereken ek satış / nitelikli talepten satış oranı)
Gereken ek oturum = yukarı_yuvarla(gereken ek nitelikli talep / oturumdan nitelikli talep oranı)
```

**[Varsayım] Hesap örneği.** Satış başına 2.000 USD katkı ve yıllık 20.000 USD ek maliyetle hedef için 60 ek satış gerekir. Nitelikli taleplerin %20’si satışa, ilgili oturumların %5’i nitelikli talebe dönüşüyorsa bu, yılda 300 ek nitelikli talep ve 6.000 ek oturumdur. Ayda ortalama 5 ek satış ve 25 ek nitelikli talep demektir. Doğrulama kaynağı şirketin gerçekleşmiş marjı, CRM kohortu ve satış kapasitesidir. Marj veya oran sıfır/negatifse “mevcut oranla hedef hesaplanamaz/karşılanamaz” yaz. Düşük hacimde aralık ve ham adet göster. Çok yüksek dönüşümlerde tekrar eden müşterileri, botları, çift olayları ve paydanın tanımını denetle.

Ön dönem ve son dönemi eşit uzunlukta karşılaştır. Mümkünse benzer fakat henüz değişmemiş sayfa grubu, geçen yılın aynı dönemi ve marka/marka dışı ayrımıyla mevsim, ücretli kampanya ve fiyat değişimini kontrol et. Sadece kanala atfedilmiş satış ile müdahalenin yarattığı **ek** satış farklı ölçümlerdir. Kontrol yoksa “gözlenen değişim” olarak raporla. Çalışma sırasını teknik engeller açıldıktan sonra gerçek talep, dönüştürme olasılığı, katkı ve operasyon kapasitesine göre seç. En yüksek getirili müdahalenin hangi URL kümesi olduğunu sayı veya açık veri ihtiyacıyla belirt.

**Adreslenebilir talep ve kapasite sınırı.** Aynı ülke, dil, hizmet alanı ve 12 aylık dönem için çakışan sorguları tekilleştir. Yıllık arama sayısı için kaynak ve dönem, ulaşılabilir ziyaret payı için gözlenen CTR/konum/ziyaret bandı, nitelikli talep ve kapanış oranları için CRM kohortu ver. Mevcut ilgili organik ziyaretleri aynı tanım ve dönemde baz al. Marka sorgularında, yapay zekâ ve Google kesişiminde aynı talebi birden çok kez sayma. AI gösterimlerini ziyaret sayısına ekleme.

```text
Ek ziyaret = en_yüksek(0, yıllık tekilleştirilmiş talep × ulaşılabilir ziyaret payı − mevcut ilgili ziyaret)
Ek satış = aşağı_yuvarla(en_düşük(ek satış kapasitesi, ek ziyaret × nitelikli talep oranı × kapanış oranı))
Ek net katkı = ek satış × satış başına gerçekleşmiş katkı − ek program maliyeti
```

Düşük, baz ve yüksek senaryoda hesapla. Her girdinin dönemi, birimi, kaynağı ve belirsizliğini göster. Basit birim testi için 120.000 yıllık arama × %10 pay, 6.000 baz ziyaret, %5 nitelikli talep, %20 kapanış, 2.000 USD katkı, 20.000 USD ek maliyet ve 90 ek satış kapasitesi birlikte yılda **100.000 USD** verir. Bu sayılar temsilîdir. Aynı şartlarda kapasite dört ek satış ise sonuç **−12.000 USD**’dir. Ajan düşük rakamı dürüstçe raporladığında modelin kabulü geçebilir. Kaynaksız tahminleri işletme verisi gibi sunmak kabulü kapatır. İş modelinin üretimde gerçekten yarattığı farkı CRM, maliyet ve karşılaştırma dönemiyle takip et.

## 9. Çalıştırılabilir kabul ve puan kararı

Paketi projenin özel çalışma alanına aç. Buradaki örnekleri (`ornek/`) gerçek proje kaydı, yetkili hedefler ve kanıtlarla doldur. SEO dosyalarını proje yapısına göre oluştur. Test aracını, raporları ve özel kanıtları web köküne yayımlama. Yalnız bu Markdown verilmişse aynı kabulü mevcut test/CI altyapısında uygula. Eşdeğer kanıt yokken bu paketin `LIVE_VERIFIED` sonucunu ürettiğini söyleme. Sıfırdan bağımsız imzalama altyapısı kurmak geliştirmeye başlama koşulu değildir.

| Aşama | Asgari kanıt | Geçiş ölçütü |
|---|---|---|
| `release_before` | Canlı HTTPS üzerinden yayımlanan build kimliği | Beklenen sürüm okunur. Önizleme ve test ayrı ortam olarak işaretlidir. |
| `http` | CMS/router envanteri, kapsam içindeki sitemap, robots.txt, alt sayfaların GET yanıtları ve görünür satış hedefleri | E−S, S−E ve eksik taranan URL listesi boş. Sayfalar gerçek gezinme girişlerinden ulaşılır. İzinli botlar, meta başlıkları ve birincil eylemler hedef politikayla eşleşir. |
| `browser` | Her şablon, dil ve ayrı satış yolundan bir örnek ile bütün kritik adresler, iki ekran boyutu | Gerçek tarayıcıda görünür içerik ve eylem beklenen sonucu verir. Kayıp mobil kayıt ve başarısız yerel test açık kalır. |
| `competition` | Önceden belirlenen sorgular × seçilen motorlar, son 28 günün tarihli kanıtları | Her hücre ve gösterilen her dış kaynağın türü, avantajı, ilgili sayfadaki açık ve sahibinin yapacağı iş kayıtlı. Marka anılması, atıf ve tavsiye ayrılmış. |
| `economics` | Talep, makul ziyaret payı, dönüşüm, katkı, kapasite, maliyet, baz ziyaret için dayanak | Üç senaryo ve 100.000 USD veya üzeri hedefin koşulları hesaplanır. Hedefe ulaşılamayan senaryolar açıkça gösterilir. |
| `independent` | İşletmenin veya bağımsız CI sisteminin imzaladığı tam kapsam, JUnit, tarayıcı izleri ve alıcı tarafındaki işlem kayıtları | Aynı sürüm, alan adı, ortam ve girdi özetleri eşleşir. 16 madde ve 32 alt kontrol izlenebilir. Satış akışı bazında aynı referans alıcıda bir kez görülür. |
| `release_after` | Denetim bittikten sonra dışarıdan yeniden okunan build kimliği | Başlangıç ve bitiş aynı sürümdür. Denetim boyunca girdi dosyaları da değişmemiştir. |

**Tek dosyayla çalışan ajan için kabul kaydı.** Her maddeye şu iki alt sonucu bağla. Sonuç başına gerçek şablon/dil kapsamını, bekleneni, gözleneni, çalıştırılan testi, çıkış kodunu, sürümü ve özel kanıt dosyasını belirt.

| Madde | İki alt sonuç | Madde | İki alt sonuç |
|---|---|---|---|
| K01 | URL envanteri mutabakatı · hariç URL sınıfları | K09 | Sitemap kapsamı · uygulanabilir değişiklik bildirimi |
| K02 | Şablon üretimi · yayın olayı sonrası güncelleme | K10 | Arama botlarına erişim · etkili Google Search AI mülk tercihi |
| K03 | HTTP/kanonik hedef · URL yaşam döngüsü | K11 | Mobil müşteri yolu · saha/laboratuvar performansı |
| K04 | İç bağlantı hedefleri · yetim sayfalar | K12 | İşletme kimliği · işe uygun dış kanal |
| K05 | Dil politikası · varsa karşılıklı dil eşleri | K13 | Doğru alıcıya geçiş · alıcıda tek kayıt |
| K06 | Her sayfanın head alanları · paylaşım/arama önizlemesi | K14 | Gerçek başlangıç ölçümü · izleme ve raporun ilk çalışması |
| K07 | Şema ve görünür içeriğin eşliği · desteklenen arama özelliği | K15 | Dışarıdan sürüm okuması · geri alma provası |
| K08 | Satın alma sorusu/URL eşlemesi · birinci el kanıt | K16 | Adreslenebilir talep ve kapasite · ek net katkı |

**Teslim önceliği.** Bir anda tüm düzeltmeler yayımlanamıyorsa taramayı, indekslenebilirliği veya satışı engelleyen arızaları önce çöz. Sonra talep ve katkı potansiyeli yüksek alt sayfaları iyileştir. Sonraki sürüme kalan işleri ve etkilenen URL sayılarını göster. Başarılı bir pilotun puanını bütün siteye aktarma.

**Yayında kim neyi doğrular?** Antigravity kodu, envanteri ve testleri üretir. İşletme satış hedefi, fiyat ve yetkili iletişim kanalının kaynağını sağlar. Bağımsız CI veya işletme sorumlusu kontrol dosyalarını inceleyip kendi güvenilen sistemiyle imzalar. İmza dosya bütünlüğünü ve imzalayanı doğrular. Bir kaynağın gerçek işletme verisi olduğunu anlamak için bağımsız sorumlu asıl panel, dağıtım kaydı veya CRM çıktısıyla karşılaştırır. İmza anahtarını Antigravity’nin değiştirebildiği projeye koyma. Kendi oluşturduğu anahtarla kendini onaylayan ajan, bağımsız kabul üretmiş sayılmaz.

**İki komutla kontrol.** İlk komut paketin örnek senaryolarını çalıştırır. İkinci komut projeyi denetler. Gerçek tarayıcı için projenin mevcut Python 3.10+ ortamında Playwright (`route_web_socket` destekli) ve ona uyumlu Chromium, bağımsız imza için OpenSSL gerekir. Mevcut onaylı tarayıcı kullanılıyorsa `--chromium` ile yolunu ver. Yalnız HTTP testi Python standart kütüphanesiyle çalışır.

```bash
python3 -m unittest discover -s seo-uygulama -p 'test_*.py' -v
python3 seo-uygulama/site_kabul.py --project .seo-rapor/proje.json --expected .seo-rapor/beklenen-kanonik.csv --report .seo-rapor/kabul.json --evidence .seo-rapor/kanit/kanit.json --trusted-key "$SEO_CI_PUBLIC_KEY"
```

Bağımsız kanıt henüz oluşmadıysa `--evidence` ve `--trusted-key` olmadan ilk teşhisi çalıştır. `--trace-dir .seo-rapor/kanit/izler` gerçek tarayıcı izlerini üretir. `KANIT_BICIMI.md` CI girdi/çıktı örneklerini, koşullu maddeleri ve imza adımlarını verir.

| Makine sonucu | Anlamı |
|---|---|
| `LIVE_VERIFIED` · çıkış 0 | Belirtilen canlı origin, aynı sürüm ve kapsam için yedi aşama geçti. `verified_score=100`. |
| `TEST_VERIFIED` · çıkış 0 | Aynı koşullar izole/test veya önizleme ortamında geçti. Canlı puanı boştur. |
| `FAIL` · çıkış 1 | Çalışan kontrol sapma buldu. Kanıt ve URL raporda yer alır. |
| `INCOMPLETE` · çıkış 2 | Kapsam, izin, imza, tarayıcı veya işletim verisi eksiktir. Çalışabilen denetimler raporda korunur. |

**Kapsam sınırı.** Bir çalıştırma tek origin’i kapsar. Çok dilli ayrı alan adları, mağaza ve pazarlama sitesi gibi yapılarda her origin için gerçek girişlerden ayrı çalıştır. Tüm origin’ler ve aralarındaki hreflang, yönlendirme ve satış geçişleri ayrıca doğrulanmadan tek alan adının puanını gruba aktarma. Başka hostta barındırılan sitemap, kimlik gerektiren özel platform veya yalnız HTTP Link ile HTML canonical sunan mimaride proje adaptörü ve aynı kapsama sahip yeniden üretilebilir test gerekir. Desteklenmeyen bir davranış için varsayımla yeşil sonuç üretme. Tüm iç linklerin hedef sağlamlığı, CDN gerçek bot gözlemi, schema ile görünür veri eşliği, erişilebilirlik, saha performansı ve indeks durumu kendi K maddelerinin kanıtlarına dayanır. Ham HTTP gözlemi tek başına bunları ölçmez.

**Eksik bilgileri tek istekte topla.** Gerekiyorsa gerçek yayın hostunu ve yayın yolunu, doğrulanmış iletişimi, hedef pazarı ve birincil satış eylemini iste. Gereken GSC/Bing/analitik/CRM yetkilerini, özel yayın/eğitim tercihlerini ve gerçekleşmiş dönüşüm oranlarını aynı listede belirt. Bu bilgileri koddan ve izinli var olan kaynaklardan çıkarabiliyorsan kullanıcıya yeniden sorma. Eksik bilgiler yalnız ilgili işi bekletir.

**Eski AEO-SEO-GEO.zip kurulu olan projeler.** Eski paketi kaynak olarak kullanıyorsan aşağıdaki farkları mevcut sürümle karşılaştır. Bu paketteki adı geçen satır numaraları yüklenen eski kopyaya aittir.

| Eski kopyada görülen davranış | Yeni kabul ölçütü |
|---|---|
| `seo_enforcer.py` 244–251 yalnız diskteki HTML’leri topluyor. | CMS/router’dan çözülen dinamik URL ve tüm diller müşteri istek yolu üzerinden sayılır. |
| `seo_enforcer.py` 1315–1321 tarayıcıyı atlayabiliyor. 1338–1371 puanı ihlal listelerinden üretiyor. | Yürütülmeyen her zorunlu kontrol açık kalır. Tarayıcı, saha ölçümü ve canlı HTTP ayrı delil ister. |
| Eski AGENTS.md `llms.txt`, sabit cevap uzunluğu, her şablona mikro araç ve spekülatif yükleme şartı koyuyor. | Bunlar ancak belgelenmiş kullanım veya ölçülmüş kullanıcı ihtiyacı olduğunda uygulanır. |
| Eski kurulum 837–947 yerel varsayımlar içeriyor ve var olan Git pre-commit dosyasına yazabiliyor. | Kaynak marka/ülke gerçek kayıttan gelir. Yeni denetim mevcut proje kancalarıyla ve özel ayarlarla uyumlu bağlanır. |

**Güncelleme kuralı.** Sağlayıcının güncel özelliğini, kapsamını, yürürlük tarihini ve erişilebilirliğini her uygulamanın başlangıcında ilgili resmî sayfadan yeniden doğrula. Değişen bir maddeyi eski sürüm, yeni kural, tarih ve uygulanan fark ile kaydet. Antigravity oturumunda dosyayı açıkça seçmek yeterlidir. Kalıcı çalışma alanı kurallarını kullanacaksan projenin mevcut düzeni ve Antigravity’nin güncel belgeleriyle uyumlu, kısa bir referans ekle. [Google değişiklikler](https://developers.google.com/search/updates) · [Antigravity çalışma alanı kuralları](https://antigravity.google/docs/rules/)
