import type { Metadata } from 'next';
import { OG_IMAGES, OG_IMAGE_URL } from '@/lib/business';
import FaqHub, { FAQ_HUB, FAQ_HUB_PATH } from '@/components/terzi/FaqHub';

import { photoPrice } from '@/lib/meta-fit';
const BASE = 'https://swaphubs.com';
const L = 'de' as const;
const t = FAQ_HUB[L];
const languages = {
  tr: `${BASE}${FAQ_HUB_PATH.tr}`, en: `${BASE}${FAQ_HUB_PATH.en}`, ru: `${BASE}${FAQ_HUB_PATH.ru}`, de: `${BASE}${FAQ_HUB_PATH.de}`,
  'x-default': `${BASE}${FAQ_HUB_PATH.tr}`,
};

export const metadata: Metadata = {
  title: t.title,
  description: photoPrice(t.desc, 'de'),
  alternates: { canonical: `${BASE}${FAQ_HUB_PATH[L]}`, languages },
  openGraph: { images: OG_IMAGES,  title: t.title, description: t.desc, url: `${BASE}${FAQ_HUB_PATH[L]}`, type: 'website', siteName: 'Terzi Can Antalya' },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <FaqHub lang={L} />;
}
