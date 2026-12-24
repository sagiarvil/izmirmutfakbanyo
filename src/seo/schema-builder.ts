import type { SeoPageRecord, CatalogItemInput, FaqInput } from './registry.types';
import { siteConfig } from '../data/siteConfig';

function ensureAbsoluteHttps(pathOrUrl: string, origin: string): string {
  if (pathOrUrl.startsWith('https://')) return pathOrUrl;
  if (pathOrUrl.startsWith('http://')) return pathOrUrl.replace(/^http:\/\//, 'https://');
  return `${origin}${pathOrUrl.startsWith('/') ? pathOrUrl : '/' + pathOrUrl}`;
}

export interface BuildGraphOptions {
  readonly faqList?: readonly FaqInput[];
  readonly catalogItemsOverride?: readonly CatalogItemInput[];
}

export function buildCompleteJsonLdGraph(
  page: SeoPageRecord,
  domain: string = 'yesilaymutfak.com',
  options: BuildGraphOptions = {}
): string {
  const origin = `https://${domain}`;
  const pageUrl = page.route === '/' ? `${origin}/` : `${origin}${page.route}`;
  const pageImage = ensureAbsoluteHttps(page.image, origin);
  const datePublished = (page.publishedAt || '2024-01-15').slice(0, 10);
  const dateModified = (page.modifiedAt || '2026-12-06').slice(0, 10);
  const cleanPageName = page.title.split('|')[0].trim();

  const areaServedDefault = [
    { '@type': 'City', name: 'İzmir' },
    { '@type': 'Country', name: 'Türkiye' },
    ...siteConfig.districts.map(district => ({
      '@type': 'AdministrativeArea',
      name: district
    }))
  ];

  // 1. Organization + LocalBusiness (HomeAndConstructionBusiness, GeneralContractor & FurnitureStore)
  const organizationNode: Record<string, unknown> = {
    '@type': ['HomeAndConstructionBusiness', 'GeneralContractor', 'FurnitureStore'],
    '@id': `${origin}/#organization`,
    name: siteConfig.name,
    alternateName: ['Yeşilay Mutfak & İç Mekân Tasarımı', 'Yeşilay Mutfak & Mimarlık'],
    legalName: siteConfig.legalName,
    url: `${origin}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${origin}/#logo`,
      url: `${origin}/yesilay-mutfak-logo.png`,
      width: 983,
      height: 341,
      caption: 'Yeşilay Mutfak Logo'
    },
    image: `${origin}/media/real/yesilay-showroom-gece-cephe.webp`,
    telephone: siteConfig.phoneE164,
    email: siteConfig.email,
    priceRange: '₺₺ - ₺₺₺₺',
    currenciesAccepted: 'TRY',
    knowsLanguage: ['tr', 'en'],
    paymentAccepted: 'Nakit, Banka Havalesi, Kredi Kartı',
    foundingDate: '1998',
    description:
      '1998 yılından bu yana İzmir Buca Gaziler mağazası ve Adatepe imalat atölyesiyle genel tadilat, iç mekân dekorasyonu, komple daire ve villa yenileme, banyo tadilatı, ısıcamlı cam balkon, ticari mekân fit-out ve %100 18 mm E1 MDF-Lam gövdeli özel ölçü mutfak dolabı ve mobilya imalatı yapan doğrudan üretici ve anahtar teslim müteahhitlik kuruluşu.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry
    },
    hasMap: siteConfig.googleMapsUrl,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: Number(siteConfig.geo.latitude),
      longitude: Number(siteConfig.geo.longitude)
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:30'
      }
    ],
    knowsAbout: [
      'Genel Tadilat ve İç Mekân Dekorasyonu',
      'Komple Daire ve Ev Tadilatı',
      'Anahtar Teslim Villa ve Taş Ev Renovasyonu',
      'Özel Ölçü Mutfak Dolabı İmalatı',
      'Komple Mutfak Tadilatı ve Yenileme',
      'Banyo Yenileme, Su Yalıtımı ve 60x120 Seramik Uygulama',
      'Ticari Mekân Projelendirme ve Fit-Out',
      'Isıcamlı Katlanır, Sürme ve Giyotin Cam Balkon Sistemleri',
      'Özel Ölçü Gardırop, Giyinme Odası, Salon TV Ünitesi ve Ev Mobilyası',
      '3D Lazer Rölöve ve İç Mimari Projelendirme',
      'Mutfak, Banyo ve Mobilya Tamir ve Montaj Servisi'
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      '@id': `${origin}/#offercatalog`,
      name: 'Yeşilay Mutfak Genel Tadilat, Dekorasyon ve İmalat Hizmetleri',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Genel Tadilat, İç Mekân Dekorasyonu ve Komple Daire Tadilatı',
            url: `${origin}/izmir-komple-daire-tadilati/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sözleşmeli Anahtar Teslim Villa ve Konut Tadilatı',
            url: `${origin}/izmir-anahtar-teslim-tadilat/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Özel Ölçü Mutfak Dolabı İmalatı (Lake, Akrilik, Country, Ada)',
            url: `${origin}/izmir-mutfak-dolabi-imalati/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Komple Mutfak Tadilatı (Kırım, Tesisat, Tezgah, Seramik ve Dolap)',
            url: `${origin}/izmir-komple-mutfak-tadilati/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Banyo Tadilatı, Çift Kat Su Yalıtımı, Seramik ve Marin Banyo Dolabı',
            url: `${origin}/izmir-banyo-yenileme-seramik/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Ticari Mekân Projelendirme, Dekorasyon ve Fit-Out (Ofis, Klinik, Mağaza, Kafe)',
            url: `${origin}/projelendirme/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Isıcamlı Katlanır, Eşiksiz Sürme, Giyotin Cam Balkon ve Kış Bahçesi',
            url: `${origin}/izmir-cam-balkon-sistemleri/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Özel Ölçü Ev Mobilyaları (Gardırop, TV Ünitesi, Yatak, Genç, Çocuk ve Çamaşır Odası)',
            url: `${origin}/tasarimlar/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Özel Ölçü Kahve Köşesi ve Barista İstasyonu İmalatı',
            url: `${origin}/kahve-kosesi-modelleri/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Randevulu Mutfak, Banyo ve Mobilya Tamir, Bakım ve Montaj Servisi',
            url: `${origin}/buca-mutfak-banyo-mobilya-servisi/`
          }
        }
      ]
    },
    areaServed: areaServedDefault,
    sameAs: [siteConfig.socials.instagram, siteConfig.googleMapsUrl]
  };

  // 2. WebSite (with SearchAction for Sitelinks Searchbox)
  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: `${origin}/`,
    name: siteConfig.name,
    description: 'İzmir genel tadilat, iç mekân dekorasyonu, komple daire ve villa renovasyonu, banyo yenileme, cam balkon, ticari fit-out ve özel ölçü mutfak dolabı imalatı.',
    publisher: { '@id': `${origin}/#organization` },
    inLanguage: page.lang === 'en' ? 'en-US' : 'tr-TR',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${origin}/ara/?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };

  // 3. Primary ImageObject (Google Lens & License Metadata)
  const primaryImageNode: Record<string, unknown> = {
    '@type': 'ImageObject',
    '@id': `${pageUrl}#primaryimage`,
    url: pageImage,
    contentUrl: pageImage,
    width: page.imageWidth || 1200,
    height: page.imageHeight || 630,
    creator: { '@id': `${origin}/#organization` },
    creditText: siteConfig.name,
    copyrightNotice: `© 2026 ${siteConfig.legalName}`,
    acquireLicensePage: `${origin}/iletisim/`
  };

  // 4. Author Person (E-E-A-T)
  const authorNode: Record<string, unknown> = {
    '@type': 'Person',
    '@id': `${origin}/#author`,
    name: 'Cem Yeşilay',
    jobTitle: 'Kurucu Ortak & Üretim Direktörü',
    knowsAbout: [
      'Genel Tadilat ve İç Mekân Dekorasyonu',
      'Komple Daire ve Ev Tadilatı',
      'Anahtar Teslim Villa Renovasyonu',
      'Özel Ölçü Mutfak Dolabı İmalatı',
      'Komple Mutfak ve Banyo Tadilatı',
      'Ticari Mekân Projelendirme ve Fit-Out',
      'Cam Balkon ve Kış Bahçesi Sistemleri',
      '3D İç Mimari Projelendirme'
    ],
    url: `${origin}/hakkimizda/`,
    sameAs: [siteConfig.socials.instagram]
  };

  const graph: Record<string, unknown>[] = [
    organizationNode,
    websiteNode,
    primaryImageNode,
    authorNode
  ];

  // 6. BreadcrumbList (Her alt sayfada eksiksiz mutlak HTTPS item ile)
  if (page.route !== '/' && page.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: page.breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: ensureAbsoluteHttps(b.item, origin)
      }))
    });
  }

  const catalogItems = options.catalogItemsOverride?.length
    ? options.catalogItemsOverride
    : page.catalogItems || [];

  const commonWebPageFields = {
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: page.title,
    description: page.metaDescription,
    isPartOf: { '@id': `${origin}/#website` },
    primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
    author: { '@id': `${origin}/#author` },
    about: { '@type': 'Thing', name: page.serviceType || cleanPageName },
    mentions: [
      { '@type': 'Thing', name: 'E1 Sertifikalı Neme Dayanımlı MDF-Lam' },
      { '@type': 'Thing', name: 'Blum Sessiz Frenli Menteşe ve Ray Sistemleri' },
      { '@type': 'Thing', name: '3D Lazer Rölöve ve İç Mimari Projelendirme' }
    ],
    datePublished,
    dateModified,
    inLanguage: page.lang === 'en' ? 'en-US' : 'tr-TR'
  };

  // 7. Sayfa Rolüne Göre Ana Şema
  if (page.role === 'home') {
    graph.push({
      '@type': 'WebPage',
      ...commonWebPageFields
    });
  } else if (page.role === 'contact') {
    graph.push({
      '@type': 'ContactPage',
      ...commonWebPageFields,
      mainEntity: { '@id': `${origin}/#organization` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` }
    });
  } else if (page.role === 'collection') {
    const itemListNode: Record<string, unknown> = {
      '@type': 'ItemList',
      '@id': `${pageUrl}#itemlist`,
      name: page.title,
      numberOfItems: catalogItems.length,
      itemListElement: catalogItems.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: ensureAbsoluteHttps(item.url, origin),
        image: ensureAbsoluteHttps(item.image, origin)
      }))
    };

    graph.push({
      '@type': 'CollectionPage',
      ...commonWebPageFields,
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      mainEntity: { '@id': `${pageUrl}#itemlist` }
    });
    graph.push(itemListNode);
  } else if (page.role === 'service') {
    const resolvedArea =
      typeof page.areaServed === 'string'
        ? { '@type': 'AdministrativeArea', name: page.areaServed }
        : Array.isArray(page.areaServed)
          ? page.areaServed.map(a => ({ '@type': 'AdministrativeArea', name: a }))
          : areaServedDefault;

    const serviceNode: Record<string, unknown> = {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: page.serviceType || cleanPageName,
      serviceType: page.serviceType || cleanPageName,
      description: page.metaDescription,
      provider: { '@id': `${origin}/#organization` },
      areaServed: resolvedArea,
      image: pageImage
    };

    graph.push({
      '@type': ['WebPage', 'ItemPage'],
      ...commonWebPageFields,
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      mainEntity: { '@id': `${pageUrl}#service` }
    });
    graph.push(serviceNode);
  } else if (page.role === 'article') {
    graph.push({
      '@type': 'WebPage',
      ...commonWebPageFields,
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` }
    });

    graph.push({
      '@type': 'Article',
      '@id': `${pageUrl}#article`,
      headline: cleanPageName,
      description: page.metaDescription,
      image: [pageImage],
      datePublished,
      dateModified,
      author: { '@id': `${origin}/#author` },
      publisher: { '@id': `${origin}/#organization` },
      mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      inLanguage: page.lang === 'en' ? 'en-US' : 'tr-TR'
    });
  }

  // 8. Görünür FAQPage
  const faqList = options.faqList || [];
  if (faqList.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqList.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}
