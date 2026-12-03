import type { Metadata } from 'next';
import { OG_IMAGES } from '@/lib/business';
import TouristHome, { HOME_PATH, homeMeta } from '@/components/terzi/TouristHome';

const BASE = 'https://swaphubs.com';
const L = 'de' as const;
const m = homeMeta(L);
// Ana sayfa 4 dilde: tr (/), en, ru, de. x-default = İngilizce (uluslararası turist varsayılanı)
const languages = {
  tr: BASE, en: `${BASE}${HOME_PATH.en}`, ru: `${BASE}${HOME_PATH.ru}`, de: `${BASE}${HOME_PATH.de}`,
  'x-default': `${BASE}${HOME_PATH.en}`,
};

export const metadata: Metadata = {
  title: { absolute: m.title },
  description: m.desc,
  alternates: { canonical: `${BASE}${HOME_PATH[L]}`, languages },
  openGraph: { images: OG_IMAGES, title: m.title, description: m.desc, url: `${BASE}${HOME_PATH[L]}`, type: 'website', siteName: 'Terzi Can' },
  robots: { index: true, follow: true },
};

export const revalidate = 3600;

export default function Page() {
  return <TouristHome lang={L} />;
}
