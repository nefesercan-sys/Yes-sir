import type { Metadata, Viewport } from 'next';
import { BING_PLACES_URL, YANDEX_MAPS_URL, INSTAGRAM_URL } from '@/lib/business';
import { lastMod } from '@/lib/lastmod';
import SpeakableSchema from '@/components/SpeakableSchema';
import TerziClient from './TerziClient';
import OtelTuristOne from '@/components/OtelTuristOne';
import QuickActionBanner from '@/components/QuickActionBanner';
import ReviewsBlock from '@/components/ReviewsBlock';
import { reviewSchema } from '@/lib/reviews';
import { jsonLdString, faqPageSchema } from '@/lib/json-ld';
import { TERZI_FAQ } from './faq-data';

// ── Viewport (zoom engeli kaldırıldı: erişilebilirlik + Lighthouse) ───────────
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

const SITE_URL      = 'https://swaphubs.com/terzi';
const HOME_URL      = 'https://swaphubs.com';
const PHONE         = '+90 531 898 64 18';
const PHONE_E164    = '+905318986418';
const LAST_MODIFIED = lastMod('/terzi', '2026-10-04');

// ── Google Business Profil ────────────────────────────────────────────────────
// Kaynak profil: cid=6436895271281342624 (sahip kararı, 4 Aralık 2026)
const GBP_SHORT = 'https://www.google.com/maps?cid=6436895271281342624';
const GBP_CID   = '6436895271281342624';
const GBP_MAPS  = `https://www.google.com/maps?cid=${GBP_CID}`;
const GBP_NAME  = 'TERZİ Can - Antalya Tailoring Service';
const GBP_ADDR  = 'Hurma Mahallesi, 07130 Konyaaltı / Antalya';

// Harita Google profiline (cid) bağlı.
const MAP_EMBED_URL =
  `https://www.google.com/maps?cid=${GBP_CID}&z=17&output=embed`;

const GBP_1 = {
  cid:    GBP_CID,
  short:  GBP_SHORT,
  share:  GBP_SHORT,
  maps:   GBP_MAPS,
  embed:  MAP_EMBED_URL,
  review: 'https://g.page/r/CaC4HSUlclRZEAE/review',
  name:   GBP_NAME,
  addr:   GBP_ADDR,
};

const PAGE_TITLE = "Terzi Antalya · Bay Bayan Elbise Dikimi, Tamiri, Tadilatı";
const PAGE_DESC  =
  "Bay bayan tamir, tadilat, fermuar değişimi ve dikim: paça 200 TL'den, fermuar 300 TL'den (KDV dahil). Fotoğrafı WhatsApp'tan gönderin. Her gün 08:00–23:00.";

const OG_IMAGE = `${HOME_URL}/og/antalya-terzi-can-dikim-tamir-tadilat.jpg`;

const ANTALYA_ILCELER = [
  'Konyaaltı','Muratpaşa','Kepez','Lara','Kundu','Belek','Kemer','Antalya',
].map(name => ({ '@type': 'City', name }));

const offer = (name: string, price: string) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name, areaServed: ANTALYA_ILCELER },
  price,
  priceCurrency: 'TRY',
  availability: 'https://schema.org/InStock',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // ── ANA VARLIK: Terzi Can ──
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}#business`,
      ...reviewSchema(),
      name: 'TERZİ Can - Antalya Tailoring Service',
      alternateName: [
        GBP_NAME,
        'Tailor Can Antalya',
        'Портной Кан Анталья',
        'Schneider Can Antalya',
        'Konyaaltı Terzi Can',
        'Bay Terzi Antalya',
        'Bayan Terzi Antalya',
        'Dikiş Atölyesi Antalya',
      ],
      description:
        "Antalya Konyaaltı'nda profesyonel bay ve bayan terzisi. Paça kısaltma, fermuar değişimi, bel daraltma, elbise dikimi, özel dikim, tişört-sweatshirt-pantolon imalatı, üniforma üretimi. Eve ve otele terzi servisi.",
      url: SITE_URL,
      mainEntityOfPage: { '@id': `${SITE_URL}#webpage` },
      telephone: PHONE_E164,
      priceRange: '$$',
      currenciesAccepted: 'TRY, EUR, USD, RUB',
      paymentAccepted: 'Cash, Credit Card, Bank Transfer',
      knowsLanguage: ['tr', 'en', 'ru', 'de', 'pl', 'uk', 'nl', 'fr', 'es', 'ar'],
      image: [OG_IMAGE],
      logo: `${HOME_URL}/terzi-can-antalya-terzi-logo.png`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Hurma Mahallesi 37. Cadde No 88',
        addressLocality: 'Konyaaltı',
        addressRegion: 'Antalya',
        postalCode: '07130',
        addressCountry: 'TR',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 36.8572868, longitude: 30.5970193 },
      hasMap: GBP_MAPS,
      sameAs: [BING_PLACES_URL, YANDEX_MAPS_URL, INSTAGRAM_URL, 
        GBP_MAPS,
        `https://wa.me/${PHONE_E164.replace('+', '')}`,
        'https://terzihizmeti.com.tr',
      ],
      openingHoursSpecification: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
        opens: '08:00', closes: '23:00',
      }],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Terzi Can — Tüm Terzilik ve Tekstil Hizmetleri 2026',
        itemListElement: [
          offer('Paça Kısaltma', '200'),
          offer('Fermuar Değişimi', '300'),
          offer('Bel Daraltma', '200'),
        ],
      },
      potentialAction: [
        {
          '@type': 'CommunicateAction',
          name: "WhatsApp'tan fotoğraf at, fiyat al",
          target: { '@type': 'EntryPoint', urlTemplate: `https://wa.me/${PHONE_E164.replace('+', '')}?text=${encodeURIComponent("Merhaba, kıyafetimin fotoğrafını gönderiyorum. Fiyat alabilir miyim?")}` },
        },
        {
          '@type': 'CommunicateAction',
          name: 'Otele terzi çağır',
          target: { '@type': 'EntryPoint', urlTemplate: `https://wa.me/${PHONE_E164.replace('+', '')}?text=${encodeURIComponent("Merhaba, kaldığım otele terzi çağırmak istiyorum.")}` },
        },
      ],
      areaServed: ANTALYA_ILCELER,
      contactPoint: [{
        '@type': 'ContactPoint',
        telephone: PHONE_E164,
        contactType: 'customer service',
        areaServed: 'TR',
        availableLanguage: ['Turkish','English','Russian','German','Polish','Ukrainian','Dutch','French','Spanish','Arabic'],
      }],
    },

    // ── WebSite ──
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      name: 'Terzi Can Antalya',
      alternateName: 'Terzi Can',
      url: SITE_URL,
      inLanguage: 'tr',
      publisher: { '@id': `${SITE_URL}#business` },
    },

    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}#webpage`,
      name: PAGE_TITLE,
      url: SITE_URL,
      isPartOf: { '@id': `${SITE_URL}#website` },
      about: { '@id': `${SITE_URL}#business` },
      primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
      description: PAGE_DESC,
      inLanguage: 'tr',
      datePublished: '2024-01-01',
      dateModified: LAST_MODIFIED,
      breadcrumb: { '@id': `${SITE_URL}#breadcrumb` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.hero-slogan', '#quick-actions', '#hizmet-fiyatlari', '#sik-sorulan-sorular', '#terzi-can-ozet'],
      },
      mainEntity: { '@id': `${SITE_URL}#business` },
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Terzi Can Antalya', item: SITE_URL },
      ],
    },

    {
      '@type': 'HowTo',
      '@id': `${SITE_URL}#howto-olcu`,
      name: 'Terzi Can ile Adrese Gelen Terzi Servisi Nasıl Çalışır?',
      description: 'Eve ve otele terzi servisiyle adresinizde ölçü alma ve teslimat süreci.',
      step: [
        { '@type': 'HowToStep', name: 'WhatsApp ile iletişim', text: `WhatsApp ${PHONE} üzerinden adresinizi ve hizmet talebinizi bildirin.` },
        { '@type': 'HowToStep', name: 'Terzi adresinize gelir', text: 'Anlaşılan saatte terzimiz adresinize gelir, yerinde ölçü alır.' },
        { '@type': 'HowToStep', name: 'Atölyede tamamlanır', text: 'Ölçülere göre kıyafetiniz atölyemizde özenle dikilir veya tadilatı yapılır.' },
        { '@type': 'HowToStep', name: 'Adresinize teslim', text: 'Tamamlanan kıyafet anlaşılan vakitte adresinize teslim edilir.' },
      ],
    },

    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}#hizmet-listesi`,
      name: 'Terzi Can Hizmetleri — Antalya Terzi 2026',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Bay Terzi — Erkek Kıyafet Dikimi',       item: { '@id': `${HOME_URL}/terzi/bay-terzi-antalya` } },
        { '@type': 'ListItem', position: 2, name: 'Bayan Terzi — Kadın Elbise Dikimi',      item: { '@id': `${HOME_URL}/terzi/bayan-terzi-antalya` } },
        { '@type': 'ListItem', position: 3, name: 'Paça Kısaltma',                          item: { '@id': `${HOME_URL}/terzi/paca-kisaltma-antalya` } },
        { '@type': 'ListItem', position: 4, name: 'Dikiş Atölyesi — Fason ve Seri Üretim', item: { '@id': `${HOME_URL}/terzi/dikis-atolyesi-antalya` } },
        { '@type': 'ListItem', position: 5, name: 'Üniforma Üretimi',                       item: { '@id': `${HOME_URL}/terzi/uniforma-uretimi-antalya` } },
        { '@type': 'ListItem', position: 6, name: 'Eve / Otele Gelen Terzi',                item: { '@id': `${HOME_URL}/terzi/eve-gelen-terzi-antalya` } },
      ],
    },

    { ...faqPageSchema(TERZI_FAQ.tr), '@id': `${SITE_URL}#faq` },
  ],
};

// ── Metadata ──────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(HOME_URL),
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESC,
  applicationName: 'Terzi Can',
  keywords: [
    'tamir tadilat Antalya','bay bayan tamir tadilat','söküğü dikme Antalya','yırtık tamiri Antalya','elbise tamiri ve tadilatı Antalya','etek kısaltma Antalya','Antalya terzi','Konyaaltı terzi','terzi Antalya 2026','bay terzi Antalya','bayan terzi Antalya',
    'paça kısaltma Antalya','fermuar değişimi Antalya','bel daraltma Antalya',
    'özel dikim Antalya','eve gelen terzi Antalya','otele gelen terzi Antalya',
    'dikiş atölyesi Antalya','üniforma üretimi Antalya',
    'tailor Antalya','English speaking tailor Antalya','портной Анталья','Schneider Antalya',
    'yakınımda terzi','en yakın terzi','Terzi Can',
  ],
  authors: [{ name: 'Terzi Can', url: SITE_URL }],
  creator: 'Terzi Can',
  publisher: 'Terzi Can',
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      'tr': `${HOME_URL}/terzi`,
      // en/de çevrimiçi hizmet sayfaları bu sayfayı karşılık göstermiyor (kendi kümeleri var): tek yönlü hreflang verilmez
      'ru': `${HOME_URL}/ru/atelie-antalya`,
      'x-default': `${HOME_URL}/terzi`,
    },
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: SITE_URL,
    siteName: 'Terzi Can Antalya',
    locale: 'tr_TR',
    type: 'website',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Terzi Can Antalya', type: 'image/jpeg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: [OG_IMAGE],
  },
  other: {
    'geo.region': 'TR-07',
    'geo.placename': 'Konyaaltı, Antalya',
    'geo.position': '36.8572868;30.5970193',
    ICBM: '36.8572868, 30.5970193',
    'content-language': 'tr',
  },
  verification: {
    yandex: ['4c73ee1911a4b197', 'c81788c5ebe2163f', '8e4cc899c1db4298'],
    other: { 'msvalidate.01': 'EE22134B7D1B55A44BA700154371D5C3' },
  },
};

export default function TerziPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <SpeakableSchema path="/terzi" />
      {/* Sabit üst menü (TerziClient .tnav) bandın üstüne binmesin */}
      <div style={{ paddingTop: 76 }}>
        <QuickActionBanner lang="tr" />
      </div>
      <TerziClient gbp1={GBP_1} />
      <div style={{ maxWidth: 1000, margin: '32px auto', padding: '0 16px' }}><OtelTuristOne /></div>
      <ReviewsBlock lang="tr" />
      <p style={{ maxWidth: 1000, margin: '0 auto 32px', padding: '0 16px', fontSize: 14, textAlign: 'center' }}>
        Terzi Can resmi sitesi: <a href="https://terzihizmeti.com.tr">terzihizmeti.com.tr</a>
      </p>
    </>
  );
}
