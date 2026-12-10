import TerziVitrin from "@/components/TerziVitrin";
import { OG_IMAGES, OG_IMAGE_URL, SITE_URL, businessCore } from '@/lib/business';
import type { Metadata } from "next";

import { resimFiyat } from '@/lib/meta-fit';
// SEO standardı: www kaldırıldı, sitemap ve canonical ile %100 uyumlu hale getirildi
const BASE = "https://swaphubs.com";

export const metadata: Metadata = {
  title: "Antalya Terzi Elbise Dikim Tamir Tadilat",
  description: resimFiyat("Konyaaltı Antalya'da Terzi Can: paça ₺200'den, fermuar ₺300'den (KDV dahil), elbise dikimi, tamir ve tadilat. Eve ve otele alım-teslim. Her gün 08–23."),
  keywords: "Antalya terzi, Konyaaltı terzi, terzi tadilat, özel dikim, otele gelen terzi, tekstil, fason üretim",
  openGraph: { images: OG_IMAGES, 
    title: "Antalya Terzi Elbise Dikim Tamir Tadilat",
    description: "Konyaaltı Antalya'da terzi: dikim, tamir ve tadilat. Eve ve otele alım-teslim, her gün 08:00–23:00.",
    url: BASE,
    siteName: "Terzi Can",
    locale: "tr_TR",
    type: "website",
  },
  alternates: {
    canonical: BASE,
  },
};

// ISR Optimizasyonu: Sunucuda bu sayfa 60 saniyede bir önbelleğe (cache) alınır.
// Trafik aniden artsa bile DB çökmez, sayfa statik bir HTML kadar hızlı açılır.
export const revalidate = 60;

export default async function AnaSayfa() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: 'Terzi Can', inLanguage: ['tr', 'en', 'ru', 'de'], publisher: { '@id': businessCore()['@id'] } },
              businessCore(),
            ],
          }),
        }}
      />
      <TerziVitrin />
    </>
  );
}
