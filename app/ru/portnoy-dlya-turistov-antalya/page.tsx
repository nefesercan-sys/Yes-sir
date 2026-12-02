import type { Metadata } from 'next';
import { OG_IMAGES } from '@/lib/business';
import TouristQA, { TOURIST, TOURIST_PATH } from '@/components/terzi/TouristQA';

const BASE = 'https://swaphubs.com';
const L = 'ru' as const;
const t = TOURIST[L];
const languages = {
  en: `${BASE}${TOURIST_PATH.en}`, ru: `${BASE}${TOURIST_PATH.ru}`, de: `${BASE}${TOURIST_PATH.de}`,
  'x-default': `${BASE}${TOURIST_PATH.en}`,
};

export const metadata: Metadata = {
  title: t.title,
  description: t.desc,
  alternates: { canonical: `${BASE}${TOURIST_PATH[L]}`, languages },
  openGraph: { images: OG_IMAGES, title: t.title, description: t.desc, url: `${BASE}${TOURIST_PATH[L]}`, type: 'website', siteName: 'Terzi Can' },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <TouristQA lang={L} />;
}
