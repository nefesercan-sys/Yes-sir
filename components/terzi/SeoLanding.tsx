// ============================================================
// swaphubs.com — components/terzi/SeoLanding.tsx
// Bölge sayfaları (/antalya-terzi/[bolge] …) ve hizmet sayfaları (/terzi-hizmetleri/[hizmet] …)
// için 4 dilli, veri odaklı sunucu bileşenleri + metadata üreticileri.
// Veri: lib/seo-data.ts. Sadece doğrulanmış bilgi kullanılır (bkz. dosya başlığı).
// ============================================================
import { RICH } from '@/lib/seo-rich';
import { RICH_I18N, type RichL } from '@/lib/seo-rich-i18n';
import IcerikEk from '@/components/terzi/IcerikEk';
import YakinTerziBlok from '@/components/terzi/YakinTerziBlok';
import KargoKisaNot from '@/components/terzi/KargoKisaNot';
import { BING_PLACES_URL, YANDEX_MAPS_URL, INSTAGRAM_URL } from '@/lib/business';
import { lastMod } from '@/lib/lastmod';
import KargoFermuarKutusu from '@/components/terzi/KargoFermuarKutusu';
import { HOTEL_H1, TOURIST_LEAD, districtLead } from '@/lib/turist-acisi';
import { districtAngle, serviceAngle, serviceAngleFor, hubAngle, angleFaq, type Angle } from '@/lib/swaphubs-angle';
import { bolgeMatrisi, bolgeEkSss, trDistrictTitles } from '@/lib/bolge-hizmet-matrisi';
import { bolgeMatrisiI18n, bolgeEkSssI18n, intlDistrictTitles } from '@/lib/bolge-hizmet-matrisi-i18n';
import QuickActionBanner from '@/components/QuickActionBanner';
import { hzSixForService } from '@/lib/intl-hz';
import { sixAlt } from '@/lib/intl-konu';
import { fitDesc, phoneFirst, resimFiyat, photoPrice, richPhotoPrice } from '@/lib/meta-fit';
import type { Metadata } from 'next';
import ReviewsBlock from '@/components/ReviewsBlock';
import OrnekGorselSeridi from '@/components/terzi/OrnekGorselSeridi';
import type { GorselAnahtar } from '@/lib/ornek-gorseller';
import { reviewSchema } from '@/lib/reviews';
import { OTEL_BOLGELERI } from '@/lib/otel-bolgeleri';
import {
  DISTRICTS, byPriority, SERVICES, MAHALLE_PAGES, LANGS, SITE, BUSINESS_ID, PHONE, PHONE_TEL, MAPS, LAST_UPDATE,
  SERVICE_BASE, HUB_MAIN, HOTEL_BASE,
  abs, districtUrl, serviceUrl, query, timeOf, priceOf, TIME_TEXT,
  type Lang, type District, type Service, type TimeKey,
  isTrNear, isIndexable, TR_NEAR_SLUGS, isFreeService, findDistrict } from '@/lib/seo-data';
import { isFar, FAR_TAG, farDesc } from '@/lib/uzak-bolge';
import { serviceKwDesc, areaJobsDesc, trAreaJobsDesc } from '@/lib/kw-desc';
import { angleFor, angleTitles, angleDescs, angleKeywords } from '@/lib/seo-angles';
import './seo-landing.css';
import { fgNearDistrict, fgServiceMeta, eurFromText, EUR_FROM } from '@/lib/fg-meta';
import { trNearDistrict } from '@/lib/tr-meta';
import { DISTRICT_FACTS } from '@/lib/district-facts';
import { CONTACT_URL } from '@/components/terzi/IletisimSayfasi';
import { DURATION, SERVICE_RULE, BUSINESS, areaServedSchema, waUrl } from '@/lib/business';
import { crossCanonical, thTrDistrictUrl } from '@/lib/cross-canonical';
import { FG_SERVICE_DESC } from '@/lib/fg-service-desc';
import { districtFaqItems, directAnswer, serviceRuleFor, processesFor, PROCESS, PROC_OF_SERVICE, pick, pickN, type ProcId } from '@/lib/bolge-icerik';
import { jsonLdString } from '@/lib/json-ld';
import TerziHizmetleriBolumu from '@/components/TerziHizmetleriBolumu';

const WA = (m: string) => `https://wa.me/${PHONE_TEL.replace('+', '')}?text=${encodeURIComponent(m)}`;
const OG = `${SITE}/og/antalya-terzi-can-dikim-tamir-tadilat.jpg`;
const OG_LOCALE: Record<Lang, string> = { tr: 'tr_TR', en: 'en_US', ru: 'ru_RU', de: 'de_DE' };

// ── Arayüz metinleri ────────────────────────────────────────
const UI = {
  tr: {
    home: '← Ana Sayfa', wa: 'WHATSAPP →', waBtn: "💬 WhatsApp'tan Yazın →", brand: 'Terzi Can', svcWord: 'Hizmetler',
    popular: 'Yaptığımız işler', faq: 'Sık Sorulan Sorular', nearby: 'Yakın bölgeler', all: 'Tüm hizmetler',
    otherLang: 'Diğer diller', hotelLink: 'Otel bölgesi sayfası', districts: 'Hizmet verdiğimiz bölgeler',
    related: 'İlgili hizmetler', time: 'Teslim süresi', price: 'Fiyat', photoPrice: 'Fotoğraf gönderin, fiyatı hemen söyleyelim',
    mahalle: 'Konyaaltı mahalleleri', ctaH: 'Hemen Ulaşın', free: 'Eve ve otele servis',
    hours: 'Her gün 08:00–23:00', since: "2006'dan beri · 20 yıl deneyim", where: 'Atölye: Hurma Mahallesi, Konyaaltı, Antalya',
    contact: 'İletişim · Telefon', footer: 'Terzi Can · Hurma, Konyaaltı, Antalya', pricesLink: 'Terzi Can — Antalya terzi', pricesHref: '/terzi',
  },
  en: {
    home: '← Home', wa: 'WHATSAPP →', waBtn: '💬 Send a photo, get a quote →', brand: 'Terzi Can', svcWord: 'Services',
    popular: 'Our services', faq: 'Frequently Asked Questions', nearby: 'Nearby areas', all: 'All services',
    otherLang: 'Other languages', hotelLink: 'Hotel area page', districts: 'Areas we serve',
    related: 'Related services', time: 'Turnaround', price: 'Price', photoPrice: 'Send a photo and we will quote right away',
    mahalle: 'Konyaaltı neighbourhoods (Turkish)', ctaH: 'Get in Touch', free: 'Service to homes & hotels',
    hours: 'Open daily 08:00–23:00', since: 'Serving since 2006 · 20 years of experience', where: 'Workshop: Hurma, Konyaaltı, Antalya',
    contact: 'Contact', footer: 'Terzi Can · Hurma, Konyaaltı, Antalya', pricesLink: 'Online tailor service Antalya', pricesHref: '/online-tailor-service',
  },
  ru: {
    home: '← Главная', wa: 'WHATSAPP →', waBtn: '💬 Отправьте фото, узнайте цену →', brand: 'Terzi Can', svcWord: 'Услуги',
    popular: 'Наши услуги', faq: 'Частые вопросы', nearby: 'Ближайшие районы', all: 'Все услуги',
    otherLang: 'Другие языки', hotelLink: 'Страница отельного района', districts: 'Районы обслуживания',
    related: 'Похожие услуги', time: 'Срок', price: 'Цена', photoPrice: 'Пришлите фото — сразу назовём цену',
    mahalle: 'Районы Коньяалты (тур.)', ctaH: 'Свяжитесь с нами', free: 'Выезд на дом и в отели',
    hours: 'Ежедневно 08:00–23:00', since: 'Работаем с 2006 года · 20 лет опыта', where: 'Мастерская: Хурма, Коньяалты, Анталья',
    contact: 'Контакты', footer: 'Terzi Can · Хурма, Коньяалты, Анталья', pricesLink: 'Ателье в Анталье', pricesHref: '/ru/atelie-antalya',
  },
  de: {
    home: '← Startseite', wa: 'WHATSAPP →', waBtn: '💬 Foto senden, Preis erhalten →', brand: 'Terzi Can', svcWord: 'Leistungen',
    popular: 'Unsere Leistungen', faq: 'Häufige Fragen', nearby: 'Nahegelegene Gebiete', all: 'Alle Leistungen',
    otherLang: 'Andere Sprachen', hotelLink: 'Seite für das Hotelgebiet', districts: 'Gebiete, die wir bedienen',
    related: 'Ähnliche Leistungen', time: 'Dauer', price: 'Preis', photoPrice: 'Foto senden, Preis sofort per WhatsApp',
    mahalle: 'Stadtteile in Konyaaltı (türk.)', ctaH: 'Kontakt aufnehmen', free: 'Service für Zuhause & Hotels',
    hours: 'Täglich 08:00–23:00', since: 'Seit 2006 · 20 Jahre Erfahrung', where: 'Werkstatt: Hurma, Konyaaltı, Antalya',
    contact: 'Kontakt', footer: 'Terzi Can · Hurma, Konyaaltı, Antalya', pricesLink: 'Online Schneiderservice Antalya', pricesHref: '/de/online-schneiderservice-antalya',
  },
} as const;

const SVC_WORD: Record<Lang, (n: string) => string> = { tr: (n) => `${n} terzi işi`, en: (n) => `tailoring in ${n}`, ru: (n) => `услуги портного: ${n}`, de: (n) => `Schneiderarbeiten in ${n}` };
const HUB_NAME: Record<Lang, string> = {
  tr: 'Antalya Terzi', en: 'Tailor Service Antalya', ru: 'Услуги портного Анталья', de: 'Schneiderservice Antalya',
};
const SVC_HUB_NAME: Record<Lang, string> = {
  tr: 'Terzi Hizmetleri', en: 'Tailor & Alterations', ru: 'Ремонт одежды и швея', de: 'Änderungsschneiderei',
};

// ── Ortak şema: işletme düğümü (ana sayfadaki @id ile aynı) ────
function businessNode(lang: Lang, withReviews = true) {
  // Tek işletme varlığı: tüm alanlar lib/business.ts'ten (NAP, saat, areaServed).
  const b = BUSINESS;
  return {
    '@type': 'LocalBusiness',
    // Yorum işaretlemesi yalnızca yorumların görünür olduğu sayfalarda (ReviewsBlock) eklenir
    ...(withReviews ? reviewSchema() : {}),
    '@id': BUSINESS_ID,
    name: b.name,
    alternateName: [...b.alternateName],
    url: `${SITE}/terzi`,
    telephone: b.phone,
    priceRange: b.priceRange,
    image: OG,
    hasMap: MAPS,
    address: { '@type': 'PostalAddress', ...b.address },
    geo: { '@type': 'GeoCoordinates', ...b.geo },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [...b.hours.days], opens: b.hours.opens, closes: b.hours.closes,
    }],
    areaServed: areaServedSchema(),
    foundingDate: b.foundingYear,
    knowsLanguage: [...b.languages],
    availableLanguage: ['Turkish', 'English', 'Russian', 'German', 'Polish', 'Ukrainian', 'Dutch', 'French', 'Spanish', 'Arabic'],
    sameAs: [BING_PLACES_URL, YANDEX_MAPS_URL, INSTAGRAM_URL, MAPS, waUrl(), 'https://terzihizmeti.com.tr'],
    inLanguage: lang,
  };
}

// Canonical + hreflang (19 Kasım 2026): Türkçe kopyalar terzihizmeti'ne canonical verir (lib/cross-canonical.ts);
// EN/RU/DE sayfalar swaphubs'ta asıldır. Dil kümesi: tr = Türkçe asıl sayfa (varsa terzihizmeti'ndeki), en/ru/de = swaphubs.
// terzihizmeti'ndeki Türkçe sayfalar da aynı EN/RU/DE swaphubs adreslerini gösterir (karşılıklı küme, x-default = tr).
const trAltUrl = (urlFor: (l: Lang) => string, slug?: string) => {
  if (slug) { const th = thTrDistrictUrl(slug); if (th) return th; }
  const tr = urlFor('tr');
  return crossCanonical(tr.replace(SITE, '')) ?? tr;
};
const alternatesFor = (lang: Lang, urlFor: (l: Lang) => string, slug?: string): { canonical: string; languages?: Record<string, string> } => {
  const own = urlFor(lang);
  const cross = crossCanonical(own.replace(SITE, ''));
  if (cross) return { canonical: cross };
  const tr = trAltUrl(urlFor, slug);
  return { canonical: own, languages: { tr, en: urlFor('en'), ru: urlFor('ru'), de: urlFor('de'), 'x-default': tr } };
};
/** Sitemap için aynı küme (bölge sayfaları). */
export const districtAltMap = (d: District) => alternatesFor('en', (l) => abs(districtUrl(l, d)), d.slug).languages ?? {};
/** swaphubs'taki Türkçe bölge sayfası (ilçe/mahalle): EN/RU/DE bölge sayfaları tr olarak bu adresi gösteriyorsa küme karşılıklı verilir. */
export const trDistrictAlternates = (slug: string, url: string): { canonical: string; languages?: Record<string, string> } => {
  const d = findDistrict(slug);
  const langs = d ? districtAltMap(d) : undefined;
  if (langs && langs.tr === url) return { canonical: url, languages: langs };
  // /terzi/antalya/konyaalti: Konyaaltı'nın asıl Türkçe sayfası başka adreste (districtUrl) → canonical oraya
  if (d && slug === 'konyaalti') return { canonical: abs(districtUrl('tr', d)) };
  return { canonical: url };
};
// ── Arama sorgusu odaklı başlık/açıklama yardımcıları ──────────────────────
const capFirst = (lang: Lang, t: string) => (t ? t.charAt(0).toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : lang) + t.slice(1) : t);
const pickFit = (list: string[], max: number) => list.find((c) => c.length <= max) ?? list[list.length - 1];
const priceShortOf = (lang: Lang, s: Service) =>
  lang === 'tr' ? (s.priceFrom ? `₺${s.priceFrom}'den` : '') : eurFromText(lang, s.id).toLowerCase();
// Başlıklar için kısa süre ifadeleri (lib/business.ts DURATION'dan)
const TIME_SHORT: Record<Lang, Record<TimeKey, string>> = Object.fromEntries(LANGS.map((l) => [l, {
  repair: DURATION[l].normalShort, custom: DURATION[l].customShort, mixed: DURATION[l].normalShort,
}])) as Record<Lang, Record<TimeKey, string>>;

// ── Bölge önceliği: TR'de yerel mahalleler, yabancı dilde tatil bölgeleri öne ──
const TR_PRI = ['konyaalti', 'hurma', 'liman', 'gursu', 'uluc', 'altinkum', 'ogretmenevleri', 'arapsuyu', 'siteler', 'uncali', 'sarisu', 'meltem'];
const FG_PRI = ['konyaalti', 'muratpasa', 'side', 'aksu', 'kundu', 'belek', 'lara', 'kemer', 'beldibi'];
function sortD(lang: Lang, list: District[]): District[] {
  const pri = lang === 'tr' ? TR_PRI : FG_PRI;
  list = list.filter((x) => isIndexable(lang, x.slug)); // Türkçede uzak bölgeler listelenmez
  const rank = (x: District) => { const i = pri.indexOf(x.slug); return i < 0 ? 999 : i; };
  return [...list].sort((a, b) => rank(a) - rank(b));
}

// ── Atölyenin kendi sitesine (terzihizmeti.com.tr) doğal bağlantılar ──
const TZ_SITE = 'https://terzihizmeti.com.tr';
const TZ_DISTRICT_BASE: Record<Lang, string> = { tr: '/antalya-terzi', en: '/en/tailor-antalya', ru: '/ru/portnoy-antalya', de: '/de/schneider-antalya' };
const TZ_HUB: Record<Lang, string> = { tr: '/antalya-terzi', en: '/en/tailor-service-antalya', ru: '/ru/uslugi-portnogo-antalya', de: '/de/schneiderservice-antalya' };
function tzDistrictLink(lang: Lang, d: District): { href: string; label: string } | null {
  const n = d.name[lang];
  if (lang === 'tr') {
    if (d.slug === 'ogretmenevleri') return { href: `${TZ_SITE}${TZ_DISTRICT_BASE.tr}/${d.slug}`, label: `Terzi Can atölyesinin kendi sitesi: ${n} terzi` };
    if (d.slug === 'konyaalti') return { href: `${TZ_SITE}${TZ_HUB.tr}`, label: 'Terzi Can atölyesinin kendi sitesi: Antalya terzi' };
    return null;
  }
  // EN/RU/DE bölge sayfalarının asıl adresi artık swaphubs (terzihizmeti'ndeki kopya buraya canonical verir): bağlantı verilmez.
  return null;
}
const tzHubLabel: Record<Lang, string> = {
  tr: 'Terzi Can atölyesinin kendi sitesi: terzihizmeti.com.tr',
  en: 'Terzi Can workshop website: terzihizmeti.com.tr',
  ru: 'Сайт мастерской Terzi Can: terzihizmeti.com.tr',
  de: 'Website der Werkstatt Terzi Can: terzihizmeti.com.tr',
};

// ── Metin üreticileri ───────────────────────────────────────
// Eve ücretsiz servisin olmadığı bölgelerde rozet: otellere servis yine ücretsiz (lib/business.ts kuralı)
const SVC_FAR: Record<Lang, string> = {
  tr: 'Otellere servis', en: 'Service to hotels', ru: 'Выезд в отели', de: 'Hotelservice',
};
const SVC_NEAR: Record<Lang, string> = {
  tr: 'Otele ve eve servis', en: 'Hotel & home service', ru: 'Выезд в отель и на дом', de: 'Hotel- & Hausservice',
};

const LOCAL_UI: Record<Lang, { h: (n: string) => string; where: string; needs: string; hub: string }> = {
  tr: { h: (n) => `${n} hakkında`, where: 'Konum', needs: 'Bu bölgede en çok istenen işler', hub: 'Atölye: Hurma, Konyaaltı' },
  en: { h: (n) => `About ${n}`, where: 'Location', needs: 'Most common jobs from this area', hub: 'Workshop: Hurma, Konyaaltı' },
  ru: { h: (n) => `О районе: ${n}`, where: 'Расположение', needs: 'Что чаще всего приносят из этого района', hub: 'Мастерская: Хурма, Коньяалты' },
  de: { h: (n) => `Über ${n}`, where: 'Lage', needs: 'Häufigste Aufträge aus dieser Gegend', hub: 'Werkstatt: Hurma, Konyaaltı' },
};

// swaphubs'a özgü başlık kalıbı: "fotoğraftan fiyat / otelden alım" (terzihizmeti.com.tr başlıkları fiyat ve rehber tonlu).
const SW_DIST_TITLES: Record<Lang, ((n: string) => string)[]> = {
  tr: [(n) => `${n} Terzi Çağır · Kıyafet Dikimi, Tamiri, Tadilatı`, (n) => `${n} Terzi Çağır · Tamir, Tadilat, Dikim`, (n) => `${n} Terzi · Tamir, Tadilat | Terzi Can`, (n) => `${n} Terzi | Terzi Can`],
  en: [(n) => `Call a Tailor in ${n} · Sewing, Repairs, Alterations`, (n) => `${n} Tailor on Call · Repairs, Alterations | Terzi Can`, (n) => `Tailor in ${n} | Terzi Can`],
  ru: [(n) => `Портной на дом, ${n}: пошив, ремонт, подгонка`, (n) => `Портной на выезд, ${n}: ремонт, подгонка | Terzi Can`, (n) => `Портной ${n} | Terzi Can`],
  de: [(n) => `Schneider rufen in ${n} · Nähen, Reparatur, Änderung`, (n) => `Schneider ${n} auf Abruf: Reparatur, Änderung`, (n) => `Schneider ${n} | Terzi Can`],
};
function districtCopy(lang: Lang, d: District) {
  const r0 = _districtCopy(lang, d);
  const title = pickFit([...SW_DIST_TITLES[lang].map((f) => f(d.name[lang])), r0.title], 60);
  // Açıklama başlıktaki işleri tekrar eder (lib/kw-desc.ts); başlık değişmez.
  const desc = isFar(d.slug) ? farDesc(lang, d.name[lang]) : lang === 'tr' ? trAreaJobsDesc(d.loc.tr, title, 'b', r0.desc) : areaJobsDesc(lang, d.name[lang], title, 'b', r0.desc);
  return { ...r0, desc, title };
}
function _districtCopy(lang: Lang, d: District) {
  const n = d.name[lang];
  const loc = d.loc[lang];
  const kw = (lang === 'tr' ? [`${n} terzi`, `${n} terzi hizmeti`, ...d.alias.map((a) => `${a} terzi`)] : []);
  const titles = {
    tr: [`${n} Terzi Çağır: Paça, Fermuar, Tadilat | Terzi Can`, `${n} Terzi: Fiyat Al, Aynı Gün Teslim | Terzi Can`, `${n} Terzi Hizmeti | Terzi Can`],
    en: [`Call a Tailor to ${n}, Antalya: Hemming, Zippers`, `Tailor ${n} Antalya: Get a Price on WhatsApp`, `Tailor in ${n}, Antalya`],
    ru: [`Вызвать портного: ${n}, Анталья, подшив, молнии`, `Портной ${n}: цена по фото в WhatsApp`, `Портной ${n}, Анталья`],
    de: [`Schneider rufen: ${n}, Antalya, Kürzen, Zipper`, `Schneider ${n}: Preis per WhatsApp-Foto`, `Schneider ${n}, Antalya`],
  }[lang];
  let title = pickFit(titles, 60);
  let desc = '';
  const far = !isFreeService(d.slug);
  const svcTr = far ? SVC_FAR.tr : SVC_NEAR.tr;
  const svcEn = far ? SVC_FAR.en : SVC_NEAR.en;
  const svcRu = far ? SVC_FAR.ru : SVC_NEAR.ru;
  const svcDe = far ? SVC_FAR.de : SVC_NEAR.de;
  const descs = {
    tr: [`${loc} terzi lazım mı? Kıyafetin fotoğrafını WhatsApp'tan at, fiyatı söyleyelim: paça ₺200'den, fermuar ₺300'den. ${svcTr}.`,
         `${loc} terzi: fotoğraf at, fiyatı ve teslim gününü öğren. Paça ₺200'den, fermuar ₺300'den.`,
         `${loc} terzi: fotoğraf at, fiyat al.`],
    en: [`Need a tailor ${loc}? Send a photo on WhatsApp and get the price. ${svcEn}.`,
         `Tailor ${loc}: send a photo, get price and ready date. Hemming and zippers.`,
         `Tailor ${loc}: send a photo, get a price.`],
    ru: [`Нужен портной ${loc}? Пришлите фото в WhatsApp — назовём цену: подшив, молния. ${svcRu}.`,
         `Портной ${loc}: фото в WhatsApp, цена и срок в ответ. Подшив, молния.`,
         `Портной ${loc}: фото — и цена.`],
    de: [`Schneider ${loc} gesucht? Foto per WhatsApp senden, Preis kommt zurück. ${svcDe}.`,
         `Schneider ${loc}: Foto senden, Preis und Termin erhalten. Kürzen und Reißverschluss.`,
         `Schneider ${loc}: Foto senden, Preis erhalten.`],
  }[lang];
  const priT: string[] = lang === 'tr'
    ? (TR_PRI.includes(d.slug) ? (d.slug === 'konyaalti' ? [`Konyaaltı Terzi Çağır: Hurma, Uncalı, Gürsu | Terzi Can`, `Konyaaltı Terzi Çağır: Paça, Fermuar, Tadilat | Terzi Can`] : [`${n} Terzi Çağır: Fiyat Al, Paça ₺200 | Terzi Can`, `${n} Terzi Çağır | Terzi Can`]) : [])
    : (FG_PRI.includes(d.slug) ? ({
      en: [`Tailor in ${n}: Hotel Pick-up, Price by Photo | Terzi Can`, `Tailor in ${n}, Antalya · Hotel Pick-up | Terzi Can`],
      ru: [`Портной ${n}: цена по фото, забор из отеля | Terzi Can`, `Портной ${n}, Анталья · из отеля | Terzi Can`],
      de: [`Schneider ${n}: Preis per Foto, Hotelabholung | Terzi Can`, `Schneider ${n}, Antalya · Hotelabholung | Terzi Can`],
    } as Record<string, string[]>)[lang] : []);
  const priD: string[] = lang === 'tr'
    ? (TR_PRI.includes(d.slug) ? (d.slug === 'konyaalti' ? [`Konyaaltı, Hurma, Liman, Uncalı, Gürsu'da terzi lazım mı? Fotoğrafı WhatsApp'tan at, fiyatı öğren: paça ₺200'den, fermuar ₺300'den.`, `Konyaaltı terzi: Hurma, Liman, Uncalı, Gürsu. Fotoğraf at, fiyat al. Paça ₺200'den.`] : [`${loc} terzi lazım mı? Fotoğraf at, ücreti öğren: paça ₺200'den, fermuar ₺300'den. ${svcTr}.`, `${loc} terzi: fotoğraf at, ücreti öğren. Paça ₺200'den.`]) : [])
    : (FG_PRI.includes(d.slug) ? ({
      en: [`Staying ${loc}? Send a photo on WhatsApp, get the price, and we collect from your hotel.`, `Staying ${loc}? Photo on WhatsApp, price back, hotel pick-up.`],
      ru: [`Отдыхаете ${loc}? Пришлите фото в WhatsApp — назовём цену и заберём вещь из отеля. Подшив.`, `Отдыхаете ${loc}? Фото в WhatsApp, цена в ответ, забор из отеля.`],
      de: [`Urlaub ${loc}? Foto per WhatsApp senden, Preis erhalten, wir holen im Hotel ab.`, `Urlaub ${loc}? Foto per WhatsApp, Preis zurück, Hotelabholung.`],
    } as Record<string, string[]>)[lang] : []);
  if (priT.length) title = pickFit([...priT, ...titles], 60);
  desc = pickFit([...priD, ...descs], 158);
  // Bölge sayfası "açısı": her bölge farklı bir arama niyetine ağırlık verir (dikim / tamir-tadilat / fermuar-paça /
  // daraltma / keten-pamuk / üst giyim) → başlık, açıklama ve anahtar kelimeler sayfadan sayfaya farklı olur.
  // Tamir-tadilat açısı: Türkçede yalnızca yakın bölgelerde, yabancı dillerde tüm bölgelerde çıkabilir (lib/seo-angles.ts).
  {
    const near = isTrNear(d.slug);
    const order = lang === 'tr' ? Math.max(0, TR_NEAR_SLUGS.indexOf(d.slug)) : Math.max(0, DISTRICTS.findIndex((x) => x.slug === d.slug));
    const a = angleFor(lang, d.slug, near, order);
    const tail = ({ tr: `Fotoğraf at, fiyat al`, en: `Photo in, price back`, ru: `Фото — и цена`, de: `Foto senden, Preis` } as Record<string, string>)[lang];
    const ctx = { lang, n, loc, free: isFreeService(d.slug), tail };
    title = pickFit([...angleTitles(lang, a, n), ...titles], 60);
    desc = pickFit([...angleDescs(lang, a, ctx), ...priD, ...descs], 158);
    kw.push(...angleKeywords(lang, a, n));
    if (lang !== 'tr' && d.slug === 'konyaalti') {
      const MH = ['Hurma', 'Liman', 'Gürsu', 'Uncalı', 'Sarısu', 'Uluç', 'Siteler', 'Altınkum'];
      const T = ({ en: ['tailor', 'clothing repair', 'alterations', 'trouser hemming', 'jeans hemming', 'zipper replacement', 'waist taking in', 'dress alteration', 'custom dressmaking'],
        ru: ['портной', 'ремонт одежды', 'подгонка одежды', 'подшив брюк', 'подшив джинсов', 'замена молнии', 'ушить в талии', 'подгонка платья', 'пошив платья'],
        de: ['Schneider', 'Kleidung reparieren', 'Änderungsschneiderei', 'Hose kürzen', 'Jeans kürzen', 'Reißverschluss wechseln', 'Taille enger machen', 'Kleid ändern', 'Kleid nach Maß'] } as Record<string, string[]>)[lang];
      for (const m of MH) kw.push(...T.map((t) => `${m} ${t}`));
    }
    // Türkçe + yakın bölge: tüm tamir-tadilat / dikim aramaları her yakın sayfanın anahtar kelimelerinde bulunur.
    if (lang === 'tr' && near) {
      kw.push(`${n} terzi`, `${n} bay bayan terzi`, `${n} tamir tadilat`, `${n} paça kısaltma`, `${n} kot paçası kısaltma`, `${n} kot paçası daraltma`,
        `${n} fermuar değişimi`, `${n} fermuar tamiri`, `${n} pantolon kısaltma`, `${n} pantolon daraltma`, `${n} etek kısaltma`, `${n} bel daraltma`,
        `${n} şort kısaltma`, `${n} mont tamiri`, `${n} ceket daraltma`, `${n} ceket kısaltma`, `${n} elbise dikimi`, `${n} elbise daraltma`,
        `${n} abiye tamiri`, `${n} özel dikim`, `${n} bana yakın terzi`);
    }
    return metaOverride({ n, loc, kw, title, desc });
  }
  return metaOverride({ n, loc, kw, title, desc });

  function metaOverride(r: { n: string; loc: string; kw: string[]; title: string; desc: string }) {
    const o = lang === 'tr' ? trNearDistrict(d.slug, n, r.loc, PHONE, 'Terzi Can') : fgNearDistrict(lang, d.slug, n); // elle yazılmış meta (TR yakın bölgeler + EN/RU/DE)
    if (!o) return { ...r, title: pickFit(({ tr: trDistrictTitles(d.slug, n, DISTRICTS.filter((x) => isIndexable('tr', x.slug)).findIndex((x) => x.slug === d.slug)), en: intlDistrictTitles('en', n, DISTRICTS.findIndex((x) => x.slug === d.slug)), ru: intlDistrictTitles('ru', n, DISTRICTS.findIndex((x) => x.slug === d.slug)), de: intlDistrictTitles('de', n, DISTRICTS.findIndex((x) => x.slug === d.slug)) } as Record<string, string[]>)[lang], 60) };
    return { n: r.n, loc: r.loc, kw: Array.from(new Set([...o.kw, ...r.kw])), title: pickFit(({ tr: trDistrictTitles(d.slug, n, DISTRICTS.filter((x) => isIndexable('tr', x.slug)).findIndex((x) => x.slug === d.slug)), en: intlDistrictTitles('en', n, DISTRICTS.findIndex((x) => x.slug === d.slug)), ru: intlDistrictTitles('ru', n, DISTRICTS.findIndex((x) => x.slug === d.slug)), de: intlDistrictTitles('de', n, DISTRICTS.findIndex((x) => x.slug === d.slug)) } as Record<string, string[]>)[lang], 60), desc: (lang === 'tr' ? o.desc : r.desc) };
  }
}

function districtAbout(lang: Lang, d: District): string {
  // Bölge türüne göre 3 kalıptan biri slug'a göre seçilir; servis kuralı bölgeye göre eklenir.
  const n = d.name[lang];
  const loc = d.loc[lang];
  const rule = serviceRuleFor(lang, d.slug);
  const V: Record<Lang, Record<'central' | 'resort' | 'outer', string[]>> = {
    tr: {
      central: [
        `${loc} yaşayan ve çalışanlar kıyafetini Hurma'daki atölyeye getirebilir ya da adresinden aldırabilir.`,
        `${n} günlük işlerin yoğun olduğu bir bölge: iş pantolonu, okul kıyafeti, kot ve elbise düzeltmeleri en sık gelen işlerdir.`,
        `${n} için prova gereken işlerde ölçü yerinde alınabilir; basit kısaltma ve fermuar işlerinde fotoğraf genellikle yeterlidir.`,
      ],
      resort: [
        `${loc} otelde kalan misafirler için kıyafet otelden alınır, işlem atölyede yapılır ve otele geri getirilir.`,
        `Tatilde bozulan fermuar, söküğü açılan dikiş ya da özel bir akşam için daraltılması gereken elbise: ${n} otellerinden gelen işlerin çoğu bunlardır.`,
        `${n} otellerinden yazan misafirler için Türkçe, İngilizce, Rusça, Almanca, İspanyolca, Fransızca, Lehçe, Ukraynaca, Felemenkçe ve Arapça yazışılabilir; fotoğraf ve otel adı yeterlidir.`,
      ],
      outer: [
        `${loc} ev, işyeri ve siteler için alım-teslim yapılır; gün ve saat WhatsApp'ta birlikte planlanır.`,
        `${n} atölyeye uzak olduğundan işler genellikle tek seferde toplanır; birden fazla kıyafet varsa hepsini aynı fotoğraf mesajında göndermek kolaylık sağlar.`,
        `${n} için önce fotoğrafla fiyat netleşir, ardından alım günü belirlenir.`,
      ],
    },
    en: {
      central: [
        `People living or working ${loc} can bring garments to the workshop in Hurma or have them collected from their address.`,
        `${n} is a busy everyday area: work trousers, school uniforms, jeans and dress adjustments are the most common jobs.`,
        `For jobs that need a fitting ${loc}, measurements can be taken on site; for simple hems and zippers a photo is usually enough.`,
      ],
      resort: [
        `For guests staying at hotels ${loc}, the garment is collected from the hotel, worked on in the workshop and brought back.`,
        `A zipper that broke on holiday, a seam that opened, a dress to take in for a special dinner: most jobs from ${n} hotels look like this.`,
        `Guests in ${n} can write in Turkish, English, Russian, German, Spanish, French, Polish, Ukrainian, Dutch or Arabic; a photo and the hotel name are enough to start.`,
      ],
      outer: [
        `Pick-up and delivery is available for homes, offices and residential complexes ${loc}; day and time are agreed on WhatsApp.`,
        `As ${n} is further from the workshop, jobs are usually collected in one trip; if you have several garments, send them all in one photo message.`,
        `For ${n} the price is confirmed from a photo first, then a collection day is set.`,
      ],
    },
    ru: {
      central: [
        `Жители и работающие ${loc} могут принести вещи в мастерскую в Хурме или попросить забрать их по адресу.`,
        `${n} — район повседневных задач: рабочие брюки, школьная форма, джинсы и платья чаще всего требуют подгонки.`,
        `Если нужна примерка, мерки ${loc} можно снять на месте; для подшива и замены молнии обычно достаточно фото.`,
      ],
      resort: [
        `Для гостей отелей ${loc} вещь забирают из отеля, работу делают в мастерской и привозят обратно.`,
        `Сломанная в отпуске молния, разошедшийся шов, платье, которое нужно ушить к ужину, — так выглядит большинство заказов из отелей района ${n}.`,
        `Гости в районе ${n} могут писать по-турецки, по-английски, по-русски, по-немецки, по-испански, по-французски, по-польски, по-украински, по-нидерландски или по-арабски; достаточно фото и названия отеля.`,
      ],
      outer: [
        `Забираем и привозим вещи ${loc} — на дом, в офис или в жилой комплекс; день и время согласуем в WhatsApp.`,
        `Район ${n} дальше от мастерской, поэтому вещи обычно забирают за один выезд; если вещей несколько, пришлите их одним сообщением.`,
        `Для района ${n} сначала по фото согласуем цену, затем назначаем день забора.`,
      ],
    },
    de: {
      central: [
        `Wer ${loc} wohnt oder arbeitet, kann Kleidung in die Werkstatt in Hurma bringen oder an der Adresse abholen lassen.`,
        `${n} ist ein Alltagsviertel: Arbeitshosen, Schuluniformen, Jeans und Kleider werden hier am häufigsten angepasst.`,
        `Für Arbeiten mit Anprobe ${loc} kann vor Ort Maß genommen werden; bei einfachen Säumen und Reißverschlüssen genügt meist ein Foto.`,
      ],
      resort: [
        `Für Gäste in Hotels ${loc} wird die Kleidung im Hotel abgeholt, in der Werkstatt bearbeitet und zurückgebracht.`,
        `Ein im Urlaub kaputter Reißverschluss, eine offene Naht, ein Kleid, das für ein Abendessen enger muss: So sehen die meisten Aufträge aus Hotels in ${n} aus.`,
        `Gäste in ${n} können auf Türkisch, Englisch, Russisch, Deutsch, Spanisch, Französisch, Polnisch, Ukrainisch, Niederländisch oder Arabisch schreiben; ein Foto und der Hotelname reichen.`,
      ],
      outer: [
        `Abholung und Lieferung ${loc} für Wohnungen, Büros und Wohnanlagen; Tag und Uhrzeit werden per WhatsApp vereinbart.`,
        `Da ${n} weiter von der Werkstatt entfernt ist, werden Aufträge meist auf einer Fahrt gesammelt; mehrere Teile am besten in einer Nachricht schicken.`,
        `Für ${n} wird zuerst der Preis per Foto geklärt, danach der Abholtag festgelegt.`,
      ],
    },
  };
  return `${pick(`about:${d.slug}:${lang}`, V[lang][d.kind])} ${rule}.`;
}

function districtFaq(lang: Lang, d: District): [string, string][] {
  return districtFaqItems({ lang, slug: d.slug, n: d.name[lang], loc: d.loc[lang], resort: d.kind === 'resort', focus: [faqFocus(lang, d)] });
}
const PROC_H: Record<Lang, (loc: string) => string> = {
  tr: (loc) => `${loc} sık yapılan işler nasıl yapılır?`, en: (loc) => `How common jobs are done ${loc}`,
  ru: (loc) => `Как выполняются частые заказы ${loc}`, de: (loc) => `So werden häufige Aufträge ${loc} erledigt`,
};
function faqFocus(lang: Lang, d: District): ProcId {
  const near = isTrNear(d.slug);
  const order = lang === 'tr' ? Math.max(0, TR_NEAR_SLUGS.indexOf(d.slug)) : Math.max(0, DISTRICTS.findIndex((x) => x.slug === d.slug));
  return ANGLE_PROC[angleFor(lang, d.slug, near, order) % ANGLE_PROC.length];
}
// Bölgenin arama açısına göre öne çıkan süreç (seo-angles açı sırası: dikim, tamir, fermuar-paça, daraltma, keten, üst giyim, …)
const ANGLE_PROC: ProcId[] = ['ozel-dikim', 'kiyafet-tamiri', 'fermuar', 'bel', 'ozel-dikim', 'mont', 'gelinlik-abiye', 'paca', 'takim', 'kot', 'gomlek', 'etek'];

function serviceCopy(lang: Lang, s: Service) {
  const nm = s.name[lang];
  const q = s.q[lang];
  const Q = capFirst(lang, q);
  const ps = priceShortOf(lang, s);
  const ts = TIME_SHORT[lang][s.time];
  // Başlık: insanların yazdığı sorgu ifadesi + (varsa) fiyat + süre. SERP ~60 karakterde keser; sığan en zengin varyant seçilir.
  const t1 = {
    tr: [`${Q}? Antalya: ${ps}, ${ts} | Terzi Can`, `${Q}? Antalya, ${ts} | Terzi Can`, `${Q}? Antalya | Terzi Can`],
    en: [`${Q}? Antalya: ${ps}, ${ts} | Terzi Can`, `${Q}? Antalya, ${ts} | Terzi Can`, `${Q}? Antalya | Terzi Can`],
    ru: [`${Q}? Анталья: ${ps}, ${ts} | Terzi Can`, `${Q}? Анталья, ${ts} | Terzi Can`, `${Q}? Анталья | Terzi Can`],
    de: [`${Q}? Antalya: ${ps}, ${ts} | Terzi Can`, `${Q}? Antalya, ${ts} | Terzi Can`, `${Q}? Antalya | Terzi Can`],
  }[lang];
  // Sahip kararı (26 Kasım 2026): başlıkta rakam YALNIZCA fiyat niyetli başlıklarda ('ücreti ne kadar'); genel/bölge başlıklarında fiyat yok
  const trPrice = lang === 'tr' && ps ? [`${Q} ücreti ne kadar? 2026: ₺${s.priceFrom}'den | Terzi Can`, `${Q} ne kadar? 2026 Antalya: ₺${s.priceFrom}'den`, `${Q} ücreti ne kadar? Antalya 2026 | Terzi Can`, `${Q} fiyatları 2026 Antalya | Terzi Can`] : [];
  // Başlık haritası (26 Kasım 2026): her sayfanın ana kelimesi ayrı; sayfalar birbiriyle yarışmaz
  const TR_TITLE: Partial<Record<string, string>> = { 'kiyafet-tamiri': 'Kıyafet Tamiri Antalya · Eve Gelen Terzi, Sökük, Yırtık', perde: 'Perde Kısaltma ve Dikimi Antalya · Eve Gelen Terzi', 'gece-kiyafeti': 'Abiye ve Gece Kıyafeti Dikimi, Tadilatı Antalya' };
  const title = (lang === 'tr' && TR_TITLE[s.id]) || pickFit([...trPrice, ...t1.slice(1)], 60);
  const price = priceShortOf(lang, s);
  const tm0 = timeOf(lang, s).replace(/[.\s]+$/, '');
  const tm = tm0.charAt(0).toLocaleLowerCase(lang === 'tr' ? 'tr-TR' : lang) + tm0.slice(1);
  // Açıklama: kullanıcının sorusunu aynen tekrar eden ilk cümle + cevap (süre, fiyat, saat, telefon).
  const lead = { tr: 'Fotoğrafını WhatsApp\'tan at,', en: 'Send a photo on WhatsApp,', ru: 'Пришлите фото в WhatsApp,', de: 'Foto per WhatsApp senden,' }[lang];
  const rep = { tr: 'fiyatı ve gününü söyleyelim.', en: 'we reply with price and date.', ru: 'ответим ценой и сроком.', de: 'wir nennen Preis und Termin.' }[lang];
  const open = { tr: 'Her gün 08:00–23:00', en: 'Daily 08:00–23:00', ru: 'Ежедневно 08:00–23:00', de: 'Täglich 08:00–23:00' }[lang];
  const pickup = { tr: 'Otellere servis', en: 'Hotel pick-up', ru: 'Выезд в отели', de: 'Hotelabholung' }[lang];
  const priceTxt = price ? (lang === 'tr' ? `2026 fiyatı ${price}` : price) : '';
  const info = [tm, priceTxt].filter(Boolean).join(', ');
  const candidates = [
    `${nm}: ${info}. ${lead} ${rep} ${pickup}.`,
    `${nm}: ${info}. ${lead} ${rep}`,
    `${nm}: ${price || tm}. ${lead} ${rep}`,
    `${nm}. ${lead} ${rep}`,
    `${nm}. ${open}.`,
  ];
  const desc = pickFit(candidates, 158);
  const o = lang === 'tr' ? undefined : fgServiceMeta(lang, s.id);
  const swT = { tr: [`${nm} Antalya: Fotoğraftan Fiyat | Terzi Can`, `${nm} Antalya | Terzi Can`], en: [`${nm} in Antalya · Photo Quote | Terzi Can`, `${nm} · Photo Quote | Terzi Can`, `${nm} Antalya | Terzi Can`], ru: [`${nm} в Анталии: цена по фото | Terzi Can`, `${nm} Анталья | Terzi Can`], de: [`${nm} Antalya: Preis per Foto | Terzi Can`, `${nm} Antalya | Terzi Can`] }[lang];
  const swTitle = (lang === 'tr' && TR_TITLE[s.id]) || pickFit([...swT, title], 60);
  // Yabancı dillerde açıklama anahtar kelimeli kalıptan (lib/kw-desc.ts, swaphubs varyantı 'b'); başlık değişmez.
  const d2 = lang === 'tr' ? desc : serviceKwDesc(lang, nm, 'b', desc);
  // Perde gibi giysi dışı işlerde yabancı dilde genel terzi metni yerine işe özel açıklama (terzihizmeti'nden farklı)
  const FG_DESC: Partial<Record<string, Partial<Record<Lang, string>>>> = { perde: { en: "Curtains shortened, re-hemmed and sewn in Antalya by Terzi Can: sheer and lined curtains. Send a photo and the length you want; price by fabric and metres.", ru: "Terzi Can в Анталье: укоротим и подошьём шторы, сошьём тюль и портьеры. Пришлите фото и нужную длину — цена по ткани и метражу.", de: "Terzi Can in Antalya: Gardinen kürzen, Säume neu nähen, Stores und Vorhänge nähen. Foto und Wunschlänge senden; Preis nach Stoff und Metern." } };
  const own = lang !== 'tr' ? (FG_DESC[s.id]?.[lang] ?? FG_SERVICE_DESC[s.id]?.[lang as 'en' | 'ru' | 'de']) : undefined;
  if (own) return { nm, title: swTitle, desc: own, kw: o?.kw ?? ([] as string[]) };
  if (o) return { nm, title: swTitle, desc: d2, kw: o.kw }; // swaphubs: açıklama terzihizmeti ile aynı olmasın
  return { nm, title: swTitle, desc: d2, kw: [] as string[] };
}

function serviceFaq(lang: Lang, s: Service): [string, string][] {
  const base = serviceFaqBase(lang, s);
  if (!s.damage) return base;
  const nm0 = s.name[lang];
  const extra: Record<Lang, [string, string]> = {
    tr: [`${nm0} içinde yanık, delik ya da yırtık tamiri var mı?`, "Var. Yırtık, sökük, yanık ve delikler çoğunlukla onarılabilir; olup olmayacağı kumaşa, astara ve hasarın boyutuna bağlıdır, fotoğraftan değerlendiririz. Fotoğrafı WhatsApp'tan gönderin, fiyatı söyleyelim."],
    en: ['Can burns, holes and tears be repaired?', 'Often, yes. Tears, open seams, burns and holes can usually be mended; it depends on the fabric, lining and size of the damage, which we judge from a photo. Send a photo on WhatsApp for a price.'],
    ru: ['Можно ли починить прожог, дыру или разрыв?', 'Чаще всего да. Разрывы, распоротые швы, прожоги и дыры обычно удаётся починить; это зависит от ткани, подкладки и размера повреждения, смотрим по фото. Пришлите фото в WhatsApp, назовём цену.'],
    de: ['Lassen sich Brandlöcher, Löcher und Risse reparieren?', 'Meistens ja. Risse, offene Nähte, Brandlöcher und Löcher lassen sich in der Regel ausbessern; das hängt von Stoff, Futter und Größe des Schadens ab, den wir per Foto beurteilen. Senden Sie ein Foto per WhatsApp, wir nennen den Preis.'],
  };
  return [...base, extra[lang]];
}

function serviceFaqBase(lang: Lang, s: Service): [string, string][] {
  const nm = s.name[lang];
  const price = priceOf(lang, s);
  const time = timeOf(lang, s);
  const R = SERVICE_RULE[lang];
  const proc = PROCESS[PROC_OF_SERVICE[s.id] ?? 'kiyafet-tamiri'][lang];
  const D = DURATION[lang];
  const base: [string, string][] = {
    tr: [
      [`Antalya'da ${s.vars.tr[0]} nerede yapılır?`, `Terzi Can atölyesinde, Konyaaltı Hurma'da. ${s.intro.tr} ${R.full} Her gün 08:00–23:00 açıktır.`],
      [`${nm} ne kadar sürer, fiyatı ne kadar?`, `${time}.${price ? ' ' + price + '; kesin fiyat kumaşa ve işlem detayına göre söylenir.' : ' Fiyat için kıyafetin fotoğrafını WhatsApp\'tan gönderin.'}`],
      [`${nm} için otelime veya evime gelir misiniz?`, `Evet. ${R.full}`],
    ],
    en: [
      [`Where can I get ${s.vars.en[0]} in Antalya?`, `At the Terzi Can workshop in Hurma, Konyaaltı. ${s.intro.en} ${R.full} Open daily 08:00–23:00.`],
      [`How long does ${nm.toLowerCase()} take and what does it cost?`, `${time}.${price ? ' ' + price + '; the exact price depends on the fabric and the work.' : ' Send a photo of the garment on WhatsApp for a price.'}`],
      [`Can you come to my hotel or home for ${nm.toLowerCase()}?`, `Yes. ${R.full}`],
    ],
    ru: [
      [`Где в Анталье сделать: ${s.vars.ru[0]}?`, `В мастерской Terzi Can в Хурме (Коньяалты). ${s.intro.ru} ${R.full} Работаем ежедневно 08:00–23:00.`],
      [`Сколько времени занимает «${nm}» и сколько это стоит?`, `${time}.${price ? ' ' + price + '; точная цена зависит от ткани и объёма работ.' : ' Пришлите фото вещи в WhatsApp — назовём цену.'}`],
      [`Приедете ли вы в отель или домой: «${nm}»?`, `Да. ${R.full}`],
    ],
    de: [
      [`Wo kann ich in Antalya „${s.vars.de[0]}“ lassen?`, `In der Werkstatt von Terzi Can in Hurma, Konyaaltı. ${s.intro.de} ${R.full} Täglich 08:00–23:00 geöffnet.`],
      [`Wie lange dauert „${nm}“ und was kostet es?`, `${time}.${price ? ' ' + price + '; der genaue Preis hängt vom Stoff und vom Aufwand ab.' : ' Foto des Kleidungsstücks per WhatsApp senden, dann nennen wir den Preis.'}`],
      [`Kommen Sie für „${nm}“ ins Hotel oder nach Hause?`, `Ja. ${R.full}`],
    ],
  }[lang] as [string, string][];
  // Hizmete özgü süreç sorusu + (tamir/tadilat hizmetlerinde) acil iş sorusu
  const urgentQ: Record<Lang, string> = { tr: `${nm} acil yapılabilir mi?`, en: `Can ${nm.toLowerCase()} be done urgently?`, ru: `Можно ли сделать «${nm}» срочно?`, de: `Geht „${nm}“ auch dringend?` };
  const extra: [string, string][] = [[proc.h, proc.p]];
  if (s.time !== 'custom' && !s.timeText) extra.push([urgentQ[lang], `${D.urgent}. ${D.normal}.`]);
  return [...base, ...extra];
}

// ── Metadata ────────────────────────────────────────────────
// EN/RU/DE bölge sayfaları için ek anahtar kelimeler: ceket/mont, gömlek, etek, şort, fiyat, "yakınımda", otel, bay-bayan.
function foreignExtraKeywords(lang: Lang, n: string): string[] {
  if (lang === 'tr') return [];
  return ({
    en: [
      `tailor near me ${n}`, `tailor near hotels ${n}`, `${n} tailor for hotel guests`, `${n} tailor men and women`,
      `jacket alteration ${n}`, `coat alteration ${n}`, `shirt alteration ${n}`, `skirt hemming ${n}`, `shorts hemming ${n}`,
      `${n} alteration prices`, `${n} tailor price`, `hemming price ${n}`, `zipper replacement price ${n}`,
    ],
    ru: [
      `портной рядом ${n}`, `портной рядом с отелем ${n}`, `ателье для туристов ${n}`, `${n} ателье мужская и женская одежда`,
      `ремонт куртки ${n}`, `подгонка пиджака ${n}`, `переделка рубашки ${n}`, `укоротить юбку ${n}`, `подшить шорты ${n}`,
      `${n} ателье цены`, `${n} стоимость подшива`, `замена молнии цена ${n}`,
    ],
    de: [
      `Schneider in der Nähe ${n}`, `Schneider Hotel ${n}`, `Schneiderei für Hotelgäste ${n}`, `${n} Schneider Damen und Herren`,
      `Jacke ändern ${n}`, `Mantel kürzen ${n}`, `Hemd ändern ${n}`, `Rock kürzen ${n}`, `Shorts kürzen ${n}`,
      `${n} Änderungsschneiderei Preise`, `Hose kürzen Preis ${n}`, `Reißverschluss wechseln Preis ${n}`,
    ],
  } as Record<string, string[]>)[lang];
}

export function districtMetadata(lang: Lang, d: District): Metadata {
  const c = districtCopy(lang, d);
  const url = abs(districtUrl(lang, d));
  const kw = [
    ...c.kw,
    ...SERVICES.slice(0, 8).map((s) => query(lang, d, s)),
    ...SERVICES.slice(0, 6).map((s) => `${d.name[lang]} ${s.vars[lang][0]}`),
    ...foreignExtraKeywords(lang, d.name[lang]),
  ];
  return {
    metadataBase: new URL(SITE),
    title: { absolute: c.title },
    description: richPhotoPrice(c.desc, lang),
    keywords: Array.from(new Set(kw)),
    robots: !isIndexable(lang, d.slug)
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    alternates: alternatesFor(lang, (l) => abs(districtUrl(l, d)), d.slug),
    openGraph: {
      title: c.title, description: fitDesc(c.desc, undefined, lang), url, siteName: 'Terzi Can', locale: OG_LOCALE[lang], type: 'website',
      images: [{ url: OG, alt: c.title }],
    },
  };
}

export function serviceMetadata(lang: Lang, s: Service): Metadata {
  const c = serviceCopy(lang, s);
  const url = abs(serviceUrl(lang, s));
  return {
    metadataBase: new URL(SITE),
    title: { absolute: c.title },
    description: richPhotoPrice(c.desc, lang),
    keywords: Array.from(new Set([
      ...c.kw,
      ...s.vars[lang],
      ...s.vars[lang].slice(0, 3).map((v) => `${v} Antalya`),
      // Aramada sık yazılan ek kalıplar: fiyat + bay/bayan + 7 gün açık (her hizmette o hizmetin kendi kelimesiyle)
      ...({
        tr: [`${s.vars.tr[0]} fiyatları 2026`, `${s.vars.tr[0]} bay bayan`, `${s.vars.tr[0]} haftanın 7 günü`, `${s.vars.tr[0]} Konyaaltı Hurma`],
        en: [`${s.vars.en[0]} price Antalya`, `${s.vars.en[0]} men and women`, `${s.vars.en[0]} open 7 days`],
        ru: [`${s.vars.ru[0]} цена Анталья`, `${s.vars.ru[0]} мужская и женская`, `${s.vars.ru[0]} 7 дней в неделю`],
        de: [`${s.vars.de[0]} Preis Antalya`, `${s.vars.de[0]} Damen und Herren`, `${s.vars.de[0]} 7 Tage geöffnet`],
      } as Record<string, string[]>)[lang],
    ])),
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    alternates: (() => { const a = alternatesFor(lang, (l) => abs(serviceUrl(l, s))); if (!a.languages) return a; const sx = s.slug.tr === 'ozel-dikim-antalya' ? sixAlt('ozel') : hzSixForService(s.slug.tr); return { ...a, languages: { ...a.languages, ...sx } }; })(),
    openGraph: {
      title: c.title, description: phoneFirst(c.desc, lang), url, siteName: 'Terzi Can', locale: OG_LOCALE[lang], type: 'website',
      images: [{ url: OG, alt: c.title }],
    },
  };
}

export function hubMetadata(lang: Lang): Metadata {
  const title = {
    tr: 'Antalya Terzi Hizmetleri · Tamir, Tadilat, Fotoğrafla Fiyat',
    en: 'Antalya Tailor Services · Repairs, Alterations, Photo Quote',
    ru: 'Услуги ателье в Анталии · ремонт, подгонка, цена по фото',
    de: 'Änderungsschneiderei Antalya · Reparatur, Nähen, Foto-Preis',
  }[lang];
  const description = {
    tr: `Bay bayan tamir tadilat: söküğü, yırtığı dikme, paça-etek kısaltma, fermuar değişimi. Konyaaltı, Hurma, Uncalı. Fotoğraf at, fiyat al.`,
    en: `Tailor & alterations in Konyaaltı, Hurma, Liman, Arapsuyu: torn seams, hemming, zippers. Send a photo, get a price.`,
    ru: `Ремонт одежды, швея и портной в Коньяалты, Хурме, Лимане, Арапсую: дырки, подшив, молнии. Фото — и цена. Ежедневно.`,
    de: `Änderungsschneiderei in der Nähe Ihres Hotels: Kürzen, Reißverschluss, Reparatur (Konyaaltı, Hurma, Liman). Foto senden, Preis erhalten.`,
  }[lang];
  const url = abs(SERVICE_BASE[lang]);
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description: photoPrice(description, lang),
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    alternates: (() => { const a = alternatesFor(lang, (l) => abs(SERVICE_BASE[l])); if (!a.languages) return a; return { ...a, languages: { ...a.languages, ...sixAlt('tamir') } }; })(),
    openGraph: { title, description, url, siteName: 'Terzi Can', locale: OG_LOCALE[lang], type: 'website', images: [{ url: OG, alt: title }] },
  };
}

// ── Ortak parçalar ──────────────────────────────────────────
function Shell({ lang, waMsg, children, footLinks }: { lang: Lang; waMsg: string; children: React.ReactNode; footLinks: { href: string; label: string }[] }) {
  const u = UI[lang];
  const href = WA(waMsg);
  return (
    <div lang={lang} className="sl-root">
      <div className="sl-float">
        <a href={`tel:${PHONE_TEL}`} className="sl-fbtn sl-fbtn-call" aria-label="Tel"><span className="ico-tel" aria-hidden="true" /></a>
        <a href={href} target="_blank" rel="noopener noreferrer" className="sl-fbtn sl-fbtn-wa" aria-label="WhatsApp">💬</a>
      </div>
      <nav className="sl-nav" aria-label="Navigation">
        <div className="sl-nav-logo"><span className="sl-nav-dot" aria-hidden="true" />TERZİ CAN</div>
        <a href={HUB_MAIN[lang]} className="sl-nav-home">{u.home}</a>
        <a href={href} target="_blank" rel="noopener noreferrer" className="sl-nav-wa">{u.wa}</a>
      </nav>
      {children}
      <footer className="sl-footer">
        <div>© {new Date().getFullYear()} {u.footer} · {PHONE}</div>
        <p className="sl-official" style={{ margin: '.4rem 0', fontSize: '.85rem', opacity: 0.85 }}>{OFFICIAL_NOTE[lang] ?? OFFICIAL_NOTE.en}</p>
        <nav className="sl-foot-links" aria-label="Footer">
          {footLinks.map((l) => (<a key={l.href} href={l.href}>{l.label}</a>))}
          <a href={CONTACT_URL[lang]} hrefLang={lang}>{u.contact}</a>
          <a href={MAPS} target="_blank" rel="noopener noreferrer">Google Maps</a>
        </nav>
      </footer>
    </div>
  );
}

const OFFICIAL_NOTE: Record<string, string> = {
  tr: "swaphubs.com, Konyaaltı Hurma'daki Terzi Can'ın resmi sitesidir (2006'dan beri).",
  en: 'swaphubs.com is the official website of Terzi Can, the tailoring atelier in Hurma, Konyaaltı, Antalya (since 2006).',
  ru: 'swaphubs.com — официальный сайт ателье Terzi Can в районе Хурма, Коньяалты, Анталья (с 2006 года).',
  de: 'swaphubs.com ist die offizielle Website von Terzi Can, dem Schneideratelier in Hurma, Konyaaltı, Antalya (seit 2006).',
};

// Genel hizmet sayfasından konunun ayrıntılı (ana) sayfasına iç link (yalnızca Türkçe).
const DETAY_SAYFA: Record<string, { href: string; ad: string }> = {
  mont: { href: '/terzi/mont-tamiri-tadilati-antalya', ad: 'Mont tamiri ve tadilatı: yırtık, yanık, kaz tüyü, şişme ve çift taraflı mont' },
  paca: { href: '/terzi/paca-kisaltma-antalya', ad: 'Paça kısaltma fiyatı ve ayrıntıları' },
  fermuar: { href: '/terzi/fermuar-degisimi', ad: 'Fermuar değişimi fiyatı ve ayrıntıları' },
};

const ASK_LINE: Record<string, string> = {
  tr: "Terziye sor: arayın ya da WhatsApp'tan yazın. Sormak ücretsiz.",
  en: 'Ask the tailor: call or message us on WhatsApp. Asking is free.',
  ru: 'Спросите в ателье: позвоните или напишите в WhatsApp. Спросить можно бесплатно.',
  de: 'Schneider fragen: anrufen oder per WhatsApp schreiben. Fragen kostet nichts.',
};

function Hero({ lang, tag, h1, desc, waMsg }: { lang: Lang; tag: string; h1: React.ReactNode; desc: string; waMsg: string }) {
  const u = UI[lang];
  return (
    <>
    <section className="sl-hero" aria-labelledby="hero-h">
      <div className="sl-hero-content">
        <span className="sl-hero-tag">{tag}</span>
        <h1 id="hero-h">{h1}</h1>
        <p className="sl-hero-desc" id="dogrudan-cevap">{desc}</p>
        <div className="sl-hero-btns">
          <a href={WA(waMsg)} target="_blank" rel="noopener noreferrer" className="sl-btn-primary">{u.waBtn}</a>
          <a href={`tel:${PHONE_TEL}`} className="sl-btn-secondary"><span className="ico-tel" aria-hidden="true" /> {PHONE}</a>
        </div>
        <p className="sl-hero-ask" style={{ margin: '.85rem 0 0', fontSize: '.95rem', fontWeight: 600, opacity: 0.92 }}>{ASK_LINE[lang]}</p>
      </div>
    </section>
    <QuickActionBanner lang={lang} />
    </>
  );
}

// swaphubs: bölge zincirleri alfabetik (terzihizmeti.com.tr öncelik sırasını kullanır; aynı dizilim olmasın)
const byName = (lang: Lang, a: District[]) => [...a].sort((x, y) => x.name[lang].localeCompare(y.name[lang], lang));

function AngleBlock({ a, id }: { a: Angle; id: string }) {
  return (
    <section className="sl-sec" aria-labelledby={id} style={{ paddingBottom: '1rem' }}>
      <div className="sl-ctr" style={{ maxWidth: 820 }}>
        <h2 className="sl-sec-h sl-ff" id={id} style={{ textAlign: 'left' }}>{a.h}</h2>
        {a.p.map((t) => (<p key={t} style={{ fontSize: '.92rem', lineHeight: 1.8, color: 'rgba(255,255,255,.78)', margin: '.6rem 0' }}>{t}</p>))}
        <h3 style={{ fontSize: '.95rem', fontWeight: 700, margin: '1rem 0 .4rem', color: '#C9A96E' }}>{a.stepsH}</h3>
        <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '.88rem', lineHeight: 1.9, color: 'rgba(255,255,255,.75)' }}>
          {a.steps.map((t) => (<li key={t}>{t}</li>))}
        </ol>
      </div>
    </section>
  );
}

function Faq({ lang, items }: { lang: Lang; items: [string, string][] }) {
  return (
    <section className="sl-sec" id="faq" aria-labelledby="faq-h">
      <div className="sl-ctr" style={{ maxWidth: 720 }}>
        <div className="sl-sec-head"><h2 className="sl-sec-h sl-ff" id="faq-h">{UI[lang].faq}</h2></div>
        {items.map(([q, a]) => (
          <div key={q} className="sl-faq-item"><div className="sl-faq-q">{q}</div><div className="sl-faq-a">{a}</div></div>
        ))}
      </div>
    </section>
  );
}

function Cta({ lang, waMsg, text }: { lang: Lang; waMsg: string; text: string }) {
  const u = UI[lang];
  return (
    <section className="sl-cta-final" aria-label={u.ctaH}>
      <h2 className="sl-cta-h sl-ff">{u.ctaH}</h2>
      <p className="sl-cta-sub">{text}</p>
      <div className="sl-cta-btns">
        <a href={WA(waMsg)} target="_blank" rel="noopener noreferrer" className="sl-btn-white">{u.waBtn}</a>
        <a href={MAPS} target="_blank" rel="noopener noreferrer" className="sl-btn-outline-white">📍 Google Maps</a>
      </div>
    </section>
  );
}

const linkChip: React.CSSProperties = { display: 'inline-block', padding: '.35rem .75rem', border: '1px solid rgba(201,169,110,.25)', borderRadius: 999, fontSize: '.78rem', color: 'rgba(255,255,255,.75)', margin: '0 .4rem .5rem 0' };

function otherLangLinks(lang: Lang, urlFor: (l: Lang) => string, only?: (l: Lang) => boolean) {
  const names: Record<Lang, string> = { tr: 'Türkçe', en: 'English', ru: 'Русский', de: 'Deutsch' };
  return (
    <section className="sl-sec" style={{ paddingTop: 0, paddingBottom: '1.5rem' }}>
      <div className="sl-ctr" style={{ maxWidth: 720 }}>
        <h2 style={{ fontSize: '.78rem', letterSpacing: '.12em', textTransform: 'uppercase', opacity: .55, marginBottom: '.9rem' }}>{UI[lang].otherLang}</h2>
        <div>
          {LANGS.filter((l) => l !== lang && (!only || only(l))).map((l) => (
            <a key={l} href={urlFor(l)} hrefLang={l} lang={l} style={linkChip}>{names[l]}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── BÖLGE SAYFASI ───────────────────────────────────────────
export function DistrictPage({ lang, d }: { lang: Lang; d: District }) {
  const u = UI[lang];
  const c = districtCopy(lang, d);
  const url = abs(districtUrl(lang, d));
  const idx = DISTRICTS.findIndex((x) => x.slug === d.slug);
  const matris = lang === 'tr' ? bolgeMatrisi(d.slug, d.name.tr, d.loc.tr) : bolgeMatrisiI18n(lang, d.slug, d.name[lang], d.loc[lang]);
  const faq = [...angleFaq(lang, SVC_WORD[lang](d.name[lang])), ...(lang === 'tr' ? [...districtFaq(lang, d), ...bolgeEkSss(d.slug, d.name.tr, d.loc.tr)] : [...districtFaq(lang, d), ...bolgeEkSssI18n(lang, d.slug, d.name[lang], d.loc[lang])])] as [string, string][];
  const angle = districtAngle(lang, d.name[lang], d.loc[lang]);
  const waMsg = {
    tr: `Merhaba, ${c.loc} terzi hizmeti almak istiyorum.`,
    en: `Hello, I need a tailor ${c.loc}.`,
    ru: `Здравствуйте, нужен портной ${c.loc}.`,
    de: `Hallo, ich brauche einen Schneider ${c.loc}.`,
  }[lang];
  // Hizmet kartları: bölgenin açısına göre öne çıkan 6 hizmet (diğerleri bağlantı olarak); her bölgede farklı seçki
  const procs = processesFor(d.slug, [faqFocus(lang, d)]);
  const featIds = new Set<string>([...procs.map((p) => Object.keys(PROC_OF_SERVICE).find((k) => PROC_OF_SERVICE[k] === p) ?? ''), ...pickN(`feat:${d.slug}:${lang}`, SERVICES.map((x) => x.id), 6)]);
  const featured = SERVICES.filter((x) => featIds.has(x.id)).slice(0, 6);
  const nearby = byPriority(DISTRICTS.filter((x) => x.slug !== d.slug && x.kind === d.kind && isIndexable(lang, x.slug))).slice(0, 8);
  const hotel = HOTEL_BASE[lang] && d.hotelSlug && OTEL_BOLGELERI.some((r) => r.slug === d.hotelSlug) ? `${HOTEL_BASE[lang]}/${d.hotelSlug}` : null;
  // "Yaptığımız işler": anahtar kelime listesi yerine gerçek hizmet sayfalarına 8 bağlantı
  // (5 temel hizmet + bölgeye göre dönen 3 hizmet; böylece tüm hizmet sayfaları iç bağlantı alır).
  const CORE_SVC = ['paca', 'fermuar', 'bel', 'elbise-tamir', 'ozel-dikim'];
  const restSvc = SERVICES.filter((s) => !CORE_SVC.includes(s.id));
  const popular = [
    ...CORE_SVC.map((id) => SERVICES.find((s) => s.id === id)).filter((s): s is Service => !!s),
    ...[0, 1, 2].map((k) => restSvc[(idx * 3 + k) % restSvc.length]),
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(lang, false),
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: c.title, description: c.desc, inLanguage: lang,
        isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': BUSINESS_ID },
        breadcrumb: { '@id': `${url}#breadcrumb` }, dateModified: lastMod(url, LAST_UPDATE),
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hero-h', '.sl-hero-desc'] },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: HUB_NAME[lang], item: abs(HUB_MAIN[lang]) },
          { '@type': 'ListItem', position: 2, name: d.name[lang], item: url },
        ],
      },
      {
        '@type': 'Service', '@id': `${url}#service`, provider: { '@id': BUSINESS_ID },
        serviceType: SERVICES.map((s) => s.name[lang]).slice(0, 8).join(', '),
        areaServed: { '@type': 'Place', name: `${d.name.en}, Antalya, Türkiye` },
        availableChannel: { '@type': 'ServiceChannel', serviceUrl: url, servicePhone: PHONE_TEL },
        hasOfferCatalog: {
          '@type': 'OfferCatalog', name: SVC_HUB_NAME[lang],
          itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name[lang], url: abs(serviceUrl(lang, s)) } })),
        },
      },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`,
        mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  // H1 varyantları: slug'a göre deterministik seçilir (sayfalar birbirinin kopyası olmasın).
  const hvRaw = [...d.slug].reduce((x, ch) => x + ch.charCodeAt(0), 0) % 4;
  // Uzak bölgelerde (Serik, Döşemealtı) "acil 1–2 saat" vaadi veren 3. varyant kullanılmaz.
  const hv = isFar(d.slug) && hvRaw === 2 ? 0 : hvRaw;
  const h1 = {
    tr: [
      (<>{d.name.tr} <span className="sl-accent">Terzi</span><br />Paça Kısaltma, Bel Daraltma, Fermuar Değişimi</>),
      (<>{d.loc.tr} <span className="sl-accent">Terzi Hizmeti</span><br />Pantolon paça, fermuar ve elbise tadilatı</>),
      (<>{d.loc.tr} <span className="sl-accent">Kıyafet Tadilatı</span><br />Acil işler 1–2 saatte, normal işler aynı gün</>),
      (<>{d.name.tr} İçin <span className="sl-accent">Terzi</span><br />Fotoğrafı WhatsApp'tan gönderin, fiyatı öğrenin</>),
    ],
    en: [
      (<>Tailor in <span className="sl-accent">{d.name.en}</span><br />Hemming, Waist Taking-in, Zipper Replacement</>),
      (<><span className="sl-accent">{d.name.en}</span> Tailor Service<br />Trouser hemming, zipper repair and dress alterations</>),
      (<>Clothing Alterations {d.loc.en}<br /><span className="sl-accent">Urgent jobs in 1–2 hours, normal jobs same day</span></>),
      (<>Your Tailor {d.loc.en}<br /><span className="sl-accent">Send a photo on WhatsApp and get a price</span></>),
    ],
    ru: [
      (<>Портной <span className="sl-accent">{d.name.ru}</span><br />Подшив брюк, ушивание в талии, замена молнии</>),
      (<>Услуги портного {d.loc.ru}<br /><span className="sl-accent">Подшив брюк, замена молний, переделка платьев</span></>),
      (<>Подгонка одежды {d.loc.ru}<br /><span className="sl-accent">Срочно — за 1–2 часа, обычно — в тот же день</span></>),
      (<>Ваш портной {d.loc.ru}<br /><span className="sl-accent">Пришлите фото в WhatsApp — назовём цену</span></>),
    ],
    de: [
      (<>Schneider <span className="sl-accent">{d.name.de}</span><br />Hose kürzen, Taille enger, Reißverschluss wechseln</>),
      (<>Schneiderservice {d.loc.de}<br /><span className="sl-accent">Hosen kürzen, Reißverschluss wechseln, Kleider ändern</span></>),
      (<>Kleidung ändern {d.loc.de}<br /><span className="sl-accent">Eilig in 1–2 Stunden, normal am selben Tag</span></>),
      (<>Ihr Schneider {d.loc.de}<br /><span className="sl-accent">Foto per WhatsApp senden und Preis erfahren</span></>),
    ],
  }[lang][hv];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <Shell lang={lang} waMsg={waMsg} footLinks={[
        { href: HUB_MAIN[lang], label: u.home.replace('← ', '') },
        { href: SERVICE_BASE[lang], label: u.all },
        { href: u.pricesHref, label: u.pricesLink },
      ]}>
        <Hero lang={lang} tag={`📍 ${d.name[lang]} · ${isFar(d.slug) ? FAR_TAG[lang] : !isFreeService(d.slug) ? SVC_FAR[lang] : SVC_NEAR[lang]} · ${u.hours}`} h1={h1}
          desc={`${districtLead(lang, d.loc[lang])} ${directAnswer(lang, d.slug, d.name[lang], d.loc[lang], d.kind === 'resort')}`} waMsg={waMsg} />
        <section className="sl-sec" style={{ paddingBottom: 0 }}>
          <div className="sl-ctr" style={{ maxWidth: 820 }}>
            <p style={{ fontSize: '.95rem', lineHeight: 1.8, color: 'rgba(255,255,255,.8)', margin: 0 }}>{districtAbout(lang, d)}</p>
          </div>
        </section>

        {!isFar(d.slug) && <TerziHizmetleriBolumu lang={lang} />}
        <AngleBlock a={angle} id="angle-h" />

        {DISTRICT_FACTS[d.slug] && (
          <section className="sl-sec" aria-labelledby="local-h" style={{ paddingBottom: '1rem' }}>
            <div className="sl-ctr" style={{ maxWidth: 820 }}>
              <h2 className="sl-sec-h sl-ff" id="local-h" style={{ textAlign: 'left' }}>{LOCAL_UI[lang].h(d.name[lang])}</h2>
              <p style={{ fontSize: '.92rem', lineHeight: 1.8, color: 'rgba(255,255,255,.78)', margin: '.6rem 0' }}><strong>{LOCAL_UI[lang].where}:</strong> {DISTRICT_FACTS[d.slug].where[lang]}</p>
              <p style={{ fontSize: '.92rem', lineHeight: 1.8, color: 'rgba(255,255,255,.78)', margin: '.6rem 0' }}><strong>{LOCAL_UI[lang].needs}:</strong> {DISTRICT_FACTS[d.slug].needs[lang]}</p>
              <p style={{ fontSize: '.8rem', color: 'rgba(255,255,255,.5)', margin: '.6rem 0 0' }}>{LOCAL_UI[lang].hub}</p>
            </div>
          </section>
        )}

        <section className="sl-sec" aria-labelledby="svc-h">
          <div className="sl-ctr">
            <div className="sl-sec-head">
              <span className="sl-eyebrow">{u.since} · {u.where}</span>
              <h2 className="sl-sec-h sl-ff" id="svc-h">{{
                tr: `${c.loc} Terzi Hizmetleri`, en: `Tailor Services ${c.loc}`, ru: `Услуги портного ${c.loc}`, de: `Schneider-Leistungen ${c.loc}`,
              }[lang]}</h2>
            </div>
            <div className="sl-price-grid">
              {featured.map((s) => (
                <a key={s.id} href={serviceUrl(lang, s)} className="sl-price-card" style={{ display: 'block' }}>
                  <div className="sl-price-head">
                    <span className="sl-price-icon" aria-hidden="true">{s.icon}</span>
                    <div><div className="sl-price-tr">{s.name[lang]}</div><div className="sl-price-kw">{query(lang, d, s)}</div></div>
                  </div>
                  <p className="sl-price-desc">{s.intro[lang]}</p>
                  <div style={{ fontSize: '.78rem', color: '#C9A96E', fontWeight: 700 }}>
                    {timeOf(lang, s)}{priceOf(lang, s) ? ` · ${priceOf(lang, s)}` : ''}
                  </div>
                </a>
              ))}
            </div>
            <div style={{ marginTop: '1.2rem' }}>
              {SERVICES.filter((s) => !featured.includes(s)).map((s) => (<a key={s.id} href={serviceUrl(lang, s)} style={linkChip}>{s.name[lang]}</a>))}
            </div>
            <p style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.5)', marginTop: '1.2rem', textAlign: 'center' }}>{u.photoPrice}</p>
          </div>
        </section>

        {matris && (
          <section className="sl-sec" aria-labelledby="mtx-h">
            <div className="sl-ctr" style={{ maxWidth: 820 }}>
              <div className="sl-sec-head"><h2 className="sl-sec-h sl-ff" id="mtx-h">{matris.title}</h2></div>
              <p style={{ fontSize: '.92rem', lineHeight: 1.75, color: 'rgba(255,255,255,.8)', margin: '0 0 1rem' }}>{matris.lead}</p>
              {matris.groups.map((g) => (
                <div key={g.id} style={{ marginBottom: '1.1rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 .3rem', color: '#C9A96E' }}>{g.heading}</h3>
                  <p style={{ fontSize: '.9rem', lineHeight: 1.75, color: 'rgba(255,255,255,.78)', margin: 0 }}>{g.text}</p>
                </div>
              ))}
              <p style={{ fontSize: '.85rem', color: 'rgba(255,255,255,.6)', marginTop: '.8rem' }}>{matris.price}</p>
            </div>
          </section>
        )}

        <section className="sl-sec" aria-labelledby="proc-h">
          <div className="sl-ctr" style={{ maxWidth: 820 }}>
            <div className="sl-sec-head"><h2 className="sl-sec-h sl-ff" id="proc-h">{PROC_H[lang](c.loc)}</h2></div>
            {procs.map((id) => (
              <div key={id} style={{ marginBottom: '1.1rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 .3rem', color: '#C9A96E' }}>{PROCESS[id][lang].h}</h3>
                <p style={{ fontSize: '.9rem', lineHeight: 1.75, color: 'rgba(255,255,255,.78)', margin: 0 }}>{PROCESS[id][lang].p}</p>
              </div>
            ))}
            <p style={{ fontSize: '.85rem', color: 'rgba(255,255,255,.6)', marginTop: '.8rem' }}>{DURATION[lang].all}</p>
          </div>
        </section>

        <section className="sl-sec" style={{ background: 'rgba(0,0,0,.12)' }} aria-labelledby="pop-h">
          <div className="sl-ctr" style={{ maxWidth: 820 }}>
            <div className="sl-sec-head"><h2 className="sl-sec-h sl-ff" id="pop-h">{u.popular} — {d.name[lang]}</h2></div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, columns: '2 260px', fontSize: '.84rem', lineHeight: 2, color: 'rgba(255,255,255,.7)' }}>
              {popular.map((s) => (<li key={s.id}><a href={serviceUrl(lang, s)} style={{ color: 'rgba(255,255,255,.85)' }}>✂️ {s.name[lang]}</a></li>))}
            </ul>
            {hotel && (<p style={{ marginTop: '1.2rem', fontSize: '.84rem' }}><a href={hotel} style={{ color: '#C9A96E', fontWeight: 700 }}>{u.hotelLink} →</a></p>)}
          </div>
        </section>

        <Faq lang={lang} items={faq} />
        <Cta lang={lang} waMsg={waMsg} text={u.photoPrice} />

        <section className="sl-sec" aria-labelledby="near-h" style={{ paddingBottom: '1.5rem' }}>
          <div className="sl-ctr" style={{ maxWidth: 820 }}>
            <h2 id="near-h" style={{ fontSize: '.78rem', letterSpacing: '.12em', textTransform: 'uppercase', opacity: .55, marginBottom: '.9rem' }}>{u.nearby}</h2>
            <div>
              {nearby.map((x) => (<a key={x.slug} href={districtUrl(lang, x)} style={linkChip}>{x.name[lang]}</a>))}
              {d.slug === 'konyaalti' && MAHALLE_PAGES.map((m) => (<a key={m.href} href={m.href} style={linkChip}>{m.name[lang]}</a>))}
            </div>
            {(() => { const tz = tzDistrictLink(lang, d); return tz ? (<p style={{ marginTop: '1rem', fontSize: '.9rem' }}><a href={tz.href} hrefLang={lang} style={{ textDecoration: 'underline' }}>{tz.label}</a></p>) : null; })()}
          </div>
        </section>
        <YakinTerziBlok lang={lang} />
        <ReviewsBlock lang={lang} />
        {otherLangLinks(lang, (l) => districtUrl(l, d), (l) => isIndexable(l, d.slug))}
      </Shell>
    </>
  );
}

// ── HİZMET SAYFASI ──────────────────────────────────────────
// Hizmete göre örnek görseller (yapay zekâ ile üretilmiş; 'örnek görsel' etiketli)
const HIZMET_GORSEL: Record<string, GorselAnahtar[]> = {
  paca: ['yun-pantolon-metre', 'keten-pantolon-katli'], kot: ['yun-pantolon-metre', 'keten-pantolon-katli'],
  fermuar: ['polar-yelek', 'kadin-trenckot-atolye'],
  'elbise-dikim': ['abiye-elbise-atolye', 'keten-blazer-atolye', 'manken-bej-ceket'], 'ozel-dikim': ['abiye-elbise-atolye', 'keten-blazer-atolye', 'manken-bej-ceket'],
  'elbise-tamir': ['abiye-elbise-atolye', 'abiye-askida'], 'gece-kiyafeti': ['abiye-elbise-atolye', 'abiye-askida'], 'gelinlik-abiye': ['abiye-askida', 'abiye-elbise-atolye'],
  takim: ['erkek-takim-olcu', 'manken-palto-takim'], ceket: ['erkek-takim-olcu', 'manken-bej-ceket'], mont: ['erkek-palto-atolye', 'palto-yaka-detay', 'kadin-trenckot-atolye'],
  abiye: ['abiye-elbise-atolye', 'abiye-askida', 'manken-bej-ceket'], pantolon: ['yun-pantolon-metre', 'keten-pantolon-katli'], kol: ['erkek-takim-olcu', 'beyaz-gomlek-katli', 'palto-yaka-detay'],
  gomlek: ['beyaz-gomlek-katli', 'erkek-gomlek-atolye'], tisort: ['sweatshirt-katli'], etek: ['pilili-etek'],
  'kiyafet-tamiri': ['erkek-takim-olcu', 'beyaz-gomlek-katli', 'pilili-etek'], beden: ['erkek-takim-olcu', 'beyaz-gomlek-katli', 'pilili-etek'],
};

const HIZMET_KONU: Record<string, 'paca' | 'fermuar' | 'gelinlik' | 'hizmet'> = { paca: 'paca', kot: 'paca', pantolon: 'paca', abiye: 'gelinlik', fermuar: 'fermuar', 'gelinlik-abiye': 'gelinlik', 'elbise-dikim': 'gelinlik', 'elbise-tamir': 'gelinlik', 'gece-kiyafeti': 'gelinlik' };

export function ServicePage({ lang, s }: { lang: Lang; s: Service }) {
  const u = UI[lang];
  const c = serviceCopy(lang, s);
  const url = abs(serviceUrl(lang, s));
  const nmLow = lang === 'en' ? s.name.en.toLowerCase() : lang === 'tr' ? s.name.tr.toLocaleLowerCase('tr-TR') : s.name[lang];
  // Perde otel odasıyla ilgili değil: otel sorusu (2. soru) perde sayfasında gösterilmez
  const af = angleFaq(lang, nmLow);
  const rich = lang === 'tr'
    ? (RICH[s.id] ? { ...RICH[s.id], label: 'Kısa cevap:', eyebrow: 'Süreç', stepsH: `${s.name.tr} Nasıl İlerler?`, cur: 'TRY' as const } as RichL : undefined)
    : (RICH_I18N as Record<string, Record<string, RichL>>)[lang]?.[s.id];
  const faq = [...(s.id === 'perde' ? af.slice(0, 1) : af), ...serviceFaq(lang, s), ...(rich ? rich.faq : [])] as [string, string][];
  const price = priceOf(lang, s);
  const waMsg = {
    tr: `Merhaba, ${s.name.tr.toLowerCase()} için fiyat ve süre öğrenmek istiyorum.`,
    en: `Hello, I would like a price and timing for: ${s.name.en}.`,
    ru: `Здравствуйте, хочу узнать цену и срок: ${s.name.ru}.`,
    de: `Hallo, ich möchte Preis und Dauer erfahren: ${s.name.de}.`,
  }[lang];
  const related = SERVICES.filter((x) => x.id !== s.id).slice(0, 6);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(lang, false),
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: c.title, description: c.desc, inLanguage: lang,
        isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': BUSINESS_ID },
        breadcrumb: { '@id': `${url}#breadcrumb` }, dateModified: lastMod(url, LAST_UPDATE),
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hero-h', '.sl-hero-desc'] },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: `${SITE}/terzi` },
          { '@type': 'ListItem', position: 2, name: SVC_HUB_NAME[lang], item: abs(SERVICE_BASE[lang]) },
          { '@type': 'ListItem', position: 3, name: s.name[lang], item: url },
        ],
      },
      {
        '@type': 'Service', '@id': `${url}#service`, name: s.name[lang], description: s.intro[lang], serviceType: s.name[lang],
        provider: { '@id': BUSINESS_ID },
        areaServed: DISTRICTS.map((d) => ({ '@type': 'Place', name: `${d.name.en}, Antalya` })),
        ...(lang === 'tr' ? (s.priceFrom ? { offers: { '@type': 'Offer', priceCurrency: 'TRY', price: String(s.priceFrom), priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'TRY', minPrice: String(s.priceFrom) } } } : {}) : (EUR_FROM[s.id] ? { offers: { '@type': 'Offer', priceCurrency: 'EUR', price: String(EUR_FROM[s.id]), priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'EUR', minPrice: String(EUR_FROM[s.id]) } } } : {})),
      },
      ...(rich ? [{
        '@type': 'HowTo', '@id': `${url}#howto`, name: rich.stepsH, inLanguage: lang,
        step: rich.steps.map(([n, t]) => ({ '@type': 'HowToStep', name: n, text: t })),
      }] : []),
      {
        '@type': 'FAQPage', '@id': `${url}#faq`,
        mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
  if (rich) {
    const svc = (jsonLd['@graph'] as Record<string, unknown>[]).find((n) => n['@id'] === `${url}#service`);
    if (svc) svc.offers = {
      '@type': 'AggregateOffer', priceCurrency: rich.cur, lowPrice: String(Math.min(...rich.offers.map((o) => o[1]))), offerCount: rich.offers.length,
      offers: rich.offers.map(([n, p]) => ({ '@type': 'Offer', name: n, price: String(p), priceCurrency: rich.cur, priceValidUntil: '2027-12-31' })),
    };
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <Shell lang={lang} waMsg={waMsg} footLinks={[
        { href: HUB_MAIN[lang], label: u.home.replace('← ', '') },
        { href: SERVICE_BASE[lang], label: u.all },
        { href: u.pricesHref, label: u.pricesLink },
      ]}>
        {/* swaphubs: turist/otel açısı (lib/turist-acisi.ts); terzihizmeti aynı hizmeti fiyat/hizmet açısıyla anlatır */}
        <Hero lang={lang} tag={`${s.icon} ${u.free} · ${u.hours}`} h1={<>{s.name[lang]}<br /><span className="sl-accent">{HOTEL_H1[lang]}</span></>}
          desc={`${TOURIST_LEAD[s.id]?.[lang] ?? s.intro[lang]} ${timeOf(lang, s)}.`} waMsg={waMsg} />

        <AngleBlock a={serviceAngleFor(lang, s.name[lang], s.id === 'perde' ? { tr: ['Perdenin', 'Perdeyi', 'perde'] } : undefined)} id="angle-h" />

        <section className="sl-sec" aria-labelledby="det-h">
          <div className="sl-ctr" style={{ maxWidth: 720 }}>
            <div className="sl-sec-head"><span className="sl-eyebrow">{u.since}</span><h2 className="sl-sec-h sl-ff" id="det-h">{s.name[lang]}</h2></div>
            {TOURIST_LEAD[s.id] && <p style={{ fontSize: '.92rem', lineHeight: 1.75, color: 'rgba(255,255,255,.82)', margin: '0 0 1rem' }}>{s.intro[lang]}</p>}
            <div className="sl-howto-list">
              <div className="sl-howto-item"><div className="sl-howto-t">{u.time}</div><div className="sl-howto-d">{timeOf(lang, s)}</div></div>
              {lang === 'tr' && s.rows?.tr?.map(([k, v]) => (<div className="sl-howto-item" key={k}><div className="sl-howto-t">{k}</div><div className="sl-howto-d">{v}</div></div>))}
              {price && (<div className="sl-howto-item"><div className="sl-howto-t">{u.price}</div><div className="sl-howto-d">{price}</div></div>)}
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '1.4rem 0 .3rem', color: '#C9A96E' }}>{PROCESS[PROC_OF_SERVICE[s.id] ?? 'kiyafet-tamiri'][lang].h}</h3>
            <p style={{ fontSize: '.9rem', lineHeight: 1.75, color: 'rgba(255,255,255,.78)', margin: 0 }}>{PROCESS[PROC_OF_SERVICE[s.id] ?? 'kiyafet-tamiri'][lang].p}</p>
            {s.extra && (<p style={{ marginTop: '1.2rem', fontSize: '.84rem' }}><a href={s.extra.href} style={{ color: '#C9A96E', fontWeight: 700 }}>{s.extra.label[lang]} →</a></p>)}
          </div>
        </section>


        {rich && (
          <section className="sl-sec" aria-labelledby="steps-h">
            <div className="sl-ctr" style={{ maxWidth: 720 }}>
              <p className="sl-hero-desc" style={{ marginBottom: '1.2rem' }}><strong>{rich.label}</strong> {rich.short}</p>
              <div className="sl-sec-head"><span className="sl-eyebrow">{rich.eyebrow}</span><h2 className="sl-sec-h sl-ff" id="steps-h">{rich.stepsH}</h2></div>
              <div className="sl-howto-list">
                {rich.steps.map(([k, v]) => (<div className="sl-howto-item" key={k}><div className="sl-howto-t">{k}</div><div className="sl-howto-d">{v}</div></div>))}
              </div>
            </div>
          </section>
        )}

        <section className="sl-sec" aria-labelledby="areas-h">
          <div className="sl-ctr" style={{ maxWidth: 900 }}>
            <div className="sl-sec-head"><h2 className="sl-sec-h sl-ff" id="areas-h">{u.districts}</h2></div>
            <div>
              {byPriority(DISTRICTS).map((d) => (<a key={d.slug} href={districtUrl(lang, d)} style={linkChip} title={query(lang, d, s)}>{d.name[lang]}</a>))}
              {MAHALLE_PAGES.map((m) => (<a key={m.href} href={m.href} style={linkChip}>{m.name[lang]}</a>))}
            </div>
          </div>
        </section>

        {HIZMET_GORSEL[s.id] && <OrnekGorselSeridi konu={HIZMET_KONU[s.id] || 'hizmet'} lang={lang} anahtarlar={[...HIZMET_GORSEL[s.id]].reverse()} sayfaUrl={url} base={SITE} />}

        {['fermuar', 'abiye', 'gelinlik-abiye', 'mont'].includes(s.id) && <KargoFermuarKutusu lang={lang} />}
        {s.time === 'repair' && !['fermuar', 'abiye', 'gelinlik-abiye', 'mont'].includes(s.id) && <KargoKisaNot lang={lang} job={s.name[lang]} />}

        {lang === 'ru' && s.id === 'elbise-tamir' && <IcerikEk id="ru-elbise" />}
        <Faq lang={lang} items={faq} />
        <Cta lang={lang} waMsg={waMsg} text={u.photoPrice} />

        <section className="sl-sec" aria-labelledby="rel-h" style={{ paddingBottom: '1.5rem' }}>
          <div className="sl-ctr" style={{ maxWidth: 820 }}>
            <h2 id="rel-h" style={{ fontSize: '.78rem', letterSpacing: '.12em', textTransform: 'uppercase', opacity: .55, marginBottom: '.9rem' }}>{u.related}</h2>
            <div>{[...related].reverse().map((x) => (<a key={x.id} href={serviceUrl(lang, x)} style={linkChip}>{x.name[lang]}</a>))}</div>
            {lang === 'tr' && DETAY_SAYFA[s.id] && (<p style={{ marginTop: '1rem', fontSize: '.92rem' }}>Ayrıntılı sayfa: <a href={DETAY_SAYFA[s.id].href} style={{ textDecoration: 'underline' }}>{DETAY_SAYFA[s.id].ad}</a></p>)}
          </div>
        </section>
        <ReviewsBlock lang={lang} />
        {otherLangLinks(lang, (l) => serviceUrl(l, s))}
      </Shell>
    </>
  );
}

// ── HİZMETLER ANA SAYFASI (4 dilde hub) ─────────────────────
export function HubPage({ lang }: { lang: Lang }) {
  const u = UI[lang];
  const url = abs(SERVICE_BASE[lang]);
  const title = (hubMetadata(lang).title as { absolute: string }).absolute;
  const desc = hubMetadata(lang).description as string;
  const waMsg = { tr: 'Merhaba, terzi hizmetleri hakkında bilgi almak istiyorum.', en: 'Hello, I would like information about your tailor services.', ru: 'Здравствуйте, хочу узнать об услугах портного.', de: 'Hallo, ich möchte Informationen zu Ihren Schneider-Leistungen.' }[lang];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(lang),
      {
        '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: title, description: desc, inLanguage: lang,
        isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': BUSINESS_ID }, dateModified: lastMod(url, LAST_UPDATE),
        mainEntity: { '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name[lang], url: abs(serviceUrl(lang, s)) })) },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: `${SITE}/terzi` },
          { '@type': 'ListItem', position: 2, name: SVC_HUB_NAME[lang], item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <Shell lang={lang} waMsg={waMsg} footLinks={[
        { href: HUB_MAIN[lang], label: u.home.replace('← ', '') },
        { href: u.pricesHref, label: u.pricesLink },
      ]}>
        <Hero lang={lang} tag={`📍 ${u.where}`} h1={<>{SVC_HUB_NAME[lang]}<br /><span className="sl-accent">Antalya</span></>} desc={desc} waMsg={waMsg} />
        <AngleBlock a={hubAngle(lang)} id="angle-h" />
        <section className="sl-sec" aria-labelledby="all-h">
          <div className="sl-ctr">
            <div className="sl-sec-head"><h2 className="sl-sec-h sl-ff" id="all-h">{u.svcWord}</h2></div>
            <div className="sl-price-grid">
              {[...SERVICES].reverse().map((s) => (
                <a key={s.id} href={serviceUrl(lang, s)} className="sl-price-card" style={{ display: 'block' }}>
                  <div className="sl-price-head"><span className="sl-price-icon" aria-hidden="true">{s.icon}</span><div className="sl-price-tr">{s.name[lang]}</div></div>
                  <div style={{ fontSize: '.78rem', color: '#C9A96E', fontWeight: 700 }}>{TIME_TEXT[s.time][lang] === timeOf(lang, s) ? TIME_TEXT[s.time][lang] : timeOf(lang, s)}</div>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="sl-sec" style={{ background: 'rgba(0,0,0,.12)' }} aria-labelledby="dist-h">
          <div className="sl-ctr" style={{ maxWidth: 900 }}>
            <div className="sl-sec-head"><h2 className="sl-sec-h sl-ff" id="dist-h">{u.districts}</h2></div>
            <div>
              {byPriority(DISTRICTS).map((d) => (<a key={d.slug} href={districtUrl(lang, d)} style={linkChip}>{d.name[lang]}</a>))}
              {MAHALLE_PAGES.map((m) => (<a key={m.href} href={m.href} style={linkChip}>{m.name[lang]}</a>))}
            </div>
            <p style={{ marginTop: '1rem', fontSize: '.9rem' }}><a href={`${TZ_SITE}${TZ_HUB[lang]}`} hrefLang={lang} style={{ textDecoration: 'underline' }}>{tzHubLabel[lang]}</a></p>
          </div>
        </section>
        <Cta lang={lang} waMsg={waMsg} text={u.photoPrice} />
        {otherLangLinks(lang, (l) => SERVICE_BASE[l])}
        <ReviewsBlock lang={lang} />
      </Shell>
    </>
  );
}


// ── Mevcut Türkçe bölge sayfalarına eklenen anahtar kelime / hizmet bloğu ──
export function KeywordBlock({ slug }: { slug: string }) {
  const d = DISTRICTS.find((x) => x.slug === slug);
  if (!d) return null;
  const lang: Lang = 'tr';
  return (
    <section className="sl-root" style={{ minHeight: 0, paddingBottom: 0 }} aria-labelledby="kw-h">
      <div className="sl-sec"><div className="sl-ctr" style={{ maxWidth: 900 }}>
        <h2 id="kw-h" className="sl-sec-h sl-ff" style={{ fontSize: '1.4rem' }}>{d.name.tr} — terzi hizmetleri</h2>
        <p className="sl-sec-sub" style={{ margin: '.6rem 0 1.2rem' }}>
          {DURATION.tr.all} Gelinlik ve abiye tadilatı fotoğrafa veya işin detayına göre fiyatlanır; süre işin durumuna göre belirlenir. {serviceRuleFor('tr', d.slug)}; her gün 08:00–23:00.
        </p>
        <div style={{ marginTop: '1rem' }}>
          {SERVICES.map((s) => (<a key={s.id} href={serviceUrl(lang, s)} style={linkChip}>{s.name.tr}</a>))}
        </div>
        <div style={{ marginTop: '.6rem' }}>
          {/* DÜZELTME: `as Lang[]` yerine `as const` — böylece l yalnızca 'en' | 'ru' | 'de' olur
              ve aşağıdaki { en, ru, de }[l] indekslemesi 'tr' anahtarı yüzünden hata vermez. */}
          {(['en', 'ru', 'de'] as const).map((l) => (<a key={l} href={districtUrl(l, d)} hrefLang={l} lang={l} style={linkChip}>{{ en: 'English', ru: 'Русский', de: 'Deutsch' }[l]}</a>))}
        </div>
      </div></div>
    </section>
  );
}
