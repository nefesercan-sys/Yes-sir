// ============================================================
// swaphubs.com — lib/seo-data.ts
// Bölge × hizmet arama sorguları için TEK veri kaynağı (TR/EN/RU/DE).
// Kurallar:
//  - Sadece doğrulanmış bilgi: tek atölye (Hurma, Konyaaltı), 2006'dan beri, her gün 08:00–23:00,
//    eve ve otele ücretsiz servis her bölgede (lib/business.ts);
//    süreler: normal tamir/tadilat aynı gün, acil 1–2 saat, özel dikim modele/adede göre (lib/business.ts DURATION).
//  - Mesafe/dakika, puan, müşteri sayısı, sahte vaat YOK.
//  - Yeni bölge/hizmet eklemek için sadece bu dosyaya satır ekle; sayfalar, sitemap ve iç linkler otomatik oluşur.
// ============================================================

import { eurFromText } from '@/lib/fg-meta';
import { KONYAALTI_MAHALLELERI, MURATPASA_MAHALLELERI, ANTALYA_ILCELERI } from '@/lib/turkiye-lokasyonlar';
import { SITE_URL, BUSINESS_ID as B_ID, PHONE_DISPLAY, PHONE_E164, MAPS_URL, FREE_SERVICE_SLUGS as FREE_SLUGS, isFreeService as isFree, PRICE_FROM, DURATION } from '@/lib/business';

export type Lang = 'tr' | 'en' | 'ru' | 'de';
export const LANGS: Lang[] = ['tr', 'en', 'ru', 'de'];
type L4<T = string> = Record<Lang, T>;

// İşletme sabitleri lib/business.ts'ten gelir (tek kaynak); burada yalnızca geriye dönük adlarla yeniden dışa aktarılır.
export const SITE = SITE_URL;
export const BUSINESS_ID = B_ID;
export const PHONE = PHONE_DISPLAY;
export const PHONE_TEL = PHONE_E164;
export const MAPS = MAPS_URL;
export const LAST_UPDATE = '2026-11-10';

// ── BÖLGE STRATEJİSİ (tek ayar noktası) ─────────────────────
// TR_NEAR_SLUGS yalnızca METİN tonu ve sıralama için kullanılır (yakın mahalle / uzak bölge anlatımı).
// İşletme sahibinin kararı (Ekim 2026): terzilik/tekstil sayfalarının HİÇBİRİ noindex yapılmaz; tüm dillerde tüm bölgeler aramaya açıktır.
export const TR_NEAR_SLUGS = ['konyaalti', 'hurma', 'liman', 'gursu', 'uluc', 'altinkum', 'ogretmenevleri', 'arapsuyu', 'siteler', 'uncali', 'sarisu', 'meltem', 'muratpasa', 'fener', 'sirinyali', 'toros'];
/** EV adresine alım-teslim listesi (tek kaynak: lib/business.ts). Otellere servis her bölgede yapılır (ücretsiz denmez). */
export const FREE_SERVICE_SLUGS: readonly string[] = FREE_SLUGS;
export const isFreeService = (slug: string): boolean => isFree(slug);
export const isTrNear = (slug: string): boolean => TR_NEAR_SLUGS.includes(slug);
/** Bu dil + bölge sayfası aramaya açık mı? Sahibin kararıyla tüm terzi bölge sayfaları açık. */
export const isIndexable = (_lang: Lang, _slug: string): boolean => true;
/** Atölyeye uzak bölge mi (yalnız metin tonu için; indexleme kararı DEĞİL). */
export const isOuterSlug = (slug: string): boolean => !isTrNear(slug);

// ── URL şeması ──────────────────────────────────────────────
export const DISTRICT_BASE: L4 = {
  tr: '/terzi/bolge', en: '/en/tailor-antalya', ru: '/ru/portnoy-antalya', de: '/de/schneider-antalya',
};
export const SERVICE_BASE: L4 = {
  tr: '/terzi/hizmet', en: '/en/tailor-services', ru: '/ru/uslugi-portnogo', de: '/de/schneider-leistungen',
};
export const HUB_MAIN: L4 = {
  tr: '/terzi', en: '/online-tailor-service', ru: '/ru/atelie-antalya', de: '/de/online-schneiderservice-antalya',
};
export const HOTEL_BASE: L4 = {
  tr: '', en: '/en/hotel-tailor-antalya', ru: '/ru/vyezdnoy-portnoy-antalya', de: '/de/schneider-service-hotel-antalya',
};

// ── Bölgeler ────────────────────────────────────────────────
export type Kind = 'central' | 'resort' | 'outer';
export interface District {
  slug: string;
  kind: Kind;
  name: L4;
  loc: L4;            // "…'da" gibi yer-durum kalıbı (TR: ek dahil, RU: önek dahil, EN/DE: "in X")
  alias: string[];    // ASCII/yazım varyantları (anahtar kelime)
  hotelSlug?: string; // OTEL_BOLGELERI'nde karşılığı varsa
}

export const DISTRICTS: District[] = [
  { slug: 'muratpasa', kind: 'central', name: { tr: 'Muratpaşa', en: 'Muratpaşa', ru: 'Муратпаша', de: 'Muratpaşa' },
    loc: { tr: "Muratpaşa'da", en: 'in Muratpaşa', ru: 'в Муратпаше', de: 'in Muratpaşa' }, alias: ['Muratpasa'] },
  { slug: 'konyaalti', kind: 'central', name: { tr: 'Konyaaltı', en: 'Konyaaltı', ru: 'Коньяалты', de: 'Konyaaltı' },
    loc: { tr: "Konyaaltı'nda", en: 'in Konyaaltı', ru: 'в Коньяалты', de: 'in Konyaaltı' }, alias: ['Konyaalti', 'Konyaalti Antalya'] },
  { slug: 'hurma', kind: 'central', name: { tr: 'Hurma', en: 'Hurma', ru: 'Хурма', de: 'Hurma' },
    loc: { tr: "Hurma'da", en: 'in Hurma', ru: 'в Хурме', de: 'in Hurma' }, alias: ['Hurma Konyaaltı', 'Hurma Mahallesi'] },
  { slug: 'liman', kind: 'central', name: { tr: 'Liman', en: 'Liman', ru: 'Лиман', de: 'Liman' },
    loc: { tr: "Liman'da", en: 'in Liman', ru: 'в Лимане', de: 'in Liman' }, alias: ['Liman Mahallesi', 'Liman Konyaaltı'] },
  { slug: 'gursu', kind: 'central', name: { tr: 'Gürsu', en: 'Gürsu', ru: 'Гюрсу', de: 'Gürsu' },
    loc: { tr: "Gürsu'da", en: 'in Gürsu', ru: 'в Гюрсу', de: 'in Gürsu' }, alias: ['Gursu', 'Gürsu Mahallesi'] },
  { slug: 'uncali', kind: 'central', name: { tr: 'Uncalı', en: 'Uncalı', ru: 'Унджалы', de: 'Uncalı' },
    loc: { tr: "Uncalı'da", en: 'in Uncalı', ru: 'в Унджалы', de: 'in Uncalı' }, alias: ['Uncali', 'Uncalı Mahallesi'] },
  { slug: 'sarisu', kind: 'central', name: { tr: 'Sarısu', en: 'Sarısu', ru: 'Сарысу', de: 'Sarısu' },
    loc: { tr: "Sarısu'da", en: 'in Sarısu', ru: 'в Сарысу', de: 'in Sarısu' }, alias: ['Sarisu', 'Sarısu Mahallesi'] },
  { slug: 'meltem', kind: 'central', name: { tr: 'Meltem', en: 'Meltem', ru: 'Мельтем', de: 'Meltem' },
    loc: { tr: "Meltem'de", en: 'in Meltem', ru: 'в Мельтеме', de: 'in Meltem' }, alias: [] },
  { slug: 'fener', kind: 'central', name: { tr: 'Fener', en: 'Fener', ru: 'Фенер', de: 'Fener' },
    loc: { tr: "Fener'de", en: 'in Fener', ru: 'в Фенере', de: 'in Fener' }, alias: ['Fener Mahallesi'] },
  { slug: 'sirinyali', kind: 'central', name: { tr: 'Şirinyalı', en: 'Şirinyalı', ru: 'Ширинъялы', de: 'Şirinyalı' },
    loc: { tr: "Şirinyalı'da", en: 'in Şirinyalı', ru: 'в Ширинъялы', de: 'in Şirinyalı' }, alias: ['Sirinyali', 'Şirinyali'] },
  { slug: 'lara', kind: 'resort', hotelSlug: 'lara', name: { tr: 'Lara', en: 'Lara', ru: 'Лара', de: 'Lara' },
    loc: { tr: "Lara'da", en: 'in Lara', ru: 'в Ларе', de: 'in Lara' }, alias: ['Lara Plajı'] },
  { slug: 'guzeloba', kind: 'resort', hotelSlug: 'guzeloba', name: { tr: 'Güzeloba', en: 'Güzeloba', ru: 'Гюзельоба', de: 'Güzeloba' },
    loc: { tr: "Güzeloba'da", en: 'in Güzeloba', ru: 'в Гюзельобе', de: 'in Güzeloba' }, alias: ['Guzeloba', 'Güzel Oba'] },
  { slug: 'kundu', kind: 'resort', name: { tr: 'Kundu', en: 'Kundu', ru: 'Кунду', de: 'Kundu' },
    loc: { tr: "Kundu'da", en: 'in Kundu', ru: 'в Кунду', de: 'in Kundu' }, alias: [] },
  { slug: 'arapsuyu', kind: 'central', name: { tr: 'Arapsuyu', en: 'Arapsuyu', ru: 'Арапсую', de: 'Arapsuyu' },
    loc: { tr: "Arapsuyu'nda", en: 'in Arapsuyu', ru: 'в Арапсую', de: 'in Arapsuyu' }, alias: [] },
  { slug: 'toros', kind: 'central', name: { tr: 'Toros Mahallesi', en: 'Toros', ru: 'Торос', de: 'Toros' },
    loc: { tr: "Toros Mahallesi'nde", en: 'in Toros', ru: 'в районе Торос', de: 'in Toros' }, alias: ['Toros Mahallesi Konyaaltı'] },
  { slug: 'ogretmenevleri', kind: 'central', name: { tr: 'Öğretmenevleri', en: 'Öğretmenevleri', ru: 'Огретменевлери', de: 'Öğretmenevleri' },
    loc: { tr: "Öğretmenevleri'nde", en: 'in Öğretmenevleri', ru: 'в Огретменевлери', de: 'in Öğretmenevleri' }, alias: ['Ogretmenevleri'] },
  { slug: 'kepez', kind: 'central', name: { tr: 'Kepez', en: 'Kepez', ru: 'Кепез', de: 'Kepez' },
    loc: { tr: "Kepez'de", en: 'in Kepez', ru: 'в Кепезе', de: 'in Kepez' }, alias: [] },
  { slug: 'aksu', kind: 'outer', name: { tr: 'Aksu', en: 'Aksu', ru: 'Аксу', de: 'Aksu' },
    loc: { tr: "Aksu'da", en: 'in Aksu', ru: 'в Аксу', de: 'in Aksu' }, alias: [] },
  { slug: 'dosemealti', kind: 'outer', name: { tr: 'Döşemealtı', en: 'Döşemealtı', ru: 'Дёшемеалты', de: 'Döşemealtı' },
    loc: { tr: "Döşemealtı'nda", en: 'in Döşemealtı', ru: 'в Дёшемеалты', de: 'in Döşemealtı' }, alias: ['Dosemealti'] },
  { slug: 'belek', kind: 'resort', hotelSlug: 'belek', name: { tr: 'Belek', en: 'Belek', ru: 'Белек', de: 'Belek' },
    loc: { tr: "Belek'te", en: 'in Belek', ru: 'в Белеке', de: 'in Belek' }, alias: [] },
  { slug: 'side', kind: 'resort', hotelSlug: 'side', name: { tr: 'Side', en: 'Side', ru: 'Сиде', de: 'Side' },
    loc: { tr: "Side'de", en: 'in Side', ru: 'в Сиде', de: 'in Side' }, alias: ['Manavgat Side'] },
  { slug: 'manavgat', kind: 'outer', name: { tr: 'Manavgat', en: 'Manavgat', ru: 'Манавгат', de: 'Manavgat' },
    loc: { tr: "Manavgat'ta", en: 'in Manavgat', ru: 'в Манавгате', de: 'in Manavgat' }, alias: ['Manavgat Side'] },
  { slug: 'serik', kind: 'outer', name: { tr: 'Serik', en: 'Serik', ru: 'Серик', de: 'Serik' },
    loc: { tr: "Serik'te", en: 'in Serik', ru: 'в Серике', de: 'in Serik' }, alias: ['Serik Belek'] },
  { slug: 'kemer', kind: 'resort', hotelSlug: 'kemer', name: { tr: 'Kemer', en: 'Kemer', ru: 'Кемер', de: 'Kemer' },
    loc: { tr: "Kemer'de", en: 'in Kemer', ru: 'в Кемере', de: 'in Kemer' }, alias: [] },
  { slug: 'beldibi', kind: 'resort', name: { tr: 'Beldibi', en: 'Beldibi', ru: 'Бельдиби', de: 'Beldibi' },
    loc: { tr: "Beldibi'nde", en: 'in Beldibi', ru: 'в Бельдиби', de: 'in Beldibi' }, alias: [] },
  { slug: 'goynuk', kind: 'resort', name: { tr: 'Göynük', en: 'Göynük', ru: 'Гёйнюк', de: 'Göynük' },
    loc: { tr: "Göynük'te", en: 'in Göynük', ru: 'в Гёйнюке', de: 'in Göynük' }, alias: ['Goynuk'] },
  { slug: 'uluc', kind: 'central', name: { tr: 'Uluç', en: 'Uluç', ru: 'Улуч', de: 'Uluç' },
    loc: { tr: "Uluç'ta", en: 'in Uluç', ru: 'в Улуче', de: 'in Uluç' }, alias: ['Uluc', 'Uluç Konyaaltı'] },
  { slug: 'siteler', kind: 'central', name: { tr: 'Siteler', en: 'Siteler', ru: 'Ситлер', de: 'Siteler' },
    loc: { tr: "Siteler'de", en: 'in Siteler', ru: 'в Ситлере', de: 'in Siteler' }, alias: ['Siteler Antalya', 'Siteler Konyaaltı'] },
  { slug: 'altinkum', kind: 'central', name: { tr: 'Altınkum', en: 'Altınkum', ru: 'Алтынкум', de: 'Altınkum' },
    loc: { tr: "Altınkum'da", en: 'in Altınkum', ru: 'в Алтынкуме', de: 'in Altınkum' }, alias: ['Altinkum', 'Altınkum Konyaaltı', 'Altinkum Antalya'] },
];

// Zaten kendi sayfası olan Konyaaltı mahalleleri (yalnızca iç link için)
// Eski tek tek mahalle linkleri artık DISTRICTS içinde (hurma, liman, gursu, uncali, sarisu); tekrar link çıkmasın diye boş.
export const MAHALLE_PAGES: { href: string; name: L4 }[] = [];

// ── Hizmetler ───────────────────────────────────────────────
/** repair: normal tamir/tadilat aynı gün, acil 1–2 saat · custom: özel dikim, süre modele/adede göre · mixed: dikim + tadilat */
export type TimeKey = 'repair' | 'custom' | 'mixed';
export interface Service {
  id: string;
  icon: string;
  slug: L4;
  name: L4;
  q: L4;              // "{loc} {q}" şeklinde sorgu üretmek için ad öbeği
  intro: L4;
  vars: L4<string[]>; // aynı niyetin farklı yazılışları (başlık/açıklama/anahtar kelime)
  time: TimeKey;
  priceFrom?: number; // ₺ — yalnızca sitede zaten yayınlanan başlangıç fiyatları
  priceText?: L4;     // fiyat birden fazla kaleme bölünüyorsa serbest metin
  timeText?: L4;      // süre için özel metin (varsa time yerine; terzihizmeti ile aynı)
  extra?: { href: string; label: L4 };
  /** true: SSS'ye yanık/delik/yırtık sorusu eklenir (yalnızca giysi onarımı yapılan hizmetler). */
  damage?: boolean;
  /** Hizmet sayfasında ek satırlar (Türkçe): [iş, not]; yalnızca bilinen fiyatlar yazılır. */
  rows?: { tr?: [string, string][] };
}

export const SERVICES: Service[] = [
  {
    id: 'paca', icon: '📏', time: 'repair', priceFrom: PRICE_FROM.paca,
    slug: { tr: 'pantolon-paca-kisaltma', en: 'trouser-hemming', ru: 'podshiv-bryuk', de: 'hosen-kuerzen' },
    name: { tr: 'Pantolon Paça Kısaltma', en: 'Trouser Hemming', ru: 'Подшив брюк', de: 'Hosen kürzen' },
    q: { tr: 'paça kısaltma', en: 'trouser hemming', ru: 'подшив брюк', de: 'Hosen kürzen' },
    intro: {
      tr: 'Kumaş pantolon, takım pantolonu ve etek paçasını boyunuza göre kısaltıyoruz. Ölçü sizin üzerinizde alınır, dikiş temiz ve düzgün biter.',
      en: 'We shorten the hems of dress trousers, suit trousers and skirts to your exact length. The length is marked on you and the stitching is finished cleanly.',
      ru: 'Укорачиваем низ классических брюк, брюк от костюма и юбок точно по вашему росту. Длину отмечаем прямо на вас, шов выполняем аккуратно.',
      de: 'Wir kürzen Anzughosen, Stoffhosen und Röcke exakt auf Ihre Länge. Die Länge wird direkt am Körper abgesteckt und sauber genäht.',
    },
    vars: {
      tr: ['pantolon paça kısaltma', 'etek boy kısaltma', 'etek kısaltma', 'etek daraltma', 'paça kısaltma terzi', 'kumaş pantolon boy kısaltma', 'pantolon boyu kısaltma', 'paça tadilatı', 'yakınımdaki terzi paça kısaltma', 'acil paça kısaltma'],
      en: ['trouser hemming', 'skirt hemming', 'shorten skirt', 'shorten trousers', 'pants hemming near me', 'trouser length alteration', 'hem pants tailor', 'urgent trouser hemming'],
      ru: ['подшить брюки', 'укоротить юбку', 'подшить юбку', 'укоротить брюки', 'подшив брюк срочно', 'ателье подшить брюки рядом', 'укорочение брюк', 'подшив низа брюк'],
      de: ['Hose kürzen', 'Rock kürzen', 'Rock enger machen', 'Hosen kürzen lassen', 'Hosensaum kürzen', 'Änderungsschneiderei Hose kürzen', 'Hose kürzen in der Nähe', 'Hosenlänge ändern'],
    },
  },
  {
    id: 'kot', icon: '👖', time: 'repair', priceFrom: PRICE_FROM.paca,
    slug: { tr: 'kot-pantolon-paca-kisaltma', en: 'jeans-hemming', ru: 'podshiv-dzhinsov', de: 'jeans-kuerzen' },
    name: { tr: 'Kot Pantolon Daraltma ve Kısaltma', en: 'Jeans Hemming & Taking In', ru: 'Подшив и ушивание джинсов', de: 'Jeans kürzen und enger machen' },
    q: { tr: 'kot pantolon kısaltma', en: 'jeans hemming', ru: 'подшив джинсов', de: 'Jeans kürzen' },
    intro: {
      tr: 'Kot pantolon paça kısaltma, orijinal paça yapımı ve bel/bacak daraltmayı kalın kot kumaşa uygun makine ve iplikle yapıyoruz. Kot ceket, kot mont, kot etek ve kot şortta da kısaltma ve daraltma yapılır; kot ceket ve mont ₺400’den, diğer kot işleri ₺200’den başlar.',
      en: 'We hem and taper jeans (including hemming with the original hem kept) and take in the waist, using machines and thread suited to heavy denim. We also shorten and take in denim jackets, denim coats, denim skirts and denim shorts; denim work starts from ₺200 (≈€4).',
      ru: 'Подшиваем и сужаем джинсы (в том числе с сохранением оригинального низа) и ушиваем в поясе на машине и нитками, подходящими для плотного денима. Также укорачиваем и ушиваем джинсовые куртки, пальто, юбки и шорты; работы с джинсой — от ₺200 (≈4 €).',
      de: 'Wir kürzen und verengen Jeans (auch mit Original-Saum) und machen den Bund enger, mit Maschinen und Garn für dicken Denim. Auch Jeansjacken, Jeansmäntel, Jeansröcke und Jeansshorts werden gekürzt und enger gemacht; Jeansarbeiten ab ₺200 (≈4 €).',
    },
    vars: {
      tr: ['kot pantolon paça kısaltma', 'kot pantolon daraltma', 'kot pantolon kısaltma', 'kot paçası kısaltma', 'jean paça kısaltma terzi', 'kot bel daraltma'],
      en: ['jeans hemming', 'shorten jeans', 'taper jeans tailor', 'jeans length alteration', 'jeans alteration near me', 'take in jeans waist', 'original hem jeans', 'denim jacket shortening', 'denim skirt hemming'],
      ru: ['подшить джинсы', 'укоротить джинсы', 'ушить джинсы', 'подшив джинсов с сохранением низа', 'ателье джинсы подшить', 'ушивание джинсов в талии'],
      de: ['Jeans kürzen', 'Jeans enger machen', 'Jeans kürzen lassen', 'Jeans Bund enger machen', 'Jeans Änderung Schneider', 'Jeans Hosenbein enger'],
    },
  },
  {
    id: 'bel', icon: '🪡', time: 'repair', priceFrom: PRICE_FROM.bel,
    slug: { tr: 'bel-daraltma', en: 'waist-taking-in', ru: 'ushivanie-v-talii', de: 'taille-enger-machen' },
    name: { tr: 'Bel Daraltma ve Genişletme', en: 'Waist Taking-in & Letting-out', ru: 'Ушивание и расширение в талии', de: 'Taille enger und weiter machen' },
    q: { tr: 'bel daraltma', en: 'waist alteration', ru: 'ушивание в талии', de: 'Taille enger machen' },
    intro: {
      tr: 'Pantolon, etek, elbise ve ceketin belini bedeninize göre daraltıyor veya genişletiyoruz. Prova ile ölçü birlikte belirlenir; kıyafet bedeninize oturur.',
      en: 'We take in or let out the waist of trousers, skirts, dresses and jackets to fit your body. The fit is set together with you at a fitting.',
      ru: 'Ушиваем или расширяем талию брюк, юбок, платьев и пиджаков по вашей фигуре. Посадку определяем вместе с вами на примерке.',
      de: 'Wir machen die Taille von Hosen, Röcken, Kleidern und Sakkos enger oder weiter, passend zu Ihrer Figur. Die Passform legen wir gemeinsam bei der Anprobe fest.',
    },
    vars: {
      tr: ['bel daraltma', 'pantolon bel daraltma', 'elbise bel daraltma', 'bel genişletme terzi', 'beden küçültme terzi', 'kıyafet daraltma', 'etek bel daraltma'],
      en: ['waist alteration', 'take in waist', 'take in trousers waist', 'dress taking in', 'clothes too big alteration', 'let out waist tailor'],
      ru: ['ушить в талии', 'ушить брюки', 'ушить платье', 'ателье ушить одежду', 'расширить в талии', 'уменьшить размер одежды'],
      de: ['Taille enger machen', 'Hose enger machen', 'Kleid enger machen', 'Kleidung enger machen lassen', 'Bund weiter machen', 'Änderungsschneiderei Taille'],
    },
  },
  {
    id: 'fermuar', icon: '🔧', time: 'repair', priceFrom: PRICE_FROM.fermuar,
    slug: { tr: 'fermuar-degisimi-tamiri', en: 'zipper-repair-replacement', ru: 'zamena-molnii', de: 'reissverschluss-wechseln' },
    name: { tr: 'Fermuar Değişimi ve Tamiri', en: 'Zipper Repair & Replacement', ru: 'Замена и ремонт молнии', de: 'Reißverschluss wechseln und reparieren' },
    q: { tr: 'fermuar değişimi', en: 'zipper replacement', ru: 'замена молнии', de: 'Reißverschluss wechseln' },
    intro: {
      tr: 'Pantolon, etek, elbise, mont, çanta ve ceket fermuarını değiştiriyor veya tamir ediyoruz. Kıyafetin kumaşına ve renge uygun fermuar seçilir.',
      en: 'We replace or repair zippers on trousers, skirts, dresses, coats, jackets and bags. The zipper is matched to the fabric and colour of the garment.',
      ru: 'Меняем и ремонтируем молнии на брюках, юбках, платьях, куртках, пальто и сумках. Молнию подбираем по ткани и цвету изделия.',
      de: 'Wir wechseln oder reparieren Reißverschlüsse an Hosen, Röcken, Kleidern, Jacken, Mänteln und Taschen. Der Reißverschluss wird passend zu Stoff und Farbe gewählt.',
    },
    vars: {
      tr: ['fermuar değişimi', 'fermuar tamiri', 'fermuar değiştirme terzi', 'pantolon fermuar tamiri', 'mont fermuar değişimi', 'elbise fermuarı değişimi', 'çanta fermuar tamiri'],
      en: ['zipper repair', 'zipper replacement', 'replace zipper tailor', 'trouser zipper repair', 'jacket zipper replacement', 'dress zipper repair near me'],
      ru: ['замена молнии', 'ремонт молнии', 'заменить молнию на куртке', 'замена молнии на брюках', 'ремонт молнии на платье', 'ателье замена молнии'],
      de: ['Reißverschluss wechseln', 'Reißverschluss reparieren', 'Reißverschluss Jacke wechseln', 'Reißverschluss Hose reparieren', 'Reißverschluss Kleid wechseln', 'Reißverschluss Reparatur Schneider'],
    },
  },
  {
    id: 'elbise-dikim', icon: '👗', time: 'custom', 
    slug: { tr: 'elbise-dikimi', en: 'custom-dress-making', ru: 'poshiv-platya', de: 'kleid-naehen-lassen' },
    name: { tr: 'Elbise Dikimi (Ölçüye Göre)', en: 'Custom Dress Making', ru: 'Пошив платьев на заказ', de: 'Kleid nach Maß nähen' },
    q: { tr: 'elbise dikimi', en: 'custom dress making', ru: 'пошив платья', de: 'Kleid nähen lassen' },
    intro: {
      tr: 'Beden ölçünüze göre elbise dikimi yapıyoruz: günlük elbise, keten elbise, gece kıyafeti ve abiye. Model, kumaş ve ölçü birlikte belirlenir.',
      en: 'We make dresses to your measurements: everyday dresses, linen dresses, evening wear and formal gowns. Style, fabric and size are decided together with you.',
      ru: 'Шьём платья по вашим меркам: повседневные, льняные, вечерние и коктейльные. Модель, ткань и размер выбираем вместе с вами.',
      de: 'Wir nähen Kleider nach Ihren Maßen: Alltagskleider, Leinenkleider, Abendmode und festliche Roben. Schnitt, Stoff und Größe legen wir gemeinsam fest.',
    },
    extra: { href: '/dogal-keten-pamuk-giyim', label: { tr: 'Doğal keten ve pamuk giyim', en: 'Natural linen & cotton clothing (Turkish)', ru: 'Одежда из льна и хлопка (тур.)', de: 'Leinen- und Baumwollkleidung (türk.)' } },
    vars: {
      tr: ['elbise dikimi', 'ölçüye göre elbise dikimi', 'elbise diktirme', 'keten elbise dikimi', 'gece kıyafeti dikimi', 'bayan kıyafet dikimi', 'bay bayan kıyafet dikimi'],
      en: ['custom dress making', 'dress made to measure', 'get a dress sewn', 'linen dress tailor', 'evening dress tailor', 'women clothing tailor'],
      ru: ['пошив платья на заказ', 'пошив платья по меркам', 'заказать платье в ателье', 'пошив льняного платья', 'пошив вечернего платья', 'ателье женской одежды'],
      de: ['Kleid nach Maß', 'Kleid nähen lassen', 'Maßschneiderei Kleid', 'Leinenkleid nähen lassen', 'Abendkleid nähen lassen', 'Damenschneiderei'],
    },
  },
  {
    id: 'ozel-dikim', icon: '✂️', time: 'custom',
    slug: { tr: 'ozel-dikim-antalya', en: 'custom-tailoring-made-to-measure', ru: 'poshiv-na-zakaz', de: 'massanfertigung-schneider' },
    name: { tr: 'Özel Dikim (Ölçüye Göre)', en: 'Custom Tailoring (Made to Measure)', ru: 'Индивидуальный пошив на заказ', de: 'Maßanfertigung (Schneider nach Maß)' },
    q: { tr: 'özel dikim', en: 'custom tailoring', ru: 'индивидуальный пошив', de: 'Maßanfertigung' },
    intro: {
      tr: 'Ölçünüze göre özel dikim: elbise, gömlek, pantolon, etek ve diğer giysiler. Model, kumaş ve ölçü birlikte belirlenir; süre ve fiyat işe göre WhatsApp\'tan netleşir.',
      en: 'Custom tailoring made to your measurements: dresses, shirts, trousers, skirts and other garments. Style, fabric and size are decided together; timing and price are confirmed on WhatsApp.',
      ru: 'Индивидуальный пошив по вашим меркам: платья, рубашки, брюки, юбки и другая одежда. Модель, ткань и размер выбираем вместе; срок и цену уточняем в WhatsApp.',
      de: 'Maßanfertigung nach Ihren Maßen: Kleider, Hemden, Hosen, Röcke und weitere Kleidung. Schnitt, Stoff und Größe legen wir gemeinsam fest; Dauer und Preis klären wir per WhatsApp.',
    },
    vars: {
      tr: ['özel dikim', 'özel dikim terzi', 'ölçüye göre dikim', 'ısmarlama dikim', 'özel terzi', 'kıyafet diktirme'],
      en: ['custom tailoring', 'made to measure clothing', 'bespoke tailor', 'custom clothing tailor', 'get clothes made'],
      ru: ['индивидуальный пошив', 'пошив одежды на заказ', 'пошив по меркам', 'ателье пошив одежды', 'заказать пошив одежды'],
      de: ['Maßanfertigung', 'Schneider nach Maß', 'Kleidung nähen lassen', 'Maßschneiderei', 'Änderungsschneiderei und Maßanfertigung'],
    },
  },
  {
    id: 'elbise-tamir', icon: '🧵', time: 'repair',
    damage: true,
    rows: { tr: [['Elbise boyu kısaltma', '₺200\'den'], ['Elbise daraltma', '₺200\'den'], ['Askı ve kol ayarı', 'Fotoğrafa göre'], ['Yırtık ve sökük dikimi', 'Fotoğrafa göre'], ['Yanık ve delik tamiri', 'Fotoğrafa göre']]},
    slug: { tr: 'elbise-tamiri-tadilati', en: 'dress-repair-alteration', ru: 'remont-i-pereshiv-platya', de: 'kleid-aendern-reparieren' },
    name: { tr: 'Elbise Tamiri ve Tadilatı', en: 'Dress Hemming & Alteration', ru: 'Подшив и подгонка платьев', de: 'Kleider kürzen und ändern' },
    q: { tr: 'elbise tamiri ve tadilatı', en: 'dress hemming and alterations', ru: 'подшить и ушить платье', de: 'Kleid kürzen und ändern' },
    intro: {
      tr: 'Elbise daraltma, kısaltma, askı ve kol ayarı, sökük dikimi ve onarım işlerini yapıyoruz. Gündelik elbiseden özel gün elbisesine kadar her kıyafet için ölçü provayla alınır.',
      en: 'We take in, shorten and repair dresses, adjust straps and sleeves, and fix seams. Everything from everyday dresses to special-occasion outfits is fitted on you.',
      ru: 'Ушиваем и укорачиваем платья, подгоняем бретели и рукава, исправляем швы и ремонтируем. От повседневных платьев до нарядных, с примеркой на вас.',
      de: 'Wir machen Kleider enger, kürzen sie, passen Träger und Ärmel an und reparieren Nähte. Vom Alltagskleid bis zum festlichen Outfit wird alles anprobiert.',
    },
    vars: {
      tr: ['tamir tadilat', 'söküğü dikme', 'yırtık tamiri', 'kıyafet tamiri', 'bay bayan tamir tadilat', 'elbise tamiri', 'elbise tadilatı', 'elbise daraltma', 'elbise kısaltma', 'elbise tamiri terzi', 'kıyafet tadilatı', 'her türlü kıyafet tadilatı'],
      en: ['clothing repair', 'mend torn clothes', 'sewing repair men and women', 'dress alteration', 'dress repair', 'dress tailor near me', 'shorten dress', 'take in dress', 'hem a dress', 'dress alterations for holiday', 'clothing alterations'],
      ru: ['ремонт и переделка одежды', 'зашить дырку на одежде', 'зашить порванную одежду', 'ремонт одежды мужской и женской', 'переделка платья', 'ремонт платья', 'ушить платье', 'укоротить платье', 'ателье по ремонту одежды', 'подгонка платья по фигуре'],
      de: ['Kleidung ändern lassen', 'Kleidung reparieren', 'Riss nähen lassen', 'Loch flicken Schneider', 'Kleid ändern', 'Kleid reparieren', 'Kleid kürzen', 'Kleid enger machen', 'Änderungsschneiderei Kleid', 'Kleidung ändern lassen'],
    },
  },
  {
    id: 'gelinlik-abiye', icon: '👰', time: 'repair',
    // Sahip kararı: gelinlikte süre işin kapsamına göre (terzihizmeti ile aynı metin)
    timeText: {
      tr: 'Abiye tadilatı aynı gün teslim edilir; gelinlikte süre işlemin kapsamına göre WhatsApp\'ta netleştirilir',
      en: 'Evening dress alterations are ready the same day; for wedding dresses the time depends on the work and is confirmed on WhatsApp',
      ru: 'Вечерние платья готовы в тот же день; для свадебных платьев срок зависит от объёма работы и уточняется в WhatsApp',
      de: 'Abendkleid-Änderungen sind am selben Tag fertig; beim Brautkleid hängt die Dauer vom Umfang ab und wird per WhatsApp geklärt',
    },
    slug: { tr: 'gelinlik-abiye-tadilati', en: 'wedding-evening-dress-alteration', ru: 'podgonka-svadebnogo-vechernego-platya', de: 'brautkleid-abendkleid-aendern' },
    name: { tr: 'Abiye ve Gelinlik Tadilatı', en: 'Evening & Wedding Dress Alteration', ru: 'Подгонка вечерних и свадебных платьев', de: 'Abendkleid und Brautkleid ändern' },
    q: { tr: 'abiye ve gelinlik tadilatı', en: 'evening dress alteration', ru: 'подгонка вечернего платья', de: 'Abendkleid ändern' },
    priceText: {
      tr: `Abiye ve gelinlik tadilatı fotoğrafa veya işin detayına göre fiyatlanır.`,
      en: `Evening dress and wedding dress alterations; the price is confirmed on WhatsApp from a photo.`,
      ru: `Подгонка вечерних и свадебных платьев; цена уточняется в WhatsApp по фото.`,
      de: `Abendkleid- und Brautkleid-Änderung; der Preis wird per WhatsApp anhand eines Fotos bestätigt.`,
    },
    intro: {
      tr: 'Gelinlik ve abiyede daraltma, boy ayarı, korse ve askı düzenlemesi gibi hassas işleri provalı olarak yapıyoruz. Otelde konaklayan gelinler ve davetliler için servis mümkündür.',
      en: 'We handle delicate work on wedding and evening gowns — taking in, hem length, corset and strap adjustments — with fittings. Service to hotels is available for brides and guests staying in Antalya.',
      ru: 'Выполняем деликатные работы на свадебных и вечерних платьях — ушивание, длина, корсет и бретели — с примерками. Для невест и гостей, остановившихся в отеле, возможен выезд.',
      de: 'Wir führen empfindliche Arbeiten an Braut- und Abendkleidern aus — Enger machen, Saumlänge, Korsett und Träger — mit Anprobe. Für Bräute und Gäste im Hotel ist ein Service möglich.',
    },
    vars: {
      tr: ['gelinlik tadilatı', 'gelinlik daraltma', 'abiye tadilatı', 'abiye elbise daraltma', 'gece elbisesi tadilat', 'abiye tamiri', 'gelinlik boy ayarı'],
      en: ['wedding dress alteration', 'bridal gown alterations', 'evening gown alteration', 'prom dress alteration', 'formal dress tailor', 'wedding dress tailor near me'],
      ru: ['подгонка свадебного платья', 'ушить свадебное платье', 'переделка вечернего платья', 'ателье свадебные платья', 'подгонка вечернего платья', 'ушить вечернее платье'],
      de: ['Brautkleid ändern', 'Brautkleid enger machen', 'Abendkleid ändern', 'Abendkleid kürzen', 'Brautkleid Änderungsschneiderei', 'Festliches Kleid ändern'],
    },
  },
  {
    id: 'abiye', icon: '👗', time: 'repair', priceText: {
      tr: 'Abiye tadilatı fotoğrafa veya işin detayına göre fiyatlanır.', en: 'Evening dress alterations; the price is confirmed on WhatsApp from a photo.',
      ru: 'Подгонка вечерних платьев; цена уточняется в WhatsApp по фото.', de: 'Abendkleid-Änderung; der Preis wird per WhatsApp anhand eines Fotos bestätigt.',
    },
    slug: { tr: 'abiye-tadilati-gece-kiyafetleri', en: 'evening-dress-alteration-formal-wear', ru: 'podgonka-vechernih-platev-narjadov', de: 'abendkleid-festmode-aendern' },
    name: { tr: 'Abiye Tadilatı, Gece Kıyafetleri ve Özel Kıyafetler', en: 'Evening Dress, Formal & Special-Occasion Wear Alteration', ru: 'Подгонка вечерних платьев и нарядов для особых случаев', de: 'Abendkleid, Festmode und besondere Kleidung ändern' },
    q: { tr: 'abiye tadilatı', en: 'evening dress alteration', ru: 'подгонка вечернего платья', de: 'Abendkleid ändern' },
    intro: {
      tr: 'Abiye, gece kıyafeti ve özel gün kıyafetlerinde daraltma, genişletme, boy kısaltma, askı, fermuar ayarı yaparız; ölçü kıyafet üzerinizdeyken alınır, gerekirse prova yapılır. Normal işte aynı gün, acil işte 1–2 saatte teslim edilir.',
      en: 'For evening dresses, formal wear and special-occasion outfits we take in, let out, shorten, adjust straps and zippers; we measure while you wear the garment and do a fitting when needed. Normal jobs are ready the same day, urgent ones in 1–2 hours.',
      ru: 'Вечерние платья, нарядная одежда и наряды для особых случаев: ушиваем, расширяем, укорачиваем, подгоняем бретели и молнии; мерки снимаем, пока вещь на вас, при необходимости делаем примерку. Обычные работы готовы в тот же день, срочные — за 1–2 часа.',
      de: 'Bei Abendkleidern, Festmode und Kleidung für besondere Anlässe machen wir enger oder weiter, kürzen, passen Träger und Reißverschluss an; wir messen am getragenen Kleidungsstück und machen bei Bedarf eine Anprobe. Normale Arbeiten sind am selben Tag fertig, eilige in 1–2 Stunden.',
    },
    extra: { href: '/terzi/bayan-terzi-antalya', label: { tr: 'Gelinlik tadilatı sayfası', en: 'Wedding dress page (Turkish)', ru: 'Страница о свадебных платьях (тур.)', de: 'Brautkleid-Seite (türkisch)' } },
    vars: {
      tr: ['abiye tadilatı', 'abiye elbise daraltma', 'abiye boy kısaltma', 'gece kıyafeti tadilatı', 'gece elbisesi daraltma', 'özel gün kıyafeti tadilatı', 'abiye tamiri', 'abiye elbise tadilat terzi'],
      en: ['evening dress alteration', 'evening gown tailor', 'formal dress alteration', 'special occasion dress alteration', 'shorten evening dress', 'take in evening dress', 'cocktail dress alteration'],
      ru: ['подгонка вечернего платья', 'ушить вечернее платье', 'укоротить вечернее платье', 'нарядное платье подгонка', 'ателье вечерние платья', 'переделка вечернего платья'],
      de: ['Abendkleid ändern', 'Abendkleid enger machen', 'Abendkleid kürzen', 'Festliches Kleid ändern', 'Cocktailkleid ändern', 'Festmode Änderungsschneiderei'],
    },
  },
  {
    id: 'pantolon', icon: '👖', time: 'repair', priceText: {
      tr: 'Paça kısaltma ve bel daraltma ₺200\'den başlar.', en: 'Price by photo on WhatsApp.', ru: 'Цена по фото в WhatsApp.', de: 'Preis per Foto über WhatsApp.',
    },
    damage: true,
    rows: { tr: [['Paça kısaltma (pantolon ve kot)', '₺200\'den'], ['Bel ve paça daraltma, pens', '₺200\'den'], ['Pantolon boyu kısaltma', '₺200\'den'], ['Fermuar değişimi', '₺300\'den'], ['Yırtık ve sökük dikimi', 'Fotoğrafa göre'], ['Yanık ve delik tamiri', 'Fotoğrafa göre']]},
    slug: { tr: 'pantolon-tadilati', en: 'trouser-alteration', ru: 'podgonka-bryuk', de: 'hose-aendern' },
    name: { tr: 'Pantolon Tadilatı', en: 'Trouser Alteration', ru: 'Подгонка брюк', de: 'Hosen ändern' },
    q: { tr: 'pantolon tadilatı', en: 'trouser alteration', ru: 'подгонка брюк', de: 'Hose ändern' },
    intro: {
      tr: 'Kumaş pantolon, takım pantolonu ve kotta paça kısaltma, bel daraltma ve genişletme, dar kesim (daraltma), fermuar değişimi ve söküklerin tamiri yapılır. Pantolon ayakta, giyeceğiniz ayakkabıyla denenir; normal işte aynı gün, acil işte 1–2 saatte teslim edilir.',
      en: 'For dress trousers, suit trousers and jeans: hemming, taking in or letting out the waist, slimming the legs, zipper replacement and mending seams. Trousers are tried on standing, with the shoes you will wear; normal jobs are ready the same day, urgent ones in 1–2 hours.',
      ru: 'Классические, костюмные брюки и джинсы: подшив, ушивание и расширение в поясе, сужение штанин, замена молнии и ремонт швов. Брюки примеряют стоя, в обуви, с которой вы их будете носить; обычные работы готовы в тот же день, срочные — за 1–2 часа.',
      de: 'Stoffhosen, Anzughosen und Jeans: Kürzen, Bund enger oder weiter machen, Beine schmaler machen, Reißverschluss wechseln und Nähte reparieren. Die Hose wird im Stehen mit den Schuhen anprobiert, die Sie tragen werden; normale Arbeiten sind am selben Tag fertig, eilige in 1–2 Stunden.',
    },
    extra: { href: '/terzi/paca-kisaltma-antalya', label: { tr: 'Paça kısaltma sayfası', en: 'Hemming page (Turkish)', ru: 'Страница о подшиве брюк (тур.)', de: 'Seite zum Kürzen (türkisch)' } },
    vars: {
      tr: ['pantolon tadilatı', 'pantolon daraltma', 'pantolon paça kısaltma', 'pantolon bel daraltma', 'pantolon bel genişletme', 'kumaş pantolon tadilatı', 'takım pantolon tadilatı', 'pantolon fermuar değişimi'],
      en: ['trouser alteration', 'pants alteration', 'taper trousers', 'take in trousers', 'trouser waist alteration', 'suit trousers alteration', 'pants tailor near me'],
      ru: ['подгонка брюк', 'ушить брюки', 'сузить брюки', 'ушить брюки в поясе', 'подгонка костюмных брюк', 'ателье брюки'],
      de: ['Hose ändern', 'Hose enger machen', 'Hose Bund enger machen', 'Hose schmaler machen', 'Anzughose ändern', 'Hose Änderung Schneider'],
    },
  },
  {
    id: 'kol', icon: '🧥', time: 'repair', priceText: {
      tr: 'Kol boyu kısaltma fiyatı kıyafete göre belirlenir; fotoğrafı WhatsApp\'tan gönderin.', en: 'Price by photo on WhatsApp.', ru: 'Цена по фото в WhatsApp.', de: 'Preis per Foto über WhatsApp.',
    },
    slug: { tr: 'kol-boyu-kisaltma', en: 'sleeve-shortening', ru: 'ukorochenie-rukavov', de: 'aermel-kuerzen' },
    name: { tr: 'Kol Boyu Kısaltma', en: 'Sleeve Shortening', ru: 'Укорочение рукавов', de: 'Ärmel kürzen' },
    q: { tr: 'kol boyu kısaltma', en: 'sleeve shortening', ru: 'укорочение рукавов', de: 'Ärmel kürzen' },
    intro: {
      tr: 'Ceket, mont, palto, gömlek, kazak ve elbisede kol boyu kısaltma yapılır. Kol boyu, giysi üzerinizdeyken ve kolunuz doğal duruşundayken işaretlenir. Kol boyu kısaltma ücreti kıyafete göre belirlenir. Normal işte aynı gün, acil işte 1–2 saatte teslim edilir.',
      en: 'Sleeves are shortened on jackets, coats, shirts, sweaters and dresses. The length is marked while you wear the garment with your arm in a natural position. Normal jobs are ready the same day, urgent ones in 1–2 hours.',
      ru: 'Рукава укорачиваем у пиджаков, курток, пальто, рубашек, свитеров и платьев. Длину отмечают, пока вещь на вас и рука в естественном положении. Обычные работы готовы в тот же день, срочные — за 1–2 часа.',
      de: 'Ärmel werden bei Sakkos, Jacken, Mänteln, Hemden, Pullovern und Kleidern gekürzt. Die Länge wird am getragenen Kleidungsstück bei natürlicher Armhaltung markiert. Normale Arbeiten sind am selben Tag fertig, eilige in 1–2 Stunden.',
    },
    extra: { href: '/terzi', label: { tr: 'Antalya terzi sayfası', en: 'Antalya tailor page (Turkish)', ru: 'Страница портного в Анталье (тур.)', de: 'Schneider-Seite Antalya (türkisch)' } },
    vars: {
      tr: ['kol boyu kısaltma', 'kol kısaltma', 'ceket kol kısaltma', 'mont kol kısaltma', 'gömlek kol kısaltma', 'palto kol kısaltma', 'kazak kol kısaltma', 'kol boyu ayarlama'],
      en: ['sleeve shortening', 'shorten sleeves', 'jacket sleeve shortening', 'coat sleeve shortening', 'shirt sleeve shortening', 'sleeve length alteration', 'shorten jacket sleeves near me', 'overcoat sleeve shortening'],
      ru: ['укорочение рукавов', 'укоротить рукава', 'укоротить рукава пиджака', 'укоротить рукава куртки', 'укоротить рукава рубашки', 'подгонка длины рукава', 'укоротить рукава пальто', 'укоротить рукава рядом'],
      de: ['Ärmel kürzen', 'Ärmellänge ändern', 'Sakko Ärmel kürzen', 'Mantel Ärmel kürzen', 'Hemd Ärmel kürzen', 'Ärmel kürzen Schneider', 'Jacke Ärmel kürzen', 'Ärmel kürzen in der Nähe'],
    },
  },
  {
    id: 'ceket', icon: '🧥', time: 'repair',
    damage: true,
    rows: { tr: [['Kol kısaltma', '₺400\'den'], ['Boy kısaltma', '₺400\'den'], ['Ceket daraltma ve beden ayarı', '₺400\'den'], ['Astar yenileme ve onarımı', 'Fotoğrafa göre'], ['Fermuar değişimi', '₺300\'den'], ['Yanık, delik ve yırtık tamiri', 'Fotoğrafa göre']]},
    slug: { tr: 'ceket-tamiri-tadilati', en: 'jacket-repair-alteration', ru: 'remont-i-podgonka-kurtki', de: 'jacke-reparieren-aendern' },
    name: { tr: 'Ceket Tamiri ve Tadilatı', en: 'Jacket Repair & Alteration', ru: 'Ремонт и подгонка пиджака и куртки', de: 'Jacke reparieren und ändern' },
    q: { tr: 'ceket tamiri ve tadilatı', en: 'jacket repair and alteration', ru: 'ремонт и подгонка пиджака', de: 'Jacke reparieren und ändern' },
    intro: {
      tr: 'Bay ve bayan ceketlerde daraltma, kol ve boy kısaltma, astar yenileme, fermuar değişimi ve yırtık, sökük, yanık, delik tamiri yapılır. Ceket üzerinizdeyken prova alınır, WhatsApp\'tan fotoğrafını gönderirseniz fiyat söylenir.',
      en: 'Men\'s and women\'s jackets: taking in, sleeve and length shortening, new lining, zipper replacement, and repair of tears, open seams, burns and holes. Fitted on you; send a photo on WhatsApp for a price.',
      ru: 'Мужские и женские пиджаки и куртки: ушивание, укорочение рукавов и длины, новая подкладка, замена молнии, ремонт разрывов, распоротых швов, прожогов и дыр. Примерка на вас; пришлите фото в WhatsApp, назовём цену.',
      de: 'Herren- und Damenjacken: enger machen, Ärmel und Länge kürzen, neues Futter, Reißverschluss wechseln sowie Risse, offene Nähte, Brandlöcher und Löcher reparieren. Anprobe am Körper; Foto per WhatsApp senden, wir nennen den Preis.',
    },
    vars: {
      tr: ['ceket tamiri', 'ceket tadilatı', 'ceket daraltma', 'ceket kol kısaltma', 'ceket boy kısaltma', 'ceket astarı', 'bay bayan ceket tadilatı'],
      en: ['jacket repair', 'jacket alteration', 'take in jacket', 'shorten jacket sleeves', 'new jacket lining', 'jacket tailor near me'],
      ru: ['ремонт пиджака', 'подгонка пиджака', 'ушить пиджак', 'укоротить рукава пиджака', 'замена подкладки пиджака', 'ателье пиджаки'],
      de: ['Jacke reparieren', 'Sakko ändern', 'Jacke enger machen', 'Jackenärmel kürzen', 'Jackenfutter erneuern', 'Jacke Änderung Schneider'],
    },
  },
  {
    id: 'takim', icon: '🤵', time: 'repair',
    damage: true,
    rows: { tr: [['Ceket kol kısaltma', '₺400\'den'], ['Ceket boy kısaltma', '₺400\'den'], ['Ceket daraltma ve beden ayarı', '₺400\'den'], ['Pantolon paça kısaltma', '₺200\'den'], ['Yırtık, sökük ve astar onarımı', 'Fotoğrafa göre'], ['Yanık ve delik tamiri', 'Fotoğrafa göre']]},
    slug: { tr: 'takim-elbise-ceket-tadilati', en: 'suit-jacket-alteration', ru: 'podgonka-kostyuma-pidzhaka', de: 'anzug-sakko-aendern' },
    name: { tr: 'Takım Elbise ve Ceket Tadilatı', en: 'Suit & Jacket Alteration', ru: 'Подгонка костюма и пиджака', de: 'Anzug und Sakko ändern' },
    q: { tr: 'takım elbise tadilatı', en: 'suit alteration', ru: 'подгонка костюма', de: 'Anzug ändern' },
    intro: {
      tr: 'Takım elbise ve ceket daraltma, kısaltma, kol boyu ve omuz düzeltme işlerini yapıyoruz. Pantolon ve ceket birlikte ölçülür, bay ve bayan modeller için uygulanır.',
      en: 'We take in and shorten suits, jackets and vests and adjust sleeve length and shoulders. Jacket and trousers are fitted together, for men\'s and women\'s cuts.',
      ru: 'Ушиваем и укорачиваем костюмы, пиджаки и жилеты, подгоняем длину рукава и плечи. Пиджак и брюки примеряем вместе, для мужских и женских моделей.',
      de: 'Wir machen Anzüge, Sakkos und Westen enger, kürzen sie und passen Ärmellänge und Schultern an. Sakko und Hose werden zusammen anprobiert, für Herren und Damen.',
    },
    vars: {
      tr: ['takım elbise tadilatı', 'ceket daraltma', 'ceket kısaltma', 'ceket kol kısaltma', 'takım elbise daraltma', 'blazer ceket tadilat', 'bay bayan ceket tadilatı'],
      en: ['suit alteration', 'jacket alteration', 'tailor suit near me', 'take in jacket', 'shorten jacket sleeves', 'blazer alteration', 'vest alteration', 'waistcoat alteration', 'take in vest', 'men and women jacket alteration'],
      ru: ['подгонка костюма', 'ушить пиджак', 'укоротить рукава пиджака', 'ателье мужские костюмы', 'переделка пиджака', 'ушить костюм', 'ушить жилет', 'подгонка жилета', 'ателье рядом пиджак'],
      de: ['Anzug ändern', 'Sakko ändern', 'Sakko enger machen', 'Sakkoärmel kürzen', 'Anzug Änderung Schneider', 'Blazer ändern lassen', 'Weste ändern', 'Weste enger machen', 'Sakko ändern in der Nähe'],
    },
  },
  {
    id: 'mont', icon: '🧥', time: 'repair',
    damage: true,
    rows: { tr: [['Mont kısaltma ve daraltma', '₺400\'den'], ['Palto ve kaban kısaltma, daraltma', '₺400\'den'], ['Fermuar değişimi', '₺300\'den'], ['Yanık tamiri', '₺400\'den'], ['Yırtık, sökük ve delik dikimi', 'Fotoğrafa göre']]},
    slug: { tr: 'mont-palto-tadilati', en: 'coat-jacket-alteration', ru: 'podgonka-kurtki-palto', de: 'mantel-jacke-aendern' },
    name: { tr: 'Mont ve Palto Tadilatı', en: 'Coat & Jacket Alteration', ru: 'Подгонка курток и пальто', de: 'Mantel und Jacke ändern' },
    q: { tr: 'mont tadilatı', en: 'coat alteration', ru: 'подгонка куртки', de: 'Mantel ändern' },
    intro: {
      tr: 'Mont, kaban ve paltoda daraltma, kısaltma, kol ve fermuar işlerini yapıyoruz. Astarlı ve kalın kumaşlar için uygun makine ve iplik kullanılır.',
      en: 'We take in and shorten coats, overcoats and padded jackets for men and women and handle sleeve and zipper work. Suitable machines and thread are used for lined and thick fabrics.',
      ru: 'Ушиваем и укорачиваем куртки и пальто, меняем рукава и молнии. Для подкладочных и плотных тканей используем подходящие машины и нитки.',
      de: 'Wir machen Mäntel und Jacken enger, kürzen sie und erledigen Ärmel- und Reißverschlussarbeiten. Für gefütterte und dicke Stoffe nutzen wir passende Maschinen und Garne.',
    },
    vars: {
      tr: ['mont tadilatı', 'mont daraltma', 'mont kısaltma', 'palto tadilatı', 'kaban daraltma', 'mont kol kısaltma', 'mont tamiri'],
      en: ['coat alteration', 'jacket repair', 'shorten coat sleeves', 'take in coat', 'winter jacket alteration', 'coat tailor near me', 'overcoat alteration', 'take in overcoat', 'shorten overcoat', 'coat sleeve shortening Antalya'],
      ru: ['подгонка куртки', 'ушить куртку', 'укоротить рукава пальто', 'ремонт куртки', 'переделка пальто', 'ателье куртки', 'ушить пальто', 'укоротить пальто', 'ателье рядом пальто'],
      de: ['Mantel ändern', 'Jacke enger machen', 'Mantelärmel kürzen', 'Jacke reparieren', 'Wintermantel ändern', 'Mantel Änderung Schneider', 'Mantel enger machen', 'Mantel kürzen', 'Mantel ändern in der Nähe'],
    },
  },
  {
    id: 'gomlek', icon: '👔', time: 'repair',
    damage: true,
    rows: { tr: [['Kol ve etek boyu kısaltma', '₺200\'den'], ['Yan daraltma', '₺200\'den'], ['Yırtık, sökük ve düğme dikimi', 'Fotoğrafa göre'], ['Yanık ve delik tamiri', 'Fotoğrafa göre']]},
    slug: { tr: 'gomlek-daraltma-kisaltma', en: 'shirt-alteration', ru: 'podgonka-rubashki', de: 'hemd-aendern' },
    name: { tr: 'Gömlek Daraltma ve Kısaltma', en: 'Shirt Alteration', ru: 'Подгонка рубашек', de: 'Hemd ändern' },
    q: { tr: 'gömlek daraltma', en: 'shirt alteration', ru: 'подгонка рубашки', de: 'Hemd enger machen' },
    intro: {
      tr: 'Gömlekte yan daraltma, kol boyu ve etek boyu kısaltma işlemlerini yapıyoruz. Erkek ve kadın gömlekleri için ölçü deneme üzerinde alınır.',
      en: 'We take in shirts at the sides and shorten sleeves and hems. Men\'s and women\'s shirts are measured on you.',
      ru: 'Ушиваем рубашки по бокам, укорачиваем рукава и низ. Мужские и женские рубашки меряем на вас.',
      de: 'Wir machen Hemden seitlich enger und kürzen Ärmel und Saum. Herren- und Damenhemden werden am Körper abgesteckt.',
    },
    vars: {
      tr: ['gömlek daraltma', 'gömlek kısaltma', 'gömlek kol kısaltma', 'gömlek tadilatı', 'gömlek yan daraltma', 'gömlek boy kısaltma'],
      en: ['shirt alteration', 'take in shirt', 'shorten shirt sleeves', 'tailor shirt near me', 'shirt hemming', 'slim fit shirt alteration'],
      ru: ['подгонка рубашки', 'ушить рубашку', 'укоротить рукава рубашки', 'ателье рубашки', 'подшив рубашки', 'ушивание рубашки по бокам'],
      de: ['Hemd enger machen', 'Hemd kürzen', 'Hemdärmel kürzen', 'Hemd ändern lassen', 'Hemd Änderung Schneider', 'Hemd Seitennähte enger'],
    },
  },
  {
    id: 'deri', icon: '🧤', time: 'repair', priceFrom: 400,
    slug: { tr: 'deri-ceket-pantolon-tadilati', en: 'leather-jacket-alteration', ru: 'remont-kozhanoy-odezhdy', de: 'lederjacke-lederhose-aendern' },
    name: { tr: 'Deri Ceket ve Deri Pantolon Tadilatı', en: 'Leather Jacket & Leather Trousers Alteration', ru: 'Ремонт и подгонка кожаной одежды', de: 'Lederjacke und Lederhose ändern' },
    q: { tr: 'deri ceket tadilatı', en: 'leather jacket alteration', ru: 'ремонт кожаной куртки', de: 'Lederjacke ändern' },
    intro: {
      tr: 'Deri ceket, deri pantolon ve deri yelekte yaka değiştirme, kol ve boy kısaltma, bel daraltma, fermuar değişimi ve onarım yapıyoruz; deri işleri ₺400’den başlar. Önce fotoğraf istiyoruz, deri cinsine göre net fiyat söylenir.',
      en: 'On leather jackets, leather trousers and leather waistcoats we replace collars, shorten sleeves and length, take in the waist, replace zippers and repair; leather work starts from ₺400 (≈€7). We ask for a photo first and confirm the price once we know the type of leather.',
      ru: 'На кожаных куртках, брюках и жилетах меняем воротники, укорачиваем рукава и длину, ушиваем в поясе, меняем молнии и ремонтируем; работы с кожей — от ₺400 (≈7 €). Сначала просим фото, цену называем после определения типа кожи.',
      de: 'An Lederjacken, Lederhosen und Lederwesten wechseln wir Kragen, kürzen Ärmel und Länge, machen den Bund enger, wechseln Reißverschlüsse und reparieren; Lederarbeiten ab ₺400 (≈7 €). Wir bitten zuerst um ein Foto und nennen den Preis, sobald die Lederart klar ist.',
    },
    vars: {
      tr: ['deri ceket tadilatı', 'deri ceket daraltma', 'deri pantolon tadilatı', 'deri ceket kol kısaltma', 'deri ceket tamiri', 'deri mont terzi', 'deri ceket yaka değiştirme', 'deri pantolon bel daraltma', 'deri yelek tamiri'],
      en: ['leather jacket alteration', 'leather jacket repair', 'leather trousers alteration', 'shorten leather jacket sleeves', 'leather tailor Antalya', 'take in leather jacket', 'leather jacket collar replacement', 'leather trousers waist taking in'],
      ru: ['ремонт кожаной куртки', 'подгонка кожаной куртки', 'ушить кожаную куртку', 'укоротить рукава кожаной куртки', 'ремонт кожаных брюк', 'ателье кожа'],
      de: ['Lederjacke ändern', 'Lederjacke enger machen', 'Lederhose ändern', 'Lederjacke Ärmel kürzen', 'Lederjacke reparieren', 'Lederschneider'],
    },
  },
  {
    id: 'tisort', icon: '👕', time: 'repair',
    damage: true,
    rows: { tr: [['Şort kısaltma', '₺200\'den'], ['Şort daraltma', '₺200\'den'], ['Şort fermuar değişimi', '₺300\'den'], ['Tişört kısaltma ve daraltma', '₺200\'den'], ['Yırtık, sökük, yanık ve delik tamiri', 'Fotoğrafa göre']]},
    slug: { tr: 'tisort-sort-tadilati', en: 'tshirt-shorts-alteration', ru: 'podgonka-futbolok-shortov', de: 'tshirt-shorts-aendern' },
    name: { tr: 'Tişört ve Şort Tadilatı', en: 'T-shirt & Shorts Alteration', ru: 'Подгонка футболок и шортов', de: 'T-Shirt und Shorts ändern' },
    q: { tr: 'tişört şort tadilatı', en: 'shorts alteration', ru: 'подгонка шортов', de: 'Shorts ändern' },
    intro: {
      tr: 'Tişört daraltma ve kısaltma, şort boy ve bel ayarı gibi küçük tadilatları yapıyoruz. Fotoğraf gönderin, işlemin fiyatını WhatsApp\'tan hemen söyleyelim.',
      en: 'We do small alterations such as taking in or shortening T-shirts and adjusting shorts length and waist. Send a photo and we will quote on WhatsApp.',
      ru: 'Выполняем небольшие переделки: ушиваем и укорачиваем футболки, подгоняем длину и пояс шортов. Пришлите фото — назовём цену в WhatsApp.',
      de: 'Wir erledigen kleine Änderungen wie T-Shirts enger machen oder kürzen und Shorts in Länge und Bund anpassen. Foto senden, Preis per WhatsApp.',
    },
    vars: {
      tr: ['tişört daraltma', 'tişört kısaltma', 'şort kısaltma', 'şort bel daraltma', 'şort tadilatı', 'tişört tadilatı'],
      en: ['t-shirt alteration', 'shorts alteration', 'shorten shorts', 'take in t-shirt', 'shorts waist alteration', 'summer clothes alteration'],
      ru: ['подгонка футболки', 'подшить шорты', 'ушить футболку', 'ушить шорты в поясе', 'переделка шортов', 'ателье летняя одежда'],
      de: ['T-Shirt enger machen', 'Shorts kürzen', 'T-Shirt kürzen', 'Shorts Bund enger machen', 'Shorts ändern', 'Sommerkleidung ändern'],
    },
  },
  {
    id: 'etek', icon: '👗', time: 'repair',
    damage: true,
    rows: { tr: [['Etek boyu kısaltma', '₺200\'den'], ['Etek bel ve kalça daraltma', '₺200\'den'], ['Yırtık, sökük, yanık ve delik tamiri', 'Fotoğrafa göre']]},
    slug: { tr: 'etek-kisaltma-daraltma', en: 'skirt-hemming-alteration', ru: 'podgonka-yubki', de: 'rock-kuerzen-aendern' },
    name: { tr: 'Etek Kısaltma ve Daraltma', en: 'Skirt Hemming & Alteration', ru: 'Подгонка и укорачивание юбок', de: 'Rock kürzen und ändern' },
    q: { tr: 'etek kısaltma', en: 'skirt hemming', ru: 'подшить юбку', de: 'Rock kürzen' },
    intro: {
      tr: 'Etek boyu kısaltma, bel daraltma ve genişletme, fermuar onarımı yapıyoruz. Fotoğraf gönderin, fiyatı WhatsApp\'tan söyleyelim.',
      en: 'We shorten skirts, take in or let out the waist, and repair zippers. Send a photo and we will quote on WhatsApp.',
      ru: 'Укорачиваем юбки, ушиваем и расширяем пояс, чиним молнии. Пришлите фото — назовём цену в WhatsApp.',
      de: 'Wir kürzen Röcke, machen den Bund enger oder weiter und reparieren Reißverschlüsse. Foto senden, Preis per WhatsApp.',
    },
    vars: {
      tr: ['etek kısaltma', 'etek daraltma', 'etek tadilatı', 'etek bel daraltma', 'etek fermuar değişimi', 'etek boyu kısaltma'],
      en: ['skirt hemming', 'shorten skirt', 'skirt alteration', 'take in skirt waist', 'skirt zipper replacement'],
      ru: ['подшить юбку', 'укоротить юбку', 'подгонка юбки', 'ушить юбку в поясе', 'замена молнии на юбке'],
      de: ['Rock kürzen', 'Rock enger machen', 'Rock ändern', 'Rockbund ändern', 'Reißverschluss Rock wechseln'],
    },
  },
  {
    id: 'gece-kiyafeti', icon: '✨', time: 'mixed',
    slug: { tr: 'gece-kiyafeti-dikimi-tadilati', en: 'evening-wear-making-alteration', ru: 'vechernyaya-odezhda-poshiv-podgonka', de: 'abendmode-naehen-aendern' },
    name: { tr: 'Gece Kıyafeti Dikimi ve Tadilatı', en: 'Evening Wear Making & Alteration', ru: 'Пошив и подгонка вечерней одежды', de: 'Abendmode nähen und ändern' },
    q: { tr: 'gece kıyafeti', en: 'evening wear tailor', ru: 'вечерняя одежда', de: 'Abendmode' },
    intro: {
      tr: 'Gece kıyafeti ve abiye için ölçüye göre dikim, daraltma, kısaltma ve fermuar değişimi yapıyoruz. Model ve kumaş birlikte belirlenir; süre ve fiyat işe göre WhatsApp\'tan netleşir.',
      en: 'We make evening outfits to measure and alter them: taking in, shortening and zipper replacement. Style and fabric are agreed together; timing and price are confirmed on WhatsApp.',
      ru: 'Шьём вечерние наряды по меркам и подгоняем готовые: ушиваем, укорачиваем, меняем молнии. Модель и ткань выбираем вместе; срок и цену уточняем в WhatsApp.',
      de: 'Wir nähen Abendmode nach Maß und ändern sie: enger machen, kürzen, Reißverschluss wechseln. Schnitt und Stoff legen wir gemeinsam fest; Dauer und Preis klären wir per WhatsApp.',
    },
    vars: {
      tr: ['gece kıyafeti dikimi', 'gece kıyafeti tadilatı', 'gece elbisesi daraltma', 'gece elbisesi kısaltma', 'abiye dikimi', 'abiye tadilatı'],
      en: ['evening wear tailor', 'evening dress alteration', 'evening outfit made to measure', 'shorten evening dress', 'take in evening dress'],
      ru: ['пошив вечернего платья', 'подгонка вечернего платья', 'ушить вечернее платье', 'укоротить вечернее платье', 'вечерний наряд на заказ'],
      de: ['Abendkleid ändern', 'Abendmode nähen lassen', 'Abendkleid kürzen', 'Abendkleid enger machen', 'Abendmode nach Maß'],
    },
  },
  {
    id: 'perde', icon: '🪟', time: 'custom',
    timeText: {
      tr: 'Süre perde sayısına ve işe göre WhatsApp\'ta netleşir',
      en: 'Timing depends on the number of curtains and the work; confirmed on WhatsApp',
      ru: 'Срок зависит от количества штор и работы; уточняется в WhatsApp',
      de: 'Die Dauer hängt von der Anzahl der Gardinen und dem Aufwand ab; Klärung per WhatsApp',
    },
    slug: { tr: 'perde-dikimi-kisaltma', en: 'curtain-sewing-hemming', ru: 'poshiv-i-podshiv-shtor', de: 'gardinen-naehen-kuerzen' },
    name: { tr: 'Perde Dikimi ve Kısaltma', en: 'Curtain Sewing & Hemming', ru: 'Пошив и подшив штор', de: 'Gardinen nähen und kürzen' },
    q: { tr: 'perde dikimi ve kısaltma', en: 'curtain hemming', ru: 'подшив штор', de: 'Gardinen kürzen' },
    priceText: {
      tr: 'Perde kısaltma metresi ₺200\'den başlar; perde dikimi kumaşa, metreye ve işin detayına göre fiyatlanır. Fotoğraf ve ölçüyü WhatsApp\'tan gönderin.',
      en: 'Curtain shortening starts from ₺200 per metre (≈ €4); curtain sewing is priced by fabric, length and the work. Send a photo and the measurements on WhatsApp.',
      ru: 'Подшив штор — от ₺200 за метр (≈ €4); цена пошива зависит от ткани, метража и работы. Пришлите фото и размеры в WhatsApp.',
      de: 'Gardinen kürzen ab ₺200 pro Meter (≈ 4 €); Gardinen nähen wird nach Stoff, Länge und Aufwand berechnet. Senden Sie Foto und Maße per WhatsApp.',
    },
    intro: {
      tr: 'Tül ve fon perde dikimi, perde boyu kısaltma ve etek dikişi yapıyoruz. Perdenin fotoğrafını ve istediğiniz boyu WhatsApp\'tan gönderin; fiyat kumaşa ve metreye göre netleşir. Perdeyi atölyeye getirebilir ya da alım-teslim servisini kullanabilirsiniz.',
      en: 'We sew sheer and lined curtains, shorten curtains and redo hems. Send a photo and the length you want on WhatsApp; the price depends on fabric and metres. Bring the curtains to the workshop or use our pick-up and delivery.',
      ru: 'Шьём тюль и портьеры, укорачиваем шторы и подшиваем низ. Пришлите фото и нужную длину в WhatsApp; цена зависит от ткани и метража. Принесите шторы в ателье или воспользуйтесь забором и доставкой.',
      de: 'Wir nähen Stores und Vorhänge, kürzen Gardinen und nähen Säume neu. Senden Sie Foto und Wunschlänge per WhatsApp; der Preis richtet sich nach Stoff und Metern. Bringen Sie die Gardinen in die Werkstatt oder nutzen Sie Abholung und Lieferung.',
    },
    vars: {
      tr: ['perde dikimi', 'perde kısaltma', 'perde boyu kısaltma', 'tül perde kısaltma', 'fon perde dikimi', 'perde tadilatı', 'perde etek dikişi', 'perde kısaltma terzi'],
      en: ['curtain hemming', 'curtain sewing', 'shorten curtains', 'curtain alteration', 'sheer curtain hemming', 'curtain tailor Antalya'],
      ru: ['подшив штор', 'пошив штор', 'укоротить шторы', 'подшить тюль', 'пошив портьер', 'ателье шторы Анталья'],
      de: ['Gardinen kürzen', 'Vorhänge kürzen', 'Gardinen nähen', 'Vorhang nähen lassen', 'Stores kürzen', 'Gardinen Änderung Antalya'],
    },
  },
  {
    id: 'kiyafet-tamiri', icon: '🪡', time: 'repair',
    slug: { tr: 'kiyafet-tamiri-onarimi', en: 'clothing-repair-mending', ru: 'remont-odezhdy', de: 'kleidung-reparieren' },
    name: { tr: 'Kıyafet Tamiri ve Onarımı', en: 'Clothing Repair & Mending', ru: 'Ремонт одежды', de: 'Kleidung reparieren' },
    q: { tr: 'kıyafet tamiri', en: 'clothing repair', ru: 'ремонт одежды', de: 'Kleidung reparieren' },
    intro: {
      tr: 'Söküklerin dikilmesi, yırtık onarımı ve fermuar değişimi: pantolon, gömlek, etek, elbise, mont ve kotta kıyafet tamiri yapıyoruz. Fotoğraf gönderin, fiyatı söyleyelim.',
      en: 'Open seams, tears and zippers: we repair trousers, shirts, skirts, dresses, coats and jeans. Send a photo and we will quote on WhatsApp.',
      ru: 'Распоровшиеся швы, разрывы и молнии: ремонтируем брюки, рубашки, юбки, платья, куртки и джинсы. Пришлите фото — назовём цену в WhatsApp.',
      de: 'Aufgegangene Nähte, Risse und Reißverschlüsse: Wir reparieren Hosen, Hemden, Röcke, Kleider, Mäntel und Jeans. Foto senden, Preis per WhatsApp.',
    },
    vars: {
      tr: ['kıyafet tamiri', 'kıyafet onarımı', 'elbise onarımı', 'pantolon tamiri', 'gömlek tamiri', 'kot tamiri', 'mont tamiri', 'söküğü dikme'],
      en: ['clothing repair', 'clothes mending', 'dress repair', 'trouser repair', 'shirt repair', 'jeans repair', 'coat repair'],
      ru: ['ремонт одежды', 'починка одежды', 'ремонт платья', 'ремонт брюк', 'ремонт рубашки', 'ремонт джинсов', 'ремонт куртки'],
      de: ['Kleidung reparieren', 'Kleiderreparatur', 'Kleid reparieren', 'Hose reparieren', 'Hemd reparieren', 'Jeans reparieren', 'Mantel reparieren'],
    },
  },
  {
    id: 'beden', icon: '📐', time: 'repair',
    slug: { tr: 'olcuye-gore-beden-ayarlama', en: 'size-adjustment-tailor', ru: 'podgonka-odezhdy-po-figure', de: 'kleidung-anpassen-nach-mass' },
    name: { tr: 'Ölçüye Göre Beden Ayarlama', en: 'Fit Adjustment to Your Measurements', ru: 'Подгонка одежды по фигуре', de: 'Kleidung auf Ihre Maße anpassen' },
    q: { tr: 'beden ayarlama', en: 'size adjustment', ru: 'подгонка по фигуре', de: 'Kleidung anpassen' },
    intro: {
      tr: 'Bay ve bayan kıyafetlerini beden ölçünüze göre ayarlıyoruz: daraltma, genişletme, kısaltma, uzatma, omuz ve kol düzeltme. Kaliteli işçilik, özenli dikiş ve zamanında teslim esastır.',
      en: 'We fit men\'s and women\'s clothing to your measurements: taking in, letting out, shortening, lengthening, shoulders and sleeves. Careful workmanship, clean stitching and on-time delivery come first.',
      ru: 'Подгоняем мужскую и женскую одежду по вашим меркам: ушивание, расширение, укорачивание, удлинение, плечи и рукава. Качественная работа, аккуратный шов и сдача в срок.',
      de: 'Wir passen Herren- und Damenkleidung an Ihre Maße an: enger, weiter, kürzer, länger, Schultern und Ärmel. Sorgfältige Arbeit, saubere Nähte und pünktliche Lieferung stehen im Mittelpunkt.',
    },
    vars: {
      tr: ['beden ayarlama terzi', 'ölçüye göre kıyafet ayarlama', 'kıyafet daraltma kısaltma', 'bay bayan kıyafet tadilatı', 'terzi tadilat', 'dikiş tamir terzi', 'giysi tadilatı'],
      en: ['clothing alterations Antalya', 'tailor near me', 'alterations shop', 'fit clothes to measurements', 'men and women clothing alteration', 'seamstress Antalya'],
      ru: ['ателье по ремонту одежды', 'портной рядом со мной', 'подгонка одежды по фигуре', 'мужская и женская одежда переделка', 'срочный ремонт одежды', 'швея Анталья'],
      de: ['Änderungsschneiderei', 'Schneider in der Nähe', 'Kleidung anpassen lassen', 'Herren- und Damenkleidung ändern', 'Schneiderei Antalya', 'Änderungsservice Kleidung'],
    },
  },
];

// ── Yardımcılar ─────────────────────────────────────────────
// Türkçe sayfalar: swaphubs'ta zaten var olan rotalar korunur, yalnızca eksikler için yeni rota kullanılır
const KONYAALTI_SLUGS = new Set(KONYAALTI_MAHALLELERI.map((m) => m.slug));
const MURATPASA_SLUGS = new Set(MURATPASA_MAHALLELERI.map((m) => m.slug));
const ILCE_SLUGS = new Set(ANTALYA_ILCELERI.map((i) => i.slug));
export const trDistrictHasOwnRoute = (slug: string) => slug === 'konyaalti' || KONYAALTI_SLUGS.has(slug) || MURATPASA_SLUGS.has(slug) || ILCE_SLUGS.has(slug);
export const districtUrl = (lang: Lang, d: District) => {
  if (lang !== 'tr') return `${DISTRICT_BASE[lang]}/${d.slug}`;
  if (d.slug === 'konyaalti') return '/antalya-konyaalti-terzi-elbise-dikim-tadilat-utu-hizmeti';
  if (KONYAALTI_SLUGS.has(d.slug)) return `/terzi/konyaalti/${d.slug}`;
  if (MURATPASA_SLUGS.has(d.slug)) return `/terzi/muratpasa/${d.slug}`;
  if (ILCE_SLUGS.has(d.slug)) return `/terzi/antalya/${d.slug}`;
  return `${DISTRICT_BASE.tr}/${d.slug}`;
};
const TR_SERVICE_PAGES: Record<string, string> = {
  paca: '/terzi/paca-kisaltma-antalya', fermuar: '/terzi/fermuar-degisimi', 'elbise-dikim': '/antalya-terzi-elbise-dikimi',
};
export const trServiceHasOwnRoute = (id: string) => id in TR_SERVICE_PAGES;
export const serviceUrl = (lang: Lang, s: Service) =>
  lang === 'tr' && TR_SERVICE_PAGES[s.id] ? TR_SERVICE_PAGES[s.id] : `${SERVICE_BASE[lang]}/${s.slug[lang]}`;
export const abs = (p: string) => `${SITE}${p}`;
// ── Bölge önceliği (sahibin kararı, 3 Aralık 2026) ──────────────────────────
// Öncelikli turist bölgeleri (yabancı dil ve turist trafiği) listelerde ve bağlantılarda önce gelir; geri kalanlar arkadadır.
// DISTRICTS dizisinin kendi sırası DEĞİŞTİRİLMEZ (başlık havuzları dizindeki sıraya göre seçiliyor); sıralama yalnız görüntüde.
export const TOURIST_PRIORITY: readonly string[] = [
  'konyaalti', 'kemer', 'hurma', 'liman', 'uluc', 'uncali', 'gursu', 'ogretmenevleri', 'arapsuyu', 'sarisu', 'altinkum', 'siteler', 'toros', 'meltem',
  'muratpasa', 'lara', 'guzeloba', 'kundu', 'belek', 'side', 'manavgat', 'goynuk', 'beldibi',
];
export const isTouristPriority = (slug: string): boolean => TOURIST_PRIORITY.includes(slug);
export const DISTRICT_PRIORITY: readonly string[] = [
  ...TOURIST_PRIORITY,
  'fener', 'sirinyali',
  'kepez', 'aksu', 'dosemealti', 'serik',
];
export const FAR_SLUGS: readonly string[] = ['dosemealti', 'serik'];
export const isFar = (slug: string): boolean => FAR_SLUGS.includes(slug);
const prioRank = (slug: string): number => { const i = DISTRICT_PRIORITY.indexOf(slug); return i < 0 ? 999 : i; };
export const byPriority = <T extends { slug?: string }>(list: readonly T[]): T[] => [...list].sort((a, b) => prioRank(a.slug ?? '') - prioRank(b.slug ?? ''));

export const findDistrict = (slug: string) => DISTRICTS.find((d) => d.slug === slug);
export const findServiceBySlug = (lang: Lang, slug: string) => SERVICES.find((s) => s.slug[lang] === slug);

/** "{yer} {hizmet}" sorgusu (dile göre sözdizimi) */
export function query(lang: Lang, d: District, s: Service): string {
  if (lang === 'tr') return `${d.loc.tr} ${s.q.tr}`;
  if (lang === 'ru') return `${s.q.ru} ${d.loc.ru}`;
  return `${s.q[lang]} ${d.loc[lang]}`;
}

// Süre metinleri lib/business.ts DURATION'dan üretilir (tek kaynak).
export const TIME_TEXT: Record<TimeKey, L4> = Object.fromEntries((['repair', 'custom', 'mixed'] as TimeKey[]).map((k) => [k,
  Object.fromEntries(LANGS.map((l) => {
    const D = DURATION[l];
    const lowerFirst = (t: string) => t.charAt(0).toLocaleLowerCase(l === 'tr' ? 'tr-TR' : l) + t.slice(1);
    return [l, k === 'repair' ? D.repairLine : k === 'custom' ? D.custom : `${D.repairLine}; ${lowerFirst(D.custom)}`];
  })) as L4,
])) as Record<TimeKey, L4>;
export const timeOf = (lang: Lang, s: Service) => (s.timeText ? s.timeText[lang] : TIME_TEXT[s.time][lang]);
export const priceOf = (lang: Lang, s: Service) =>
  lang !== 'tr' && eurFromText(lang, s.id)
    ? eurFromText(lang, s.id)
    : s.priceText ? s.priceText[lang] : s.priceFrom && lang === 'tr' ? `₺${s.priceFrom}'den başlar` : null; // yabancı dilde: EUR başlangıç fiyatı (varsa), yoksa fotoğrafla

/** /terzi/antalya/<ilçe> bağlantısı; Konyaaltı'nın asıl sayfası başka adreste olduğu için doğrudan oraya (canonical ile aynı). */
export const ilceHref = (slug: string) => (slug === 'konyaalti' ? '/antalya-konyaalti-terzi-elbise-dikim-tadilat-utu-hizmeti' : `/terzi/antalya/${slug}`);
