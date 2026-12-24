import type { SeoPageRecord } from './registry.types';
import rawCoffeeProducts from '../data/coffee-products.json';

export const DOMAIN = 'yesilaymutfak.com';
export const SITE_URL = 'https://yesilaymutfak.com';

const PUBLISHED_AT = '2024-01-15T09:00:00+03:00';
const MODIFIED_AT = '2026-11-26T12:00:00+03:00';
const UPDATED_AT = '2026-12-01T14:00:00+03:00';
const DEC6_AT = '2026-12-06T19:34:00+03:00';

export const SEO_REGISTRY: Record<string, SeoPageRecord> = {
  '/': {
    route: '/',
    role: 'home',
    title: 'İzmir Mutfak Dolabı, Genel Tadilat & Dekorasyon | Yeşilay Mutfak',
    metaDescription: 'İzmir Buca atölyemizden özel ölçü mutfak dolabı, genel tadilat, iç dekorasyon, banyo ve anahtar teslim daire/villa yenileme. Ücretsiz 3D keşif alın.',
    image: '/media/hero/hero-slide-1.webp',
    imageWidth: 1920,
    imageHeight: 977,
    publishedAt: PUBLISHED_AT,
    modifiedAt: '2026-12-24T20:10:00+03:00',
    alternates: [
      { hreflang: 'tr', href: '/' },
      { hreflang: 'en', href: '/en/' },
      { hreflang: 'x-default', href: '/' }
    ],
    breadcrumbs: []
  },
  '/hakkimizda/': {
    route: '/hakkimizda/',
    role: 'article',
    title: 'Hakkımızda – 28 Yıllık Buca Atölye Mirası | Yeşilay Mutfak',
    metaDescription: '1998 yılından bu yana İzmir Buca Adatepe atölyemizde aracı komisyonu olmadan özel ölçü mutfak dolabı ve mimari mobilya üretiyoruz. Atölyemizi tanıyın.',
    image: '/media/real/yesilay-buca-showroom-dis-bina.webp',
    imageWidth: 1280,
    imageHeight: 720,
    publishedAt: PUBLISHED_AT,
    modifiedAt: DEC6_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Hakkımızda', item: '/hakkimizda/' }
    ]
  },
  '/iletisim/': {
    route: '/iletisim/',
    role: 'contact',
    title: 'İletişim & Buca Showroom Yol Tarifi | Yeşilay Mutfak',
    metaDescription: 'İzmir Buca Gaziler showroomumuza ve Adatepe imalat atölyemize yol tarifi alın. Tek hat ve WhatsApp keşif için 0532 426 17 88 üzerinden bize ulaşın.',
    image: '/media/real/yesilay-showroom-gece-cephe.webp',
    imageWidth: 1672,
    imageHeight: 941,
    publishedAt: PUBLISHED_AT,
    modifiedAt: DEC6_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'İletişim', item: '/iletisim/' }
    ]
  },
  '/izmir-mutfak-dolabi-imalati/': {
    route: '/izmir-mutfak-dolabi-imalati/',
    role: 'collection',
    title: 'İzmir Özel Ölçü Mutfak Dolabı Modelleri | Yeşilay Mutfak',
    metaDescription: 'Buca Adatepe atölyemizde üretilen ipek mat lake, çizilmez akrilik ve masif meşe özel ölçü mutfak dolabı modelleri. Ücretsiz 3D mimari çizim teklifi alın.',
    image: '/images/models/mutfak/mutfak-sakura.webp',
    imageWidth: 1000,
    imageHeight: 560,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    alternates: [
      { hreflang: 'tr', href: '/izmir-mutfak-dolabi-imalati/' },
      { hreflang: 'en', href: '/en/izmir-kitchen-renovation/' },
      { hreflang: 'x-default', href: '/izmir-mutfak-dolabi-imalati/' }
    ],
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Mutfak Dolabı Modelleri', item: '/izmir-mutfak-dolabi-imalati/' }
    ],
    catalogItems: [
      { name: 'Lumina İpek Mat Lake Ada Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-sakura.webp' },
      { name: 'Statuario Porselen Tezgahlı Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-iconica.webp' },
      { name: 'Solyma Akrilik ve Doğal Ahşap Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-convivio.webp' },
      { name: 'Linea Minimalist Mutfak Koleksiyonu', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/start-time.webp' },
      { name: 'Portofino Poliüretan Mat Lake Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-milano.webp' },
      { name: 'Belvedere Açık Plan Ada Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-lounge.webp' },
      { name: 'Serena Neo-Klasik Çıtalı Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-armonia.webp' },
      { name: 'Vetro Reflekte Cam Vitrinli Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/ri-flex.webp' },
      { name: 'Plana Entegre J-Kulp Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-tablet.webp' },
      { name: 'Natura Masif Meşe ve Akrilik Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-like.webp' },
      { name: 'Nostalgia Country Çerçeveli Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-memory.webp' },
      { name: 'Onyx Antrasit İpek Mat Ada Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-oyster.webp' },
      { name: 'Toscana İtalyan Çıtalı Lake Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-pavese.webp' },
      { name: 'Spazio Tavan Boyu Kilerli Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-ethica.webp' },
      { name: 'Canaletto Yivli Fluted Ahşap Mutfak', url: '/izmir-mutfak-dolabi-imalati/#bilgi-al', image: '/images/models/mutfak/mutfak-extra.webp' }
    ]
  },
  '/tasarimlar/': {
    route: '/tasarimlar/',
    role: 'collection',
    title: 'Mutfak, Banyo ve Dolap Modelleri Kataloğu | Yeşilay Mutfak',
    metaDescription: 'Özel ölçü üretilen 137+ modern, ada ve country mutfak dolabı, banyo mobilyası, lake iç kapı ve gömme dolap modelini inceleyin. 3D keşif talebi oluşturun.',
    image: '/media/tasarimlar/model-1-3.webp',
    imageWidth: 1000,
    imageHeight: 750,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Tasarımlar Kataloğu', item: '/tasarimlar/' }
    ],
    catalogItems: [
      { name: 'Özel Ölçü Mutfak Dolabı Modelleri', url: '/izmir-mutfak-dolabi-imalati/', image: '/media/tasarimlar/model-1-3.webp' },
      { name: 'Modern Kulpsuz Mutfak Modelleri', url: '/modern-mutfak-modelleri/', image: '/media/cinematic/modern-mutfak.webp' },
      { name: 'Klasik ve Country Lake Mutfak Modelleri', url: '/klasik-country-mutfak-modelleri/', image: '/media/cinematic/klasik-mutfak.webp' },
      { name: 'Lüks Banyo Dolabı ve Yenileme', url: '/izmir-banyo-yenileme-seramik/', image: '/media/real/yesilay-hilton-banyo-dolabi-luxury.webp' },
      { name: 'Yatak Odası ve Gardırop Modelleri', url: '/yatak-odasi-modelleri/', image: '/images/models/koleksiyonlar/yatak-golf.webp' },
      { name: 'Kahve Köşesi ve Barista Üniteleri', url: '/kahve-kosesi-modelleri/', image: '/media/real/yesilay-aluminyum-fluted-cam-kapak.webp' }
    ]
  },
  '/modern-mutfak-modelleri/': {
    route: '/modern-mutfak-modelleri/',
    role: 'collection',
    title: 'İzmir Modern & Kulpsuz Mutfak Modelleri | Yeşilay Mutfak',
    metaDescription: 'Kulpsuz Gola profil, parmak izi bırakmayan ipek mat lake ve UV akrilik modern mutfak dolabı imalatı. İzmir geneli ücretsiz lazer ölçü ve 3D çizim alın.',
    image: '/media/cinematic/modern-mutfak.webp',
    imageWidth: 960,
    imageHeight: 960,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Mutfak Modelleri', item: '/izmir-mutfak-dolabi-imalati/' },
      { name: 'Modern Mutfak Modelleri', item: '/modern-mutfak-modelleri/' }
    ],
    catalogItems: [
      { name: 'Kulpsuz Gola Profil İpek Mat Lake Mutfak', url: '/modern-mutfak-modelleri/', image: '/media/cinematic/modern-mutfak.webp' },
      { name: 'Alüminyum Fluted Cam Vitrinli Modern Mutfak', url: '/modern-mutfak-modelleri/', image: '/media/real/yesilay-aluminyum-fluted-cam-kapak.webp' },
      { name: 'Porselen Ada Tezgahlı Antrasit Mutfak', url: '/izmir-mutfak-dolabi-imalati/', image: '/images/models/mutfak/mutfak-oyster.webp' }
    ]
  },
  '/klasik-country-mutfak-modelleri/': {
    route: '/klasik-country-mutfak-modelleri/',
    role: 'collection',
    title: 'İzmir Klasik & Country Mutfak Modelleri | Yeşilay Mutfak',
    metaDescription: 'CNC çıtalı kapaklar, sararmayan poliüretan fırın lake ve masif ahşap detaylarla klasik country mutfak imalatı. Buca atölyemizden ücretsiz 3D keşif alın.',
    image: '/media/cinematic/klasik-mutfak.webp',
    imageWidth: 960,
    imageHeight: 960,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Mutfak Modelleri', item: '/izmir-mutfak-dolabi-imalati/' },
      { name: 'Klasik & Country Mutfak Modelleri', item: '/klasik-country-mutfak-modelleri/' }
    ],
    catalogItems: [
      { name: 'Çıtalı İpek Mat Fırın Lake Country Mutfak', url: '/klasik-country-mutfak-modelleri/', image: '/media/cinematic/klasik-mutfak.webp' },
      { name: 'Serena Neo-Klasik Çerçeveli Mutfak', url: '/izmir-mutfak-dolabi-imalati/', image: '/images/models/mutfak/mutfak-armonia.webp' },
      { name: 'Toscana İtalyan Çıtalı Lake Mutfak', url: '/izmir-mutfak-dolabi-imalati/', image: '/images/models/mutfak/mutfak-pavese.webp' }
    ]
  },
  '/yasam-alanlari-mutfak-modelleri/': {
    route: '/yasam-alanlari-mutfak-modelleri/',
    role: 'collection',
    title: 'Açık Mutfak & Ada Bar Yaşam Modelleri | Yeşilay Mutfak',
    metaDescription: 'Salonla bütünleşik açık plan ada mutfaklar, kahvaltı barları ve entegre mermer TV üniteleri. Mekanınıza özel 3D mimari rölöve ve imalat teklifi alın.',
    image: '/media/real/yesilay-tv-unitesi-somine-luxury-wide.webp',
    imageWidth: 1200,
    imageHeight: 675,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Mutfak Modelleri', item: '/izmir-mutfak-dolabi-imalati/' },
      { name: 'Açık Mutfak & Yaşam Alanları', item: '/yasam-alanlari-mutfak-modelleri/' }
    ],
    catalogItems: [
      { name: 'Salonla Bütünleşik Ada Bar Mutfak Tasarımı', url: '/yasam-alanlari-mutfak-modelleri/', image: '/media/cinematic/life-alanlar.webp' },
      { name: 'Şömineli Mermer TV Ünitesi ve Açık Mutfak', url: '/yasam-alanlari-mutfak-modelleri/', image: '/media/real/yesilay-tv-unitesi-somine-luxury-wide.webp' },
      { name: 'Moderna Salon ve Yaşam Alanı Koleksiyonu', url: '/salon-modelleri/', image: '/images/models/koleksiyonlar/salon-golf.webp' }
    ]
  },
  '/hazir-mutfak-modelleri-izmir/': {
    route: '/hazir-mutfak-modelleri-izmir/',
    role: 'collection',
    title: 'Hazır & Modüler Mutfak Modelleri İzmir | Yeşilay Mutfak',
    metaDescription: '18 mm E1 MDF gövdeli, Blum frenli menteşeli hazır ve modüler mutfak dolabı modelleri. Buca atölyemizden hızlı teslimat ve doğrudan üretici teklifi alın.',
    image: '/media/tasarimlar/model-5.webp',
    imageWidth: 720,
    imageHeight: 960,
    publishedAt: PUBLISHED_AT,
    modifiedAt: MODIFIED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Mutfak Modelleri', item: '/izmir-mutfak-dolabi-imalati/' },
      { name: 'Hazır & Modüler Mutfak Modelleri', item: '/hazir-mutfak-modelleri-izmir/' }
    ],
    catalogItems: [
      { name: '180–240 cm Düz Cephe Modüler Mutfak Sistemi', url: '/hazir-mutfak-modelleri-izmir/', image: '/media/tasarimlar/model-5.webp' },
      { name: 'L Tipi Köşe Modüler Mutfak Paketi', url: '/hazir-mutfak-modelleri-izmir/', image: '/media/tasarimlar/model-8.webp' },
      { name: 'Ada Eklentili Modüler Akrilik Mutfak', url: '/hazir-mutfak-modelleri-izmir/', image: '/media/tasarimlar/model-12.webp' }
    ]
  },
  '/kahve-kosesi-modelleri/': {
    route: '/kahve-kosesi-modelleri/',
    role: 'collection',
    title: 'İzmir Özel Ölçü Kahve Köşesi Modelleri | Yeşilay Mutfak',
    metaDescription: 'Buca atölyemizde niş ölçünüze özel üretilen LED aydınlatmalı, gizli prizli ve Blum çekmeceli kahve köşesi dolapları. Ücretsiz 3D tasarım teklifi alın.',
    image: '/media/real/yesilay-showroom-ic-mekan.webp',
    imageWidth: 1920,
    imageHeight: 1080,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Tasarımlar', item: '/tasarimlar/' },
      { name: 'Kahve Köşesi Modelleri', item: '/kahve-kosesi-modelleri/' }
    ],
    catalogItems: rawCoffeeProducts.map((item) => ({
      name: `${item.id} – ${item.title}`,
      url: `/kahve-kosesi-modelleri/#${item.anchor}`,
      image: item.main_image
    }))
  },
  '/salon-modelleri/': {
    route: '/salon-modelleri/',
    role: 'collection',
    title: 'Özel Ölçü Salon & TV Ünitesi Modelleri | Yeşilay Mutfak',
    metaDescription: 'Moderna, Aura ve Elegance serisi özel ölçü TV üniteleri, duvar kütüphaneleri ve asma konsollar. İzmir Buca atölyemizden ücretsiz 3D keşif randevusu alın.',
    image: '/images/models/koleksiyonlar/salon-golf.webp',
    imageWidth: 1361,
    imageHeight: 935,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Tasarımlar', item: '/tasarimlar/' },
      { name: 'Salon & TV Ünitesi Modelleri', item: '/salon-modelleri/' }
    ],
    catalogItems: [
      { name: 'Moderna Modüler Salon ve TV Ünitesi Koleksiyonu', url: '/salon-modelleri/#bilgi-al', image: '/images/models/salon/golf/golf-01.webp' },
      { name: 'Aura Asma Konsol ve Duvar Sistemi Koleksiyonu', url: '/salon-modelleri/#bilgi-al', image: '/images/models/salon/volo/volo-01.webp' },
      { name: 'Elegance Kütüphaneli Yaşam Ünitesi Koleksiyonu', url: '/salon-modelleri/#bilgi-al', image: '/images/models/salon/arcadia/arcadia-01.webp' }
    ]
  },
  '/yatak-odasi-modelleri/': {
    route: '/yatak-odasi-modelleri/',
    role: 'collection',
    title: 'Yatak Odası, Gardırop & Giyinme Odası | Yeşilay Mutfak',
    metaDescription: 'Tavan boyu sürgülü ve menteşeli lake gardıroplar, LED aydınlatmalı giyinme odaları ve ada şifonyerler. İzmir içi ücretsiz rölöve ve 3D proje teklifi alın.',
    image: '/images/models/koleksiyonlar/yatak-golf.webp',
    imageWidth: 1440,
    imageHeight: 903,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Tasarımlar', item: '/tasarimlar/' },
      { name: 'Yatak Odası & Gardırop Modelleri', item: '/yatak-odasi-modelleri/' }
    ],
    catalogItems: [
      { name: 'Zenith Özel Ölçü Gardırop ve Yatak Odası Serisi', url: '/yatak-odasi-modelleri/#bilgi-al', image: '/images/models/yatak-odasi/golf/golf-01.webp' },
      { name: 'Sera Giyinme Odası ve Raylı Dolap Serisi', url: '/yatak-odasi-modelleri/#bilgi-al', image: '/images/models/yatak-odasi/volo/volo-01.webp' },
      { name: 'Palazzo Klasik ve Lake Gardırop Serisi', url: '/yatak-odasi-modelleri/#bilgi-al', image: '/images/models/yatak-odasi/arcadia/arcadia-01.webp' }
    ]
  },
  '/genc-odasi-modelleri/': {
    route: '/genc-odasi-modelleri/',
    role: 'collection',
    title: 'Ergonomik Genç Odası & Dolap Modelleri | Yeşilay Mutfak',
    metaDescription: 'Çalışma masası, kitaplık ve geniş depolama dolaplarıyla özel ölçü genç odası tasarımları. E1 sertifikalı sağlıklı MDF gövde ile ücretsiz 3D keşif alın.',
    image: '/images/models/koleksiyonlar/genc-golf.webp',
    imageWidth: 1356,
    imageHeight: 935,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Tasarımlar', item: '/tasarimlar/' },
      { name: 'Genç Odası Modelleri', item: '/genc-odasi-modelleri/' }
    ],
    catalogItems: [
      { name: 'Dinamik Ergonomik Çalışma Üniteli Genç Odası', url: '/genc-odasi-modelleri/#bilgi-al', image: '/images/models/genc-odasi/golf/golf-01.webp' },
      { name: 'Nova Modüler Kitaplıklı Genç Odası', url: '/genc-odasi-modelleri/#bilgi-al', image: '/images/models/genc-odasi/volo/volo-01.webp' },
      { name: 'Klasik Zamansız Lake Genç Odası Serisi', url: '/genc-odasi-modelleri/#bilgi-al', image: '/images/models/genc-odasi/arcadia/arcadia-01.webp' }
    ]
  },
  '/cocuk-odasi-modelleri/': {
    route: '/cocuk-odasi-modelleri/',
    role: 'collection',
    title: 'Montessori & Lake Çocuk Odası Modelleri | Yeşilay Mutfak',
    metaDescription: 'EN 71-3 su bazlı anti-alerjik lake boyalı, yuvarlatılmış güvenli köşeli ve Montessori uyumlu özel ölçü çocuk odası mobilyaları. Ücretsiz 3D keşif alın.',
    image: '/images/models/koleksiyonlar/cocuk-golf.webp',
    imageWidth: 1440,
    imageHeight: 852,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Tasarımlar', item: '/tasarimlar/' },
      { name: 'Çocuk Odası Modelleri', item: '/cocuk-odasi-modelleri/' }
    ],
    catalogItems: [
      { name: 'Neşe Montessori Uyumlu Çocuk Odası Koleksiyonu', url: '/cocuk-odasi-modelleri/#bilgi-al', image: '/images/models/cocuk-odasi/golf/golf-01.webp' },
      { name: 'Masal Anti-Alerjik Su Bazlı Lake Çocuk Odası', url: '/cocuk-odasi-modelleri/#bilgi-al', image: '/images/models/cocuk-odasi/volo/volo-01.webp' }
    ]
  },
  '/camasir-odasi-modelleri/': {
    route: '/camasir-odasi-modelleri/',
    role: 'collection',
    title: 'Çamaşır Odası & Kiler Dolabı Modelleri | Yeşilay Mutfak',
    metaDescription: 'Çamaşır ve kurutma makinesi kule kabinleri, gizli kirli sepeti ve neme dayanıklı boy kiler dolapları. İzmir geneli ücretsiz ölçü ve imalat teklifi alın.',
    image: '/images/models/koleksiyonlar/camasir-ana.webp',
    imageWidth: 1559,
    imageHeight: 935,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Tasarımlar', item: '/tasarimlar/' },
      { name: 'Çamaşır Odası & Kiler Modelleri', item: '/camasir-odasi-modelleri/' }
    ],
    catalogItems: [
      { name: 'Pratik Çamaşır ve Kurutma Makinesi Kule Dolap Sistemi', url: '/camasir-odasi-modelleri/#bilgi-al', image: '/images/models/camasir/ana/ana-01.webp' },
      { name: 'Gizli Deterjanlıklı ve Ütü Masalı Yardımcı Alan Dolabı', url: '/camasir-odasi-modelleri/#bilgi-al', image: '/images/models/camasir/ana/ana-02.webp' }
    ]
  },
  '/yapilan-isler/': {
    route: '/yapilan-isler/',
    role: 'collection',
    title: 'İzmir Tamamlanan Mutfak & Tadilat İşleri | Yeşilay Mutfak',
    metaDescription: '1998 yılından bugüne İzmir, Çeşme ve Urla genelinde teslim ettiğimiz 72+ gerçek mutfak, banyo ve villa tadilatı referans projesini fotoğraflarıyla inceleyin.',
    image: '/media/projeler/proje-01.webp',
    imageWidth: 1200,
    imageHeight: 676,
    publishedAt: PUBLISHED_AT,
    modifiedAt: MODIFIED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Yapılan İşler & Referanslar', item: '/yapilan-isler/' }
    ],
    catalogItems: [
      { name: 'Karşıyaka Mavişehir Porselen Ada Mutfak Dönüşümü', url: '/yapilan-isler/', image: '/media/projeler/proje-01.webp' },
      { name: 'Çeşme Alaçatı Taş Villa Komple Mutfak ve Banyo Uygulaması', url: '/yapilan-isler/', image: '/media/projeler/proje-02.webp' },
      { name: 'Urla Kekliktepe Doğal Meşe ve İpek Mat Lake Mutfak', url: '/yapilan-isler/', image: '/media/projeler/proje-03.webp' },
      { name: 'Buca Şirinyer Komple 3+1 Daire ve Mutfak Tadilatı', url: '/yapilan-isler/', image: '/media/projeler/proje-04.webp' }
    ]
  },
  '/izmir-komple-mutfak-tadilati/': {
    route: '/izmir-komple-mutfak-tadilati/',
    role: 'service',
    serviceType: 'Anahtar Teslim Komple Mutfak Tadilatı ve Dolap İmalatı',
    title: 'İzmir Komple Mutfak Tadilatı & Yenileme | Yeşilay Mutfak',
    metaDescription: 'Kırım, sıhhi ve elektrik tesisatı, porselen tezgah, seramik ve özel ölçü dolap montajıyla anahtar teslim mutfak tadilatı. Sözleşmeli keşif teklifi alın.',
    image: '/media/real/yesilay-showroom-ic-mekan.webp',
    imageWidth: 1920,
    imageHeight: 1080,
    publishedAt: PUBLISHED_AT,
    modifiedAt: MODIFIED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Komple Mutfak Tadilatı', item: '/izmir-komple-mutfak-tadilati/' }
    ]
  },
  '/izmir-banyo-yenileme-seramik/': {
    route: '/izmir-banyo-yenileme-seramik/',
    role: 'service',
    serviceType: 'Su Yalıtımlı Banyo Tadilatı, Seramik ve Banyo Dolabı İmalatı',
    title: 'İzmir Banyo Tadilatı & Seramik Yenileme | Yeşilay Mutfak',
    metaDescription: 'Çift kat elastik su yalıtımı, 60x120 rektifiyeli porselen seramik, gömme rezervuar ve marin banyo dolabı imalatı. İzmir içi ücretsiz keşif randevusu alın.',
    image: '/media/real/yesilay-hilton-banyo-dolabi-luxury.webp',
    imageWidth: 1920,
    imageHeight: 1080,
    publishedAt: PUBLISHED_AT,
    modifiedAt: MODIFIED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Banyo Tadilatı & Seramik', item: '/izmir-banyo-yenileme-seramik/' }
    ]
  },
  '/izmir-komple-daire-tadilati/': {
    route: '/izmir-komple-daire-tadilati/',
    role: 'service',
    serviceType: 'Anahtar Teslim Komple Daire ve Ev Tadilatı',
    title: 'İzmir Komple Daire & Ev Tadilatı Hizmeti | Yeşilay Mutfak',
    metaDescription: 'Elektrik-su tesisatı, şap, parke, alçı-boya, lake iç kapı, mutfak ve banyo dahil sözleşmeli komple daire tadilatı. Mimarımızdan ücretsiz 3D keşif alın.',
    image: '/media/real/yesilay-mimari-danismanlik-toplanti-wide.webp',
    imageWidth: 1200,
    imageHeight: 675,
    publishedAt: PUBLISHED_AT,
    modifiedAt: MODIFIED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Komple Daire Tadilatı', item: '/izmir-komple-daire-tadilati/' }
    ]
  },
  '/izmir-anahtar-teslim-tadilat/': {
    route: '/izmir-anahtar-teslim-tadilat/',
    role: 'service',
    serviceType: 'Sözleşmeli Anahtar Teslim Villa ve Konut Tadilatı',
    title: 'Anahtar Teslim Tadilat İzmir – Sözleşmeli | Yeşilay Mutfak',
    metaDescription: 'İzmir, Çeşme ve Urla genelinde sabit bütçe ve gecikme tazminatı garantili anahtar teslim daire ve villa tadilatı. Ücretsiz mimari rölöve randevusu alın.',
    image: '/media/real/yesilay-tv-unitesi-somine-luxury-wide.webp',
    imageWidth: 1200,
    imageHeight: 675,
    publishedAt: PUBLISHED_AT,
    modifiedAt: MODIFIED_AT,
    alternates: [
      { hreflang: 'tr', href: '/izmir-anahtar-teslim-tadilat/' },
      { hreflang: 'en', href: '/en/cesme-urla-villa-renovation/' },
      { hreflang: 'x-default', href: '/izmir-anahtar-teslim-tadilat/' }
    ],
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Anahtar Teslim Tadilat', item: '/izmir-anahtar-teslim-tadilat/' }
    ]
  },
  '/izmir-cam-balkon-sistemleri/': {
    route: '/izmir-cam-balkon-sistemleri/',
    role: 'service',
    serviceType: 'Isıcamlı Katlanır, Sürme ve Giyotin Cam Balkon İmalatı',
    title: 'İzmir Isıcamlı & Katlanır Cam Balkon | Yeşilay Mutfak',
    metaDescription: 'Şişecam Konfor ısıcamlı katlanır, eşiksiz sürme ve motorlu giyotin cam balkon sistemleri. Buca atölye güvencesiyle ücretsiz lazer ölçü randevusu alın.',
    image: '/media/cam-balkon/izmir-cambalkon.webp',
    imageWidth: 600,
    imageHeight: 450,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Cam Balkon Sistemleri', item: '/izmir-cam-balkon-sistemleri/' }
    ]
  },
  '/projelendirme/': {
    route: '/projelendirme/',
    role: 'service',
    serviceType: 'Ticari Mekân Mimari Projelendirme ve Anahtar Teslim Fit-Out',
    title: 'İzmir Ticari Mekân Projelendirme Fit-Out | Yeşilay Mutfak',
    metaDescription: 'Ofis, klinik, mağaza ve kafe-restoranlar için 3D mimari tasarım, özel ahşap imalat ve anahtar teslim fit-out taahhüt. Kurumsal keşif görüşmesi talep edin.',
    image: '/images/projelendirme/hero/hero-01.webp',
    imageWidth: 1920,
    imageHeight: 1280,
    publishedAt: PUBLISHED_AT,
    modifiedAt: DEC6_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Ticari Mekân Projelendirme', item: '/projelendirme/' }
    ]
  },
  '/2026-mutfak-dolabi-fiyatlari/': {
    route: '/2026-mutfak-dolabi-fiyatlari/',
    role: 'article',
    title: '2026 İzmir Mutfak Dolabı Fiyatları Rehberi | Yeşilay Mutfak',
    metaDescription: '2026 İzmir mutfak dolabı metretül hesaplama cetveli; akrilik, ipek mat lake ve porselen tezgah karşılaştırması. Atölyeden şeffaf keşif ve 3D teklif alın.',
    image: '/media/real/yesilay-mimari-danismanlik-toplanti-wide.webp',
    imageWidth: 1200,
    imageHeight: 675,
    publishedAt: PUBLISHED_AT,
    modifiedAt: DEC6_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: '2026 Mutfak Dolabı Fiyatları Rehberi', item: '/2026-mutfak-dolabi-fiyatlari/' }
    ]
  },
  '/buca-mutfak-banyo-mobilya-servisi/': {
    route: '/buca-mutfak-banyo-mobilya-servisi/',
    role: 'service',
    serviceType: 'Randevulu Mutfak, Banyo ve Mobilya Tamir & Montaj Servisi',
    areaServed: 'İzmir',
    title: 'Mutfak, Banyo & Mobilya Servisi | Yeşilay Mutfak',
    metaDescription: 'Bölgenizde randevulu mutfak dolabı tamiri, çekmece ray değişimi, kapak yenileme ve showroom montajı. Tek hat 0532 426 17 88 üzerinden fotoğraf atın.',
    image: '/media/real/yesilay-showroom-ic-mekan.webp',
    imageWidth: 1920,
    imageHeight: 1080,
    publishedAt: DEC6_AT,
    modifiedAt: DEC6_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Tamir & Montaj Servisi', item: '/buca-mutfak-banyo-mobilya-servisi/' }
    ]
  },
  '/hizmet-bolgeleri/buca/': {
    route: '/hizmet-bolgeleri/buca/',
    role: 'service',
    serviceType: 'Buca Özel Ölçü Mutfak Dolabı İmalatı ve Komple Tadilat',
    areaServed: 'Buca, İzmir',
    title: 'Buca Mutfak Tadilatı & Dolap İmalatı | Yeşilay Mutfak',
    metaDescription: 'Buca Adatepe imalat atölyemizden Şirinyer, Buca Koop ve tüm mahallelere aracısız fabrika fiyatıyla özel ölçü mutfak dolabı ve tadilat. Ücretsiz keşif alın.',
    image: '/media/real/yesilay-showroom-gece-cephe.webp',
    imageWidth: 1672,
    imageHeight: 941,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Buca Mutfak Tadilatı', item: '/hizmet-bolgeleri/buca/' }
    ]
  },
  '/hizmet-bolgeleri/karsiyaka/': {
    route: '/hizmet-bolgeleri/karsiyaka/',
    role: 'service',
    serviceType: 'Karşıyaka ve Bostanlı Özel Ölçü Mutfak Dolabı ve Tadilat',
    areaServed: 'Karşıyaka, İzmir',
    title: 'Karşıyaka & Bostanlı Mutfak Tadilatı | Yeşilay Mutfak',
    metaDescription: 'Karşıyaka, Bostanlı ve Mavişehir dairelerine deniz nemine dayanıklı 18 mm MDF gövde, Blum donanım ve ada mutfak çözümleri. Ücretsiz 3D rölöve randevusu alın.',
    image: '/media/projeler/proje-01.webp',
    imageWidth: 1200,
    imageHeight: 676,
    publishedAt: UPDATED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Karşıyaka Mutfak Tadilatı', item: '/hizmet-bolgeleri/karsiyaka/' }
    ]
  },
  '/hizmet-bolgeleri/bornova/': {
    route: '/hizmet-bolgeleri/bornova/',
    role: 'service',
    serviceType: 'Bornova ve Özkanlar Özel Ölçü Mutfak Dolabı ve Daire Tadilatı',
    areaServed: 'Bornova, İzmir',
    title: 'Bornova & Özkanlar Mutfak Tadilatı | Yeşilay Mutfak',
    metaDescription: 'Bornova, Özkanlar, Evka ve Küçükpark konutlarına lake, akrilik mutfak dolabı ve anahtar teslim tadilat. Buca atölyesinden ücretsiz keşif randevusu alın.',
    image: '/media/projeler/proje-03.webp',
    imageWidth: 1200,
    imageHeight: 675,
    publishedAt: UPDATED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Bornova Mutfak Tadilatı', item: '/hizmet-bolgeleri/bornova/' }
    ]
  },
  '/hizmet-bolgeleri/konak/': {
    route: '/hizmet-bolgeleri/konak/',
    role: 'service',
    serviceType: 'Konak ve Göztepe Tarihi & Modern Daire Mutfak Tadilatı',
    areaServed: 'Konak, İzmir',
    title: 'Konak & Göztepe Mutfak Tadilatı | Yeşilay Mutfak',
    metaDescription: 'Konak, Göztepe, Alsancak ve Güzelyalı dairelerinin yüksek tavan ve farklı duvar ölçülerine özel 3D mimari mutfak dolabı ve komple tadilat keşfi alın.',
    image: '/media/projeler/proje-04.webp',
    imageWidth: 882,
    imageHeight: 750,
    publishedAt: UPDATED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Konak Mutfak Tadilatı', item: '/hizmet-bolgeleri/konak/' }
    ]
  },
  '/hizmet-bolgeleri/cesme/': {
    route: '/hizmet-bolgeleri/cesme/',
    role: 'service',
    serviceType: 'Çeşme ve Alaçatı Villa Mutfak İmalatı ve Yazlık Tadilatı',
    areaServed: 'Çeşme, İzmir',
    title: 'Çeşme & Alaçatı Villa Mutfak Tadilatı | Yeşilay Mutfak',
    metaDescription: 'Çeşme ve Alaçatı taş villalarına özel neme dayanıklı marin MDF mutfak dolabı, porselen tezgah ve yaz yasağı öncesi teslim garantili tadilat keşfi alın.',
    image: '/media/hero/hero-slide-2.webp',
    imageWidth: 1920,
    imageHeight: 977,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Çeşme & Alaçatı Mutfak Tadilatı', item: '/hizmet-bolgeleri/cesme/' }
    ]
  },
  '/hizmet-bolgeleri/guzelbahce/': {
    route: '/hizmet-bolgeleri/guzelbahce/',
    role: 'service',
    serviceType: 'Güzelbahçe ve Yelki Villa Ada Mutfak ve Komple Tadilat',
    areaServed: 'Güzelbahçe, İzmir',
    title: 'Güzelbahçe & Yelki Villa Mutfak Tadilatı | Yeşilay Mutfak',
    metaDescription: 'Güzelbahçe, Yelki ve Kahramandere müstakil villalarına özel geniş ada mutfak, porselen tezgah ve anahtar teslim tadilat. Ücretsiz 3D keşif randevusu alın.',
    image: '/media/hero/hero-slide-3.webp',
    imageWidth: 1920,
    imageHeight: 977,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Güzelbahçe Villa Mutfak Tadilatı', item: '/hizmet-bolgeleri/guzelbahce/' }
    ]
  },
  '/hizmet-bolgeleri/narlidere/': {
    route: '/hizmet-bolgeleri/narlidere/',
    role: 'service',
    serviceType: 'Narlıdere ve Sahilevleri Lüks Mutfak Dolabı ve Renovasyon',
    areaServed: 'Narlıdere, İzmir',
    title: 'Narlıdere & Sahilevleri Mutfak Tadilatı | Yeşilay Mutfak',
    metaDescription: 'Narlıdere ve Sahilevleri rezidans ile yalı dairelerine özel ipek mat fırın lake ada mutfak, Blum mekanizma ve sessiz şantiye yönetimli tadilat keşfi alın.',
    image: '/media/hero/hero-slide-4.webp',
    imageWidth: 1024,
    imageHeight: 642,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Narlıdere Mutfak Tadilatı', item: '/hizmet-bolgeleri/narlidere/' }
    ]
  },
  '/hizmet-bolgeleri/urla/': {
    route: '/hizmet-bolgeleri/urla/',
    role: 'service',
    serviceType: 'Urla ve Kekliktepe Taş Ev Mutfak Dolabı ve Villa Tadilatı',
    areaServed: 'Urla, İzmir',
    title: 'Urla Taş Ev & Villa Mutfak Tadilatı | Yeşilay Mutfak',
    metaDescription: 'Urla, Kekliktepe ve İskele bağ villaları ile taş evlere özel doğal meşe kaplama, country lake mutfak dolabı ve anahtar teslim tadilat için keşif alın.',
    image: '/media/cinematic/klasik-mutfak.webp',
    imageWidth: 960,
    imageHeight: 960,
    publishedAt: PUBLISHED_AT,
    modifiedAt: UPDATED_AT,
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Urla Mutfak Tadilatı', item: '/hizmet-bolgeleri/urla/' }
    ]
  },
  '/rehber/lake-vs-akrilik-mutfak-dolabi/': {
    route: '/rehber/lake-vs-akrilik-mutfak-dolabi/',
    role: 'article',
    title: 'Lake vs Akrilik vs Membran Mutfak Dolabı Rehberi | Yeşilay Mutfak',
    metaDescription: 'Lake, UV akrilik ve membran mutfak dolabı kapaklarının çizilme, nem, sararma ve maliyet karşılaştırması. İzmir atölyesinden teknik seçim rehberi.',
    image: '/media/cinematic/modern-mutfak.webp',
    imageWidth: 960,
    imageHeight: 960,
    publishedAt: '2026-12-10T10:00:00+03:00',
    modifiedAt: '2026-12-10T10:00:00+03:00',
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Lake vs Akrilik Rehberi', item: '/rehber/lake-vs-akrilik-mutfak-dolabi/' }
    ]
  },
  '/rehber/porselen-vs-kuvars-tezgah/': {
    route: '/rehber/porselen-vs-kuvars-tezgah/',
    role: 'article',
    title: 'Porselen vs Kuvars Mutfak Tezgahı Rehberi | Yeşilay Mutfak',
    metaDescription: 'Porselen (Laminam/Neolith) ve kuvars (Çimstone/Belenco) mutfak tezgahlarının ısı, leke, darbe ve maliyet karşılaştırması. Teknik seçim rehberi.',
    image: '/images/models/mutfak/mutfak-iconica.webp',
    imageWidth: 1000,
    imageHeight: 560,
    publishedAt: '2026-12-10T10:00:00+03:00',
    modifiedAt: '2026-12-10T10:00:00+03:00',
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Porselen vs Kuvars Tezgah', item: '/rehber/porselen-vs-kuvars-tezgah/' }
    ]
  },
  '/rehber/mutfak-tadilati-sureci-kontrol-listesi/': {
    route: '/rehber/mutfak-tadilati-sureci-kontrol-listesi/',
    role: 'article',
    title: 'Mutfak Tadilatı Süreci & Şantiye Kontrol Listesi | Yeşilay Mutfak',
    metaDescription: 'Adım adım mutfak tadilatı takvimi: kırım, tesisat, elektrik, şap, lazer rölöve, dolap montajı ve tezgah teslimi kontrol listesi.',
    image: '/media/real/yesilay-showroom-ic-mekan.webp',
    imageWidth: 1280,
    imageHeight: 720,
    publishedAt: '2026-12-10T10:00:00+03:00',
    modifiedAt: '2026-12-10T10:00:00+03:00',
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Mutfak Tadilatı Kontrol Listesi', item: '/rehber/mutfak-tadilati-sureci-kontrol-listesi/' }
    ]
  },
  '/rehber/izmir-banyo-su-yalitimi-rehberi/': {
    route: '/rehber/izmir-banyo-su-yalitimi-rehberi/',
    role: 'article',
    title: 'İzmir Banyo Su Yalıtımı & Marin Dolap Rehberi | Yeşilay Mutfak',
    metaDescription: 'Banyo yenilemede çift kat elastik su yalıtımı, eğim şapı, 60x120 seramik ve suya dayanıklı marin banyo dolabı teknik standartları.',
    image: '/media/real/yesilay-hilton-banyo-dolabi-luxury.webp',
    imageWidth: 1280,
    imageHeight: 720,
    publishedAt: '2026-12-10T10:00:00+03:00',
    modifiedAt: '2026-12-10T10:00:00+03:00',
    breadcrumbs: [
      { name: 'Ana Sayfa', item: '/' },
      { name: 'Banyo Su Yalıtımı Rehberi', item: '/rehber/izmir-banyo-su-yalitimi-rehberi/' }
    ]
  },
  '/en/': {
    route: '/en/',
    role: 'home',
    lang: 'en',
    title: 'Bespoke Kitchens & Villa Renovation İzmir | Yeşilay Mutfak',
    metaDescription: 'Direct-from-workshop custom kitchen cabinets, luxury bathroom vanities, and turnkey villa renovation in İzmir, Çeşme, and Urla since 1998. Book a 3D survey.',
    image: '/media/hero/hero-slide-1.webp',
    imageWidth: 1920,
    imageHeight: 977,
    publishedAt: '2026-12-10T10:00:00+03:00',
    modifiedAt: '2026-12-10T10:00:00+03:00',
    alternates: [
      { hreflang: 'tr', href: '/' },
      { hreflang: 'en', href: '/en/' },
      { hreflang: 'x-default', href: '/' }
    ],
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'English', item: '/en/' }
    ]
  },
  '/en/izmir-kitchen-renovation/': {
    route: '/en/izmir-kitchen-renovation/',
    role: 'service',
    lang: 'en',
    serviceType: 'Custom Kitchen Renovation and Architectural Cabinetry in İzmir',
    title: 'Custom Kitchen Renovation & Cabinets İzmir | Yeşilay Mutfak',
    metaDescription: 'Bespoke lacquer, UV acrylic, and solid oak kitchen cabinets manufactured in İzmir. 3D laser survey, Blum hardware, and porcelain countertops.',
    image: '/images/models/mutfak/mutfak-sakura.webp',
    imageWidth: 1000,
    imageHeight: 560,
    publishedAt: '2026-12-10T10:00:00+03:00',
    modifiedAt: '2026-12-10T10:00:00+03:00',
    alternates: [
      { hreflang: 'tr', href: '/izmir-mutfak-dolabi-imalati/' },
      { hreflang: 'en', href: '/en/izmir-kitchen-renovation/' },
      { hreflang: 'x-default', href: '/izmir-mutfak-dolabi-imalati/' }
    ],
    breadcrumbs: [
      { name: 'English', item: '/en/' },
      { name: 'İzmir Kitchen Renovation', item: '/en/izmir-kitchen-renovation/' }
    ]
  },
  '/en/cesme-urla-villa-renovation/': {
    route: '/en/cesme-urla-villa-renovation/',
    role: 'service',
    lang: 'en',
    serviceType: 'Turnkey Villa Renovation in Çeşme, Alaçatı and Urla',
    title: 'Çeşme & Urla Turnkey Villa Renovation | Yeşilay Mutfak',
    metaDescription: 'Full villa remodeling, stone-house kitchens, and waterproofed bathrooms in Çeşme, Alaçatı, Urla, and Güzelbahçe. Fixed-price contract & 10-year warranty.',
    image: '/media/real/yesilay-showroom-ic-mekan.webp',
    imageWidth: 1280,
    imageHeight: 720,
    publishedAt: '2026-12-10T10:00:00+03:00',
    modifiedAt: '2026-12-10T10:00:00+03:00',
    alternates: [
      { hreflang: 'tr', href: '/izmir-anahtar-teslim-tadilat/' },
      { hreflang: 'en', href: '/en/cesme-urla-villa-renovation/' },
      { hreflang: 'x-default', href: '/izmir-anahtar-teslim-tadilat/' }
    ],
    breadcrumbs: [
      { name: 'English', item: '/en/' },
      { name: 'Çeşme & Urla Villa Renovation', item: '/en/cesme-urla-villa-renovation/' }
    ]
  }
};
