'use client';
// ============================================================
// components/GlobalSchema.tsx
// SwapHubs WebSite + Organization şeması YALNIZCA terzi / tekstil dışı sayfalarda basılır.
// Terzi sayfalarında Terzi Can kendi şemasını (LocalBusiness) taşır; SwapHubs arka planda kalır.
// usePathname sunucuda da çalışır, bu yüzden ham HTML'de doğru şema çıkar.
// ============================================================
import { usePathname } from 'next/navigation';
import { BING_PLACES_URL, YANDEX_MAPS_URL, INSTAGRAM_URL, SECOND_MAPS_URL } from '@/lib/business';
import { jsonLdString } from '@/lib/json-ld';

// Terzi / tekstil sayfa yolları (önek eşleşmesi). Yeni terzi sayfası eklerken buraya ekle.
const TERZI_PREFIXES = [
  '/terzi',                       // /terzi, /terzi/..., /terzi-cagir
  '/antalya-konyaalti-terzi',
  '/antalya-terzi',
  '/antalyada-terzi',
  '/tekstil-antalya',
  '/dogal-keten-pamuk-giyim',
  '/siparise-ozel-dikim-dunyaya-kargo',
  '/en/made-to-order-clothing-worldwide-antalya',
  '/de/massgeschneiderte-kleidung-weltweit-antalya',
  '/en/how-to-measure-yourself-for-a-tailor',
  '/de/massnehmen-zuhause-schneider-anleitung',
  '/ru/kak-snyat-merki-doma-dlya-poshiva',
  '/ru/poshiv-na-zakaz-dostavka-po-miru-antalya',
  '/en/linen-clothing-custom-made-antalya',
  '/ru/lnyanaya-odezhda-poshiv-antalya',
  '/de/leinenkleidung-massanfertigung-antalya',
  '/en/textile-manufacturer-antalya',
  '/ru/tekstilnoe-proizvodstvo-antalya',
  '/de/textilhersteller-antalya',
  '/promosyon-tekstil-bez-canta-antalya',
  '/en/promotional-textiles-tote-bags-antalya',
  '/ru/reklamnyy-tekstil-sumki-antalya',
  '/de/werbetextilien-stoffbeutel-antalya',
  '/online-tailor-service',
  '/online-terzi-hizmeti',
  '/en/hotel-tailor-antalya',
  '/de/online-schneiderservice-antalya',
  '/de/schneider-service-hotel-antalya',
  '/ru/atelie-antalya',
  '/ru/vyezdnoy-portnoy-antalya',
  '/en/tailor-antalya',
  '/en/tailor-services',
  '/de/schneider-antalya',
  '/de/schneider-leistungen',
  '/ru/portnoy-antalya',
  '/ru/uslugi-portnogo',
  '/tatilde-acil-kiyafet-tamiri-antalya',
  '/en/urgent-clothing-repair-antalya',
  '/ru/srochnyy-remont-odezhdy-antalya',
  '/de/dringende-kleiderreparatur-antalya',
  '/otele-gelen-terzi-nasil-calisir',
  '/en/how-hotel-tailor-works-antalya',
  '/ru/kak-rabotaet-vyezdnoy-portnoy-antalya',
  '/de/so-funktioniert-hotel-schneider-antalya',
  '/tatilde-abiye-takim-tadilati-antalya',
  '/en/event-outfit-alteration-antalya',
  '/ru/podgonka-naryada-dlya-sobytiya-antalya',
  '/de/festkleidung-aendern-antalya',
  '/en/contact-tailor-antalya',
  '/ru/kontakty-portnoy-antalya',
  '/de/kontakt-schneider-antalya',
];

// Ek turist dilleri (tek sayfa; tam eşleşme)
const INTL_PATHS = [
  '/es/arreglos-de-ropa-en-vacaciones-antalya', '/fr/retouches-vetements-vacances-antalya', '/pl/przerobki-ubran-na-wakacjach-antalya',
  '/uk/pidhonka-odyahu-u-vidpustci-antaliya', '/nl/kleding-laten-vermaken-op-vakantie-antalya', '/ar/tadil-malabis-fi-el-ijaza-antalya',
];

export function isTerziPath(pathname: string | null): boolean {
  if (!pathname) return false;
  const p = pathname.toLowerCase();
  if (/^\/(es|fr|pl|uk|nl|ar)\//.test(p)) return true; // ES/FR/PL/UK/NL/AR tüm sayfalar terzi yoludur
  if (INTL_PATHS.includes(p.replace(/\/$/, ''))) return true;
  if (/^\/(es|fr|pl|uk|nl|ar)\/(guia-servicios-telas-sastreria-antalya|guide-services-tissus-couture-antalya|przewodnik-uslugi-tkaniny-krawiec-antalya|putivnyk-poslugy-tkanyny-kravets-antaliya|gids-diensten-stoffen-kleermaker-antalya|dalil-khadamat-aqmisha-khayyat-antalya)$/.test(p)) return true;
  if (/^\/(es|fr|pl|uk|nl|ar)\/(textil-promocional-bolsas-de-tela-antalya|textile-promotionnel-sacs-en-tissu-antalya|tekstylia-reklamowe-torby-materialowe-antalya|reklamnyi-tekstyl-tkanynovi-sumky-antaliya|promotiekleding-stoffen-tassen-antalya|mansujat-tarwijiya-haqaib-qumash-antalya)$/.test(p)) return true;
  if (/^\/(es|fr|pl|uk|nl|ar)\/(sastre-hoteles|couturier-hotels|krawiec-hotele|kravets-hoteli|kleermaker-hotels|khayyat-fanadiq)-[a-z]+$/.test(p)) return true;
  return TERZI_PREFIXES.some((x) => p === x || p.startsWith(x));
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://swaphubs.com/#website',
      url: 'https://swaphubs.com',
      name: 'Terzi Can Antalya',
      alternateName: ['Terzi Can', 'swaphubs.com'],
      description: "Terzi Can: Antalya terzi, tadilat, özel dikim ve tekstil üretimi",
      inLanguage: ['tr', 'en', 'de', 'ru', 'es', 'fr', 'pl', 'uk', 'nl', 'ar'],
      publisher: { '@id': 'https://swaphubs.com/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://swaphubs.com/#organization',
      name: 'Terzi Can',
      url: 'https://swaphubs.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://swaphubs.com/og/terzi-can-antalya-terzi-logo.png',
        width: '512',
        height: '512',
      },
      image: { '@type': 'ImageObject', url: 'https://swaphubs.com/og/antalya-terzi-can-dikim-tamir-tadilat.jpg' },
      description:
        "Terzi Can: Konyaaltı, Antalya'da 2006'dan beri terzi atölyesi; tadilat, özel dikim ve tekstil üretimi.",
      areaServed: ['TR', 'DE', 'AE', 'SA', 'US', 'GB', 'RU'],
      knowsAbout: [
        'Terzi ve Tadilat Hizmetleri',
        'Abiye Dikimi ve Tadilatı',
        'Perde Dikimi ve Kısaltma',
        'Tekstil Tedarik',
        'Fason Üretim',
        'Özel Dikim',
        'Seri Üretim ve İhracat',
      ],
      subOrganization: { '@id': 'https://swaphubs.com/terzi#business' },
      sameAs: [BING_PLACES_URL, YANDEX_MAPS_URL, INSTAGRAM_URL, 'https://www.google.com/maps?cid=6436895271281342624', SECOND_MAPS_URL, 'https://terzihizmeti.com.tr'],
    },
  ],
};

export default function GlobalSchema() {
  const pathname = usePathname();
  if (isTerziPath(pathname)) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
    />
  );
}
