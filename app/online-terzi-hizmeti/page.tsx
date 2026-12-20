import type { Metadata } from 'next';
import { BING_PLACES_URL, YANDEX_MAPS_URL, INSTAGRAM_URL } from '@/lib/business';
import { lastMod } from '@/lib/lastmod';
import ReviewsBlock from '@/components/ReviewsBlock';
import KargoSection from '@/components/terzi/KargoSection';
import OnlineContactStrip from '@/components/terzi/OnlineContactStrip';
import { reviewSchema } from '@/lib/reviews';
import SpeakableSchema from '@/components/SpeakableSchema';
import QuickActionBanner from '@/components/QuickActionBanner';
import OnlineTerziClient from './OnlineTerziClient';
import { jsonLdString, faqPageSchema } from '@/lib/json-ld';
import { FAQS } from './faq-data';
import { onlineLanguages } from '@/lib/intl-online';

import { resimFiyat } from '@/lib/meta-fit';
const SITE_URL = 'https://swaphubs.com/online-terzi-hizmeti';

// ─── METADATA ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL('https://swaphubs.com'),
  title: { absolute: "Online Terzi Hizmeti | Ölçüye Özel Dikim & Kargo | Terzi Can" },
  description:
    resimFiyat("Otele ve eve gelen, yurt dışına kargolu online terzi: abiye ve gelinlik tadilatı, özel dikim. Ölçünüzü WhatsApp'tan verin, kıyafetiniz adresinize gelsin."),
  keywords: [
    'online terzi', 'online terzi hizmeti', 'e-terzi', 'dijital terzi',
    'online özel dikim', 'kapıya gelen terzi', 'online abiye dikimi',
    'online gelinlik tadilatı', 'online takım elbise dikimi',
    'online üniforma üretimi', 'müslin kıyafet dikimi', 'keten elbise dikimi',
    'özel tasarım kıyafet', 'ölçüye göre kıyafet', 'online terzi Antalya',
    'online terzi Antalya', 'online terzi İstanbul', 'WhatsApp terzi hizmeti',
    'online fason dikim', 'Terzi Can terzi',
  ],
  alternates: {
    canonical: SITE_URL,
    // NOT (2026-09-26): Bu sayfa /terzi'den içerik olarak farklı (online/kargo odaklı), ve /terzi zaten /online-tailor-service, /de/online-schneider-
    // service-antalya, /ru/atelie-antalya üçlüsünün 'tr' çapası olarak ayarlı.
    // Bu sayfayı da aynı yabancı sayfalara bağlamak çift/çelişkili 'tr' referansı
    // yaratır (Search Console'da "hreflang karşılıklı değil" hatası). Bu sayfanın
    // kendine özgü bir İngilizce/Almanca/Rusça çevirisi yazılana kadar dürüstçe
    // yalnızca Türkçe olarak işaretli kalıyor.
    languages: onlineLanguages('https://swaphubs.com'),
  },
  openGraph: {
    title: "Terzi Can Online Terzi | Ölçüye Özel Dikim, Yurt Dışına Gönderim",
    description:
      "WhatsApp üzerinden ölçü alımı, abiye ve gelinlik tadilatı, takım elbise dikimi. Antalya'da teslim, yurt dışına kargo; oturmayan kıyafette değişim veya düzeltme.",
    url: SITE_URL,
    siteName: 'Terzi Can Antalya',
    locale: 'tr_TR',
    alternateLocale: ['en_US', 'de_DE', 'ar_SA'],
    type: 'website',
    images: [
      {
        url: '/og/antalya-terzi-can-dikim-tamir-tadilat.jpg',
        width: 1200,
        height: 630,
        alt: "Terzi Can Online Terzi Hizmeti — Ölçüye Özel Dikim",
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@swaphubs',
    title: "Terzi Can Online Terzi | Antalya'da Teslim, Yurt Dışına Kargo",
    description: "WhatsApp üzerinden ölçü alımı, özel dikim, kapıya teslimat.",
    images: ['/og/antalya-terzi-can-dikim-tamir-tadilat.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: {
    'geo.region': 'TR-07',
    'geo.placename': 'Antalya',
    'geo.position': '36.8572868;30.5970193',
    'ICBM': '36.8572868, 30.5970193',
  },
};

// ─── JSON-LD ──────────────────────────────────────────────────────────────────
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // 1. WebSite
    {
      '@type': 'WebSite',
      '@id': 'https://swaphubs.com#website',
      name: 'Terzi Can',
      url: 'https://swaphubs.com',
      publisher: {
        '@type': 'Organization',
        '@id': 'https://swaphubs.com#organization',
        name: 'Terzi Can',
        url: 'https://swaphubs.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://swaphubs.com/terzi-can-antalya-terzi-logo.png',
          width: 512,
          height: 512,
        },
      },
    },

    // 2. LocalBusiness
    {
      '@type': 'LocalBusiness',
      ...reviewSchema(),
      '@id': `${SITE_URL}#business`,
      name: 'TERZİ Can - Antalya Tailoring Service',
      alternateName: ['Terzi Can E-Terzi', 'Online Terzi Antalya', 'Terzi Can Tailor'],
      description:
        "Antalya'da teslim eden, yurt dışına kargoyla gönderen online özel terzi hizmeti. Abiye ve gelinlik tadilatı, takım elbise, üniforma dikimi.",
      url: SITE_URL,
      telephone: '+905318986418',
      email: 'tekstil@swaphubs.com',
      priceRange: '₺₺',
      image: ['https://swaphubs.com/og/antalya-terzi-can-dikim-tamir-tadilat.jpg'],
      logo: 'https://swaphubs.com/terzi-can-antalya-terzi-logo.png',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Hurma Mahallesi 37. Cadde No 88',
        addressLocality: 'Konyaaltı',
        addressRegion: 'Antalya',
        postalCode: '07130',
        addressCountry: 'TR',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 36.8572868, longitude: 30.5970193 },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday', 'Sunday'],
          opens: '08:00',
          closes: '23:00',
        },
      ],
      areaServed: { '@type': 'City', name: 'Antalya' },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+905318986418',
          contactType: 'customer service',
          areaServed: 'TR',
          availableLanguage: ['Turkish','English','German','Russian','Arabic','Spanish','French','Polish','Ukrainian','Dutch'],
        },
      ],

      // DÜZELTİLDİ: Nested itemOffered kaldırıldı, additionalType ve price eklendi
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Terzi Can Online Terzi Hizmetleri 2025–2026',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Özel Tasarım Abiye & Gece Elbisesi Dikimi',
            description: 'Ölçüye özel abiye ve gece elbisesi dikimi. Oturmazsa değişim veya düzeltme.',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'TRY',
            url: SITE_URL,
            seller: { '@type': 'Organization', name: 'TERZİ Can - Antalya Tailoring Service' },
            additionalType: 'https://schema.org/Service',
          },
          {
            '@type': 'Offer',
            name: 'Gelinlik ve Abiye Tadilatı',
            description: 'Gelinlik ve abiye tadilatı; fiyat fotoğrafa veya işin detayına göre belirlenir.',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'TRY',
            url: SITE_URL,
            seller: { '@type': 'Organization', name: 'TERZİ Can - Antalya Tailoring Service' },
            additionalType: 'https://schema.org/Service',
          },
          {
            '@type': 'Offer',
            name: 'Özel Takım Elbise ve Smokin Dikimi',
            description: 'Ölçüye özel takım elbise ve smokin dikimi.',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'TRY',
            url: SITE_URL,
            seller: { '@type': 'Organization', name: 'TERZİ Can - Antalya Tailoring Service' },
            additionalType: 'https://schema.org/Service',
          },
          {
            '@type': 'Offer',
            name: 'Kurumsal Üniforma Üretimi',
            description: 'Otel, restoran, sağlık ve diğer sektörler için logo nakışlı üniforma. Minimum sipariş adedi yok.',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'TRY',
            url: SITE_URL,
            seller: { '@type': 'Organization', name: 'TERZİ Can - Antalya Tailoring Service' },
            additionalType: 'https://schema.org/Service',
          },
        ],
      },

      sameAs: [BING_PLACES_URL, YANDEX_MAPS_URL, INSTAGRAM_URL, 
        'https://wa.me/905318986418',
        'https://swaphubs.com',
        'https://swaphubs.com/terzi',
      ],
    },

    // 3. WebPage
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}#webpage`,
      name: "Online Terzi Hizmeti | Ölçüye Özel Dikim | Terzi Can",
      url: SITE_URL,
      isPartOf: { '@id': 'https://swaphubs.com#website' },
      about: { '@id': `${SITE_URL}#business` },
      description:
        "Antalya'da teslim eden, yurt dışına kargoyla gönderen online özel terzi. WhatsApp üzerinden ölçü al, kıyafet adresine gelsin.",
      inLanguage: 'tr',
      datePublished: '2024-01-01',
      dateModified: lastMod('/online-terzi-hizmeti', '2026-10-29'),
      breadcrumb: { '@id': `${SITE_URL}#breadcrumb` },
    },

    // 4. BreadcrumbList
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: 'https://swaphubs.com' },
        { '@type': 'ListItem', position: 2, name: 'Terzi', item: 'https://swaphubs.com/terzi' },
        { '@type': 'ListItem', position: 3, name: 'Online Terzi Hizmeti', item: SITE_URL },
      ],
    },

    // 5. FAQPage — görünür SSS ile aynı dizi
    { ...faqPageSchema(FAQS.map((f) => [f.q, f.a] as const)), '@id': `${SITE_URL}#faq` },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <SpeakableSchema path="/online-terzi-hizmeti" />
      <QuickActionBanner lang="tr" />
      <OnlineContactStrip lang="tr" />
      <OnlineTerziClient />
      <KargoSection lang="tr" />
      <ReviewsBlock lang="tr" />
    </>
  );
}
