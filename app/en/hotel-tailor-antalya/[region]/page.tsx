import type { Metadata } from 'next';
import { zoneAlt } from '@/lib/intl-zones';
import { crossCanonical } from '@/lib/cross-canonical';
import SpeakableSchema from '@/components/SpeakableSchema';
import QuickActionBanner from '@/components/QuickActionBanner';
import { notFound } from 'next/navigation';
import { OTEL_BOLGELERI, bulOtelBolgesi } from '@/lib/otel-bolgeleri';
import OtelBolgeSayfasi from '@/components/terzi/OtelBolgeSayfasi';
import { jsonLdString } from '@/lib/json-ld';
import ReviewsBlock from '@/components/ReviewsBlock';
import { hotelKwDesc } from '@/lib/kw-desc';

import { photoPrice } from '@/lib/meta-fit';
const HOME_URL = 'https://swaphubs.com';
const PHONE_TEL = '+905318986418';
const MAPS = 'https://www.google.com/maps?cid=6436895271281342624';
const BASE_PATH = '/en/hotel-tailor-antalya';

// Bilinmeyen URL'lerin 404 dönmesi için (Güvenlik ve SEO)
export const dynamicParams = false;

export async function generateStaticParams() {
  return OTEL_BOLGELERI.map((r) => ({ region: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ region: string }> }): Promise<Metadata> {
  const { region } = await params;
  const r = bulOtelBolgesi(region);
  if (!r) return {};

  const url = `${HOME_URL}${BASE_PATH}/${r.slug}`;
  // Dinamik SEO başlığı ve açıklaması
  const title = `Tailor to Your Hotel in ${r.name} · Repairs, Alterations`;
  const desc = `Need urgent clothing alterations during your holiday? Terzi Can provides professional tailoring, hemming, and repair services with hotel pickup and delivery in ${r.name}. Contact us via WhatsApp!`;
  const kwd = hotelKwDesc('en', r.name, 'b', desc); // anahtar kelimeli kalıp (lib/kw-desc.ts)
  const ogImage = `${HOME_URL}/og/antalya-terzi-can-dikim-tamir-tadilat.jpg`;

  return {
    metadataBase: new URL(HOME_URL),
    title: { absolute: title },
    description: photoPrice(kwd, 'en'),
    keywords: [
      `tailor ${r.name}`, 
      `hotel pickup tailor ${r.name}`, 
      `${r.name} clothing alterations`, 
      'mobile tailor Antalya', 
      'English speaking tailor Antalya'
    ],
    // terzihizmeti.com.tr'de birebir aynı bölge sayfası → cross-domain canonical (hreflang kümesi yok)
    alternates: {
      canonical: crossCanonical(`${BASE_PATH}/${r.slug}`) ?? url,
      languages: {
        en: `https://swaphubs.com/en/hotel-tailor-antalya/${r.slug}`,
        ru: `https://swaphubs.com/ru/vyezdnoy-portnoy-antalya/${r.slug}`,
        de: `https://swaphubs.com/de/schneider-service-hotel-antalya/${r.slug}`,
        ...zoneAlt(r.slug),
        'x-default': `https://swaphubs.com/en/hotel-tailor-antalya/${r.slug}`,
      },
    },
    openGraph: { title, description: kwd, url, type: 'website', locale: 'en_US', siteName: 'Terzi Can Antalya', images: [{ url: ogImage, width: 1200, height: 630, alt: `Tailor in ${r.name}` }] },
    twitter: { card: 'summary_large_image', title, description: kwd, images: [ogImage] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  };
}

export default async function BelekLaraGuzelobaSideEnPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = await params;
  const r = bulOtelBolgesi(region);
  if (!r) notFound();

  const url = `${HOME_URL}${BASE_PATH}/${r.slug}`;

  // Yabancı turistler için otel servisi metinleri
  const seoContent = {
    h1: `Premium Tailor Service for Hotel Guests in ${r.name}`,
    h2: `Fast & Professional Alterations Without Leaving Your Resort`,
    body1: `Enjoying your holiday in ${r.name} but need a quick wardrobe fix? Whether you bought a new dress that needs resizing, broke a zipper on your favorite jacket, or need emergency alterations for a special event, Terzi Can is here to help.`,
    body2: `Based in Antalya, we specialize in high-quality garment alterations, repairs, and custom tailoring. We understand that your holiday time is precious. That is why we offer a hotel pickup and delivery tailor service for guests staying in resorts and hotels across ${r.name}.`
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `Hotel Tailor ${r.name} — Pickup & Delivery`,
        serviceType: 'Clothing Alterations & Mobile Tailoring',
        provider: { '@type': 'LocalBusiness', name: 'TERZİ Can - Antalya Tailoring Service', telephone: PHONE_TEL, url: `${HOME_URL}/terzi`, image: `${HOME_URL}/og/antalya-terzi-can-dikim-tamir-tadilat.jpg`, priceRange: '$$' },
        areaServed: { '@type': 'Place', name: `${r.name}, Antalya` },
        description: seoContent.body2,
        url,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: HOME_URL },
          { '@type': 'ListItem', position: 2, name: 'Hotel tailor in Antalya', item: `${HOME_URL}${BASE_PATH}` },
          { '@type': 'ListItem', position: 3, name: r.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <SpeakableSchema path={`${BASE_PATH}/${r.slug}`} />
      <QuickActionBanner lang="en" variant="hotel-service" />
      <OtelBolgeSayfasi 
        lang="en" 
        region={r} 
        allRegions={OTEL_BOLGELERI} 
        basePath={BASE_PATH} 
        maps={MAPS} 
        seoContent={seoContent} 
      />
      <nav aria-label="More pages" style={{ maxWidth: 760, margin: '1.5rem auto', padding: '0 1rem', fontSize: '.92rem', lineHeight: 1.7 }}>
        <strong>More about the hotel service:</strong>{' '}
        <a href="/en/how-hotel-tailor-works-antalya">How the hotel tailor works</a>
        {' · '}<a href="/online-tailor-service">Alterations by post</a>
        {' · '}<a href="/en/tailor-faq-antalya">Frequently asked questions</a>
        {' · '}<a href="/en/contact-tailor-antalya">Contact</a>
      </nav>
      <ReviewsBlock lang="en" schema />
    </>
  );
}
