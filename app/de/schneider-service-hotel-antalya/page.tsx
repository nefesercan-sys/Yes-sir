import YakinTerziBlok from '@/components/terzi/YakinTerziBlok';
import type { Metadata } from 'next';
import { lastMod } from '@/lib/lastmod';
import OrnekGorselSeridi from '@/components/terzi/OrnekGorselSeridi';
import ReviewsBlock from '@/components/ReviewsBlock';
import { zoneAlt } from '@/lib/intl-zones';
import { crossCanonical } from '@/lib/cross-canonical';
import SpeakableSchema from '@/components/SpeakableSchema';
import QuickActionBanner from '@/components/QuickActionBanner';
import Link from 'next/link';
import { DURATION, HOTEL_NOTE, OG_IMAGES, OG_IMAGE_URL } from '@/lib/business';
import { jsonLdString, faqPageSchema } from '@/lib/json-ld';
import { byPriority } from '@/lib/seo-data';

import { photoPrice } from '@/lib/meta-fit';
const SITE_URL = 'https://swaphubs.com/de/schneider-service-hotel-antalya';
const TR_URL = 'https://swaphubs.com/terzi/eve-gelen-terzi-antalya';
const EN_URL = 'https://swaphubs.com/en/hotel-tailor-antalya';
const RU_URL = 'https://swaphubs.com/ru/vyezdnoy-portnoy-antalya';
const PARENT_URL = 'https://swaphubs.com/terzi';
const HOME_URL = 'https://swaphubs.com';
const PHONE = '+90 531 898 64 18';
const PHONE_E164 = '+905318986418';
const WA_URL = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent('Hallo, ich brauche einen mobilen Schneider. Mein Standort: ')}`;
const TODAY = lastMod('/de/schneider-service-hotel-antalya', '2026-11-24'); // gerçek içerik tarihi (lib/lastmod.json); derleme günü değil
const TURN = `${DURATION.de.normalShort} · ${DURATION.de.urgentShort}`; // lib/business.ts DURATION (tek kaynak)

const HOTELS = [
  'Rixos Downtown Antalya','Regnum Carya','Kaya Palazzo Golf Resort',
  'Gloria Golf Resort','Delphin BE Grand Resort','Delphin Diva Premiere',
  'Susesi Luxury Resort','Adam & Eve Hotel','Calista Luxury Resort',
  'TUI Magic Life Belek','Ela Quality Resort','Cornelia Diamond Golf Resort',
  'Maxx Royal Belek','Maxx Royal Kemer','Titanic Mardan Palace',
  'Rixos Premium Belek','Crystal Sunset Luxury Resort',
  'Fame Residence Lara','Akra Hotel','Hillside Su Hotel','Lara Barut Collection',
  'Concorde De Luxe Resort','Papillon Ayscha Resort','Limak Atlantis',
];

// SSS: görünür liste ve FAQPage şeması bu tek diziden beslenir.
const FAQ: [string, string][] = [
  ['Gibt es einen mobilen Schneiderservice in Antalya?', `Ja! Der mobile Schneiderservice von Terzi Can kommt zu jeder Adresse in Antalya. Teilen Sie Hotelname oder Standort per WhatsApp mit. WhatsApp: ${PHONE}`],
  ['Kommen Sie zum Hotel?', 'Hotelbesuche sind in allen bedienten Hotelgebieten möglich. Den Preis nennen wir per WhatsApp anhand eines Fotos.'],
  ['Bedienen Sie Hotels in Belek?', `Ja! Wir kommen zu allen Hotels in Belek, darunter Regnum, Rixos, Kaya Palazzo, Gloria, Delphin, Calista, Maxx Royal und Cornelia. WhatsApp: ${PHONE}`],
  ['Bedienen Sie Hotels in Lara?', `Ja! Wir bedienen alle Hotels in Lara, darunter Titanic Mardan, Delphin Diva, Fame Residence, Akra und Lara Barut Collection. WhatsApp: ${PHONE}`],
  ['Wie schnell kommt der Schneider?', 'Wir bestätigen den Termin per WhatsApp während der Öffnungszeiten (täglich 08:00–23:00). Die Ankunftszeit hängt von Ihrem Standort und unserem Terminplan ab.'],
  ['Do you come to hotels in Antalya?', `Yes! Terzi Can serves hotels in Belek, Lara, Kemer and Side — Belek, Lara, Kemer. English-speaking tailor service. WhatsApp: ${PHONE}`],
  ['Welche Hotels in Belek und Lara werden bedient?', `Wir bedienen alle großen Hotels, darunter Rixos, Regnum, Maxx Royal, Kaya Palazzo, Delphin, Calista, Gloria und Titanic. ${HOTEL_NOTE.de} WhatsApp: ${PHONE}`],
  ['Sind Änderungen vor einem Termin möglich?', `Ja. Nennen Sie uns Ihren Termin per WhatsApp, wir sagen Ihnen, was möglich ist; normale Änderungen sind am selben Tag fertig, dringende in 1–2 Stunden. Wir arbeiten in Konyaaltı und Umgebung sowie in Hotels in Belek, Lara, Kemer und Side. WhatsApp: ${PHONE}`],
  ['Sprechen Sie Deutsch?', `Ja — schreiben Sie uns per WhatsApp in Ihrer Sprache, wir antworten. WhatsApp: ${PHONE}`],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}#service`,
      name: 'Mobiler Schneider Antalya — Schneiderservice im Hotel',
      alternateName: [
        'Schneider im Hotel Antalya','Mobiler Schneiderdienst Antalya','Deutschsprachiger Schneider Antalya',
        'Eve Gelen Terzi Antalya','Otele Gelen Terzi Antalya',
      ],
      description: 'Mobiler Schneiderservice in Antalya. Wir kommen zu Ihrem Hotel in Belek, Lara, Kemer, Side und nahegelegene Bezirke. Maßnehmen, Änderung und Lieferung direkt zu Ihnen.',
      provider: { '@type': 'LocalBusiness', '@id': `${PARENT_URL}#business`, name: 'TERZİ Can - Antalya Tailoring Service', telephone: PHONE_E164 },
      areaServed: [
        {name:'Antalya'},{name:'Konyaaltı'},{name:'Muratpaşa'},
        {name:'Lara'},{name:'Belek'},{name:'Kemer'},{name:'Side'},{name:'Kepez'},
      ].map(c=>({...c,'@type':'City'})),
      offers: { '@type': 'Offer', priceCurrency: 'TRY', availability: 'https://schema.org/InStock' },
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}#webpage`,
      name: 'Mobiler Schneider Antalya · Schneiderservice im Hotel · Terzi Can',
      url: SITE_URL,
      description: 'Mobiler Schneider- und Hotelservice in Antalya. Belek, Lara, Kemer und nahegelegene Bezirke. Änderungen mit Anprobe im Hotel. Schreiben Sie uns per WhatsApp.',
      inLanguage: 'de',
      dateModified: TODAY,
      breadcrumb: {'@id': `${SITE_URL}#breadcrumb`},
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}#breadcrumb`,
      itemListElement: [
        {position:1, name:'Terzi Can', item:HOME_URL},
        {position:2, name:'Schneider Antalya', item:PARENT_URL},
        {position:3, name:'Mobiler Schneider Antalya', item:SITE_URL},
      ].map(i=>({...i,'@type':'ListItem'})),
    },
    faqPageSchema(FAQ),
    {
      '@type': 'HowTo',
      name: 'So funktioniert der mobile Schneider- / Hotelservice',
      step: [
        { '@type':'HowToStep', name:'Schreiben Sie uns auf WhatsApp', text:`Senden Sie Ihren Standort oder Hotelnamen an ${PHONE}.` },
        { '@type':'HowToStep', name:'Termin vereinbaren', text:'Wir bestätigen per WhatsApp eine passende Zeit.' },
        { '@type':'HowToStep', name:'Schneider besucht Sie', text:'Unser mobiler Schneider kommt zu Ihnen, nimmt Maß und nimmt das Kleidungsstück mit.' },
        { '@type':'HowToStep', name:'Lieferung', text:'Ihr fertiges Kleidungsstück wird zu Ihnen geliefert; die Übergabezeit legen wir beim Termin fest.' },
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(HOME_URL),
  title: { absolute: 'Schneider kommt ins Hotel, Antalya · Reparatur, Nähen' },
  description: photoPrice('Schneiderei in der Nähe Ihres Hotels in Belek, Lara, Kemer, Side: Kürzen ab ₺200 (~4 €), Abholung und Lieferung, Dauer je nach Arbeit.', 'de'),
  keywords: [
    'mobiler Schneider Antalya','Schneider im Hotel Antalya','Schneiderservice Antalya Hotel',
    'deutschsprachiger Schneider Antalya','Schneider Belek Hotel','Schneider Lara Hotel',
    'Schneider Kemer Hotel','Änderungsschneiderei Antalya',
    'Kleid ändern Antalya Hotel','Anzug ändern Antalya',
  ],
  // Sahip kararı (Kasım 2026): swaphubs kendi adresinde canonical kalır; crossCanonical boşsa kendi URL'si kullanılır
  alternates: {
    canonical: crossCanonical('/de/schneider-service-hotel-antalya') ?? 'https://swaphubs.com/de/schneider-service-hotel-antalya',
    languages: {
      tr: 'https://swaphubs.com/terzi/eve-gelen-terzi-antalya',
      en: 'https://swaphubs.com/en/hotel-tailor-antalya',
      ru: 'https://swaphubs.com/ru/vyezdnoy-portnoy-antalya',
      de: 'https://swaphubs.com/de/schneider-service-hotel-antalya',
      ...zoneAlt('antalya'),
      'x-default': 'https://swaphubs.com/terzi/eve-gelen-terzi-antalya',
    },
  },
  openGraph: { images: OG_IMAGES, 
    title: 'Mobiler Schneider Antalya · Schneiderservice im Hotel',
    description: 'Mobiler Schneiderservice zu Ihrem Hotel in Belek, Lara, Kemer und ganz Antalya.',
    url: SITE_URL, type: 'website', locale: 'de_DE',
  },
  robots: { index: true, follow: true },
};

const DISTRICTS = [
  {name:'Konyaaltı', time:'Werkstattgebiet', desc:'Werkstattgebiet von Terzi Can: Hurma, Liman, Uluç, Uncalı, Gürsu, Öğretmenevleri, Arapsuyu', slug:'konyaalti', href:'/de/schneider-antalya/konyaalti'},
  {name:'Kemer', time:'Hotelabholung', desc:'Alle Hotels in Kemer — Maxx Royal Kemer, Club Med Palmiye, Rixos Sungate, Sentido Perissia', slug:'kemer', href:'/de/schneider-service-hotel-antalya/kemer'},
  {name:'Muratpaşa', time:'Hotelabholung', desc:'Stadtzentrum, Kaleiçi, Meltem, Şirinyalı, Fener', slug:'muratpasa', href:'/de/schneider-service-hotel-antalya/muratpasa'},
  {name:'Lara', time:'Hotelabholung', desc:'Alle Hotels in Lara — Delphin Diva, Titanic Mardan, Fame Residence, Akra, Lara Barut Collection', slug:'lara', href:'/de/schneider-service-hotel-antalya/lara'},
  {name:'Güzeloba', time:'Hotelabholung', desc:'Sherwood, Delphin Imperial, Adalya Elite und weitere Strandhotels in Güzeloba', slug:'guzeloba', href:'/de/schneider-service-hotel-antalya/guzeloba'},
  {name:'Kundu', time:'Hotelabholung', desc:'Hotels in Kundu', slug:'kundu', href:'/de/schneider-service-hotel-antalya/kundu'},
  {name:'Belek', time:'Hotelabholung', desc:'Alle Hotels in Belek — Rixos, Regnum, Kaya Palazzo, Gloria, Delphin, Calista, Cornelia, Maxx Royal', slug:'belek', href:'/de/schneider-service-hotel-antalya/belek'},
  {name:'Side', time:'Hotelabholung', desc:'Hotels in Side, Sorgun, Kumköy, Evrenseki', slug:'side', href:'/de/schneider-service-hotel-antalya/side'},
  {name:'Manavgat', time:'Hotelabholung', desc:'Manavgat und seine Ferienorte', slug:'manavgat', href:'/de/schneider-antalya/manavgat'},
  {name:'Göynük', time:'Hotelabholung', desc:'Hotels in Göynük', slug:'goynuk', href:'/de/schneider-service-hotel-antalya/goynuk'},
  {name:'Beldibi', time:'Hotelabholung', desc:'Hotels in Beldibi', slug:'beldibi', href:'/de/schneider-antalya/beldibi'},
  {name:'Serik / Döşemealtı', time:'Hotelabholung', desc:'Serik Zentrum und umliegende Dörfer', slug:'serik', href:'/de/schneider-antalya/serik'},
  {name:'Hurma', time:'Abholung', desc:'Hurma, Konyaaltı: im Viertel der Werkstatt von Terzi Can', slug:'hurma', href:'/de/schneider-antalya/hurma'},
  {name:'Liman', time:'Abholung', desc:'Liman, Konyaaltı: Wohnungen und Hotels', slug:'liman', href:'/de/schneider-antalya/liman'},
  {name:'Sarısu', time:'Abholung', desc:'Sarısu, Konyaaltı: Wohnungen und Hotels', slug:'sarisu', href:'/de/schneider-antalya/sarisu'},
  {name:'Altınkum', time:'Abholung', desc:'Altınkum, Konyaaltı: Wohnungen und Hotels', slug:'altinkum', href:'/de/schneider-antalya/altinkum'},
  {name:'Siteler', time:'Abholung', desc:'Siteler, Konyaaltı: Wohnungen und Hotels', slug:'siteler', href:'/de/schneider-antalya/siteler'},
  {name:'Toros', time:'Abholung', desc:'Toros, Konyaaltı: Wohnungen und Hotels', slug:'toros', href:'/de/schneider-antalya/toros'},
];

export default function SchneiderServiceHotelAntalyaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <main style={{ fontFamily: 'system-ui,sans-serif', background: '#FAF7F2', color: '#3A3028', minHeight: '100vh' }}>

        <SpeakableSchema path="/de/schneider-service-hotel-antalya" />
        <QuickActionBanner lang="de" variant="hotel-service" />

        <nav style={{ padding: '1rem 1.5rem', fontSize: '.75rem', color: '#6B5F53', background: '#F2EDE4', borderBottom: '1px solid rgba(184,151,90,.1)' }}>
          <Link href="/" style={{ color: '#B8975A', textDecoration: 'none' }}>Terzi Can</Link>
          {' › '}
          <Link href="/terzi" style={{ color: '#B8975A', textDecoration: 'none' }}>Schneider Antalya</Link>
          {' › '}
          <span>Mobiler Schneider Antalya</span>
        </nav>

        <section style={{ background: 'linear-gradient(135deg,#1C1814 0%,#2E2820 100%)', padding: '5rem 1.5rem 4rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: `url('/gorseller/antalya-eve-otele-gelen-terzi.webp') center/cover`, opacity: .15 }} />
          <div style={{ maxWidth: '860px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
            <div style={{ fontSize: '.68rem', letterSpacing: '.3em', textTransform: 'uppercase', color: '#D4B07A', marginBottom: '1rem' }}>
              🚗 Mobiler Schneiderservice · Ganz Antalya
            </div>
            <h1 style={{ fontFamily: 'Georgia,serif', fontSize: 'clamp(2.2rem,5vw,4rem)', fontWeight: 700, lineHeight: 1.05, color: '#fff', marginBottom: '1.2rem' }}>
              Mobiler Schneider Antalya<br />
              <span style={{ color: '#D4B07A', fontStyle: 'italic' }}>Wir kommen zu Ihrem Hotel</span>
            </h1>
            <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.8)', lineHeight: 1.8, maxWidth: '600px', marginBottom: '1.5rem' }}>
              <strong style={{ color: '#fff' }}>Terzi Can</strong> kommt mit dem mobilen Schneiderservice in <strong style={{ color: '#D4B07A' }}>jeden Bezirk von Antalya</strong>.
              Belek, Lara, Kemer, Side — alle Hotels. Maßnehmen, Änderung und Lieferung direkt zu Ihnen.
              Die Übergabezeit legen wir per WhatsApp fest.
            </p>
            <div style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              {[
                ['🇩🇪', 'Wir kommen zu Ihnen'],
                ['🇹🇷', 'Zu Hause und im Hotel'],
                ['🇬🇧', 'We come to your hotel'],
                ['🇷🇺', 'Приедем в ваш отель'],
              ].map(([flag, text]) => (
                <span key={flag as string} style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.65)', background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.12)', padding: '.3rem .8rem', borderRadius: '2px' }}>
                  {flag} {text}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                style={{ background: '#B8975A', color: '#1C1814', padding: '1rem 2.2rem', fontWeight: 700, textDecoration: 'none', fontSize: '.88rem', letterSpacing: '.1em', textTransform: 'uppercase' }}>
                💬 Standort senden → Schneider kommt
              </a>
              <a href={`tel:${PHONE_E164}`}
                style={{ border: '1px solid rgba(255,255,255,.3)', color: '#fff', padding: '1rem 1.8rem', textDecoration: 'none', fontSize: '.88rem' }}>
                <span className="ico-tel" aria-hidden="true" /> {PHONE}
              </a>
            </div>
          </div>
        </section>

        <section style={{ background: '#fff', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '.6rem' }}>
              So funktioniert der mobile Schneiderservice
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.9rem', marginBottom: '2.5rem' }}>Service direkt zu Ihnen in 4 Schritten</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1px', background: '#E8E0D2' }}>
              {[
                ['📍', 'Standort per WhatsApp senden', `Senden Sie Standort oder Hotelnamen an ${PHONE}`],
                ['📞', 'Termin per WhatsApp', 'Wir bestätigen eine passende Uhrzeit'],
                ['✂️', 'Maßnehmen vor Ort', 'Unser Schneider kommt, nimmt Maß und das Kleidungsstück mit'],
                ['🚗', 'Lieferung zu Ihnen', 'Das fertige Kleidungsstück wird zu Ihnen geliefert'],
              ].map(([ic, t, d], i) => (
                <div key={i} style={{ background: '#FAF7F2', padding: '2rem 1.5rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '.7rem' }}>{ic}</div>
                  <div style={{ fontFamily: 'Georgia,serif', fontSize: '1rem', color: '#B8975A', marginBottom: '.4rem' }}>{t}</div>
                  <div style={{ fontSize: '.78rem', color: '#6B5F53', lineHeight: 1.6 }}>{d}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <YakinTerziBlok lang="de" variant="hedef" />
        <section style={{ background: '#F2EDE4', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '.5rem' }}>
              Mobiler Schneiderservice in allen Bezirken von Antalya
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.88rem', marginBottom: '2.5rem' }}>Von unserer Werkstatt in Konyaaltı in jeden Bezirk von Antalya</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1rem' }}>
              {byPriority(DISTRICTS).map(({name, time, desc, href}) => {
                return (
                  <Link key={name} href={href} style={{ background: '#fff', border: '1px solid rgba(184,151,90,.15)', borderRadius: '2px', padding: '1.4rem', borderLeft: '3px solid #B8975A', textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.5rem' }}>
                      <strong style={{ fontFamily: 'Georgia,serif', fontSize: '1.1rem', color: '#1C1814' }}>📍 {name}</strong>
                      <span style={{ fontSize: '.7rem', color: '#B8975A', fontWeight: 600, letterSpacing: '.08em' }}>{time}</span>
                    </div>
                    <p style={{ fontSize: '.78rem', color: '#6B5F53', lineHeight: 1.6 }}>{desc}</p>
                    <p style={{ fontSize: '.72rem', color: '#B8975A', fontWeight: 600, marginTop: '.5rem' }}>{name} ansehen →</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section style={{ background: '#fff', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '.5rem' }}>
              Schneiderservice in Hotels in Antalya
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.88rem', marginBottom: '2rem' }}>
              Wir kommen zu allen Hotels in Antalya, einschließlich der unten aufgeführten.
              Sie müssen nicht über die Rezeption gehen — schreiben Sie uns einfach direkt auf WhatsApp.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem', marginBottom: '1.5rem' }}>
              {HOTELS.map(hotel => (
                <span key={hotel} style={{ fontSize: '.77rem', color: '#3A3028', background: '#F2EDE4', border: '1px solid rgba(184,151,90,.2)', padding: '.3rem .75rem', borderRadius: '2px' }}>
                  {hotel}
                </span>
              ))}
            </div>
            <p style={{ fontSize: '.8rem', color: '#6B5F53', fontStyle: 'italic' }}>
              + Alle anderen Hotels in Antalya. Teilen Sie uns einfach Ihren Hotelnamen per WhatsApp mit.
            </p>
            <div style={{ marginTop: '1.8rem' }}>
              <a href={`https://wa.me/${PHONE_E164}?text=${encodeURIComponent('Hallo, ich brauche einen Schneider in meinem Hotel. Mein Hotel: ')}`} target="_blank" rel="noopener noreferrer"
                style={{ background: '#15803d', color: '#fff', padding: '1rem 2rem', fontWeight: 700, textDecoration: 'none', fontSize: '.85rem', borderRadius: '4px', display: 'inline-block' }}>
                💬 Hotelnamen mitteilen → Schneider kommt
              </a>
            </div>
          </div>
        </section>

        <section style={{ background: '#F2EDE4', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '.5rem' }}>
              Preise für mobilen Schneider / Hotelservice
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.85rem', marginBottom: '1.5rem' }}>Hotelbesuche stimmen wir per WhatsApp ab — die Arbeit wird nach Foto berechnet</p>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(184,151,90,.2)' }}>
                  {['Leistung', 'Preis', 'Dauer'].map(h => (
                    <th key={h} style={{ textAlign: h==='Leistung'?'left':'right', padding: '.7rem .8rem', fontSize: '.7rem', letterSpacing: '.18em', textTransform: 'uppercase', color: '#B8975A', fontWeight: 500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Anfahrt','Per WhatsApp','—'],
                  ['Hosen kürzen','ab ₺200 (≈€4)',TURN],
                  ['Reißverschluss wechseln','ab ₺300 (≈€5; Mantel / Leder ebenso)',TURN],
                  ['Kleid enger machen','ab ₺200 (≈€4)',TURN],
                  ['Jacke enger machen','ab ₺400 (≈€7)',TURN],
                  ['Ärmel kürzen','ab ₺200 (≈€4)',TURN],
                  ['Abendkleid reparieren','nach Foto',TURN],
                  ['Brautkleid ändern (kein Brautkleid-Nähen)','nach Foto','Dauer je nach Umfang'],
                  ['Riss reparieren','per Foto',TURN],
                ].map(([s, p, t], i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(60,40,20,.06)', background: i % 2 ? 'rgba(184,151,90,.02)' : '#fff' }}>
                    <td style={{ padding: '.85rem .8rem', fontSize: '.88rem' }}>{s}</td>
                    <td style={{ padding: '.85rem .8rem', fontSize: '.88rem', color: '#8A6E3E', fontWeight: 600, textAlign: 'right' }}>{p}</td>
                    <td style={{ padding: '.85rem .8rem', fontSize: '.78rem', color: '#6B5F53', textAlign: 'right' }}>{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ background: '#FAF7F2', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '2rem' }}>
              Mobiler Schneider Antalya — Häufig gestellte Fragen
            </h2>
            {FAQ.map(([q, a], i) => (
              <details key={i} style={{ borderBottom: '1px solid rgba(184,151,90,.1)', padding: '1rem 0' }}>
                <summary style={{ cursor: 'pointer', fontSize: '.93rem', fontWeight: 500, color: '#1C1814', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {q} <span style={{ color: '#B8975A', fontSize: '1.2rem', fontWeight: 300 }}>+</span>
                </summary>
                <p style={{ marginTop: '.8rem', fontSize: '.84rem', color: '#6B5F53', lineHeight: 1.85 }}>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <OrnekGorselSeridi konu="bolge" lang="de" tema="acik" anahtarlar={['eve-gelen-terzi', 'abiye-askida', 'erkek-takim-olcu', 'abiye-elbise-atolye']} />

        <section style={{ background: '#B8975A', padding: '4rem 1.5rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '2rem', color: '#1C1814', marginBottom: '.8rem' }}>
            Jetzt Schneider buchen
          </h2>
          <p style={{ color: 'rgba(255,255,255,.85)', marginBottom: '2rem', fontSize: '.92rem' }}>
            Standort teilen — wir bestätigen den Termin und liefern zu Ihnen
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer"
              style={{ background: '#15803d', color: '#fff', padding: '1rem 2.5rem', fontWeight: 700, textDecoration: 'none', fontSize: '.92rem', borderRadius: '4px' }}>
              💬 WhatsApp — Standort senden
            </a>
            <a href={`tel:${PHONE_E164}`}
              style={{ background: 'rgba(255,255,255,.35)', color: '#1C1814', border: '1px solid rgba(28,24,20,.5)', padding: '1rem 2rem', textDecoration: 'none', fontSize: '.92rem', borderRadius: '4px' }}>
              <span className="ico-tel" aria-hidden="true" /> {PHONE}
            </a>
          </div>
          <p style={{ marginTop: '1.2rem', fontSize: '.78rem', color: 'rgba(255,255,255,.7)' }}>
            Täglich geöffnet · 08:00–23:00
          </p>
        </section>

        <section style={{ padding: '2.5rem 1.5rem', background: '#F2EDE4' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto' }}>
            <p style={{ fontSize: '.72rem', letterSpacing: '.18em', textTransform: 'uppercase', color: '#B8975A', marginBottom: '1rem' }}>Ähnliche Seiten</p>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
              {[
                ['English — Mobile Tailor', '/en/hotel-tailor-antalya'],
                ['Русский — Выездной портной', '/ru/vyezdnoy-portnoy-antalya'],
                ['Türkçe — Eve Gelen Terzi', '/terzi/eve-gelen-terzi-antalya'],
                ['Schneider in Kemer', '/de/schneider-service-hotel-antalya/kemer'],
                ['Schneider in Hurma', '/de/schneider-antalya/hurma'],
                ['Schneider in Liman', '/de/schneider-antalya/liman'],
                ['Schneider in Sarısu', '/de/schneider-antalya/sarisu'],
                ['Schneider in Altınkum', '/de/schneider-antalya/altinkum'],
                ['Schneider in Siteler', '/de/schneider-antalya/siteler'],
                ['Schneider in Toros', '/de/schneider-antalya/toros'],
                ['Schneider in Muratpaşa', '/de/schneider-service-hotel-antalya/muratpasa'],
                ['Schneider in Lara', '/de/schneider-service-hotel-antalya/lara'],
                ['Schneider in Güzeloba', '/de/schneider-service-hotel-antalya/guzeloba'],
                ['Schneider in Kundu', '/de/schneider-service-hotel-antalya/kundu'],
                ['Schneider in Belek', '/de/schneider-service-hotel-antalya/belek'],
                ['Schneider in Side', '/de/schneider-service-hotel-antalya/side'],
                ['Schneider in Göynük', '/de/schneider-service-hotel-antalya/goynuk'],
                ['← Alle Leistungen', '/terzi'],
              ].map(([label, href]) => (
                <Link key={label} href={href}
                  style={{ border: '1px solid rgba(184,151,90,.25)', color: '#8A6E3E', padding: '.4rem .9rem', textDecoration: 'none', fontSize: '.78rem', borderRadius: '2px', background: '#fff' }}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString({ '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': `${PARENT_URL}#business`, name: 'TERZİ Can - Antalya Tailoring Service', url: PARENT_URL, telephone: PHONE_E164 }) }} />
      <p style={{ textAlign: 'center', padding: '1.5rem 1rem', margin: 0 }}>
        <a href="/de/schneider-fuer-urlauber-antalya" style={{ color: '#8A6E3E', fontWeight: 700 }}>Urlaub in Antalya? Fragen von Urlaubern an den Schneider →</a>
      </p>
      <ReviewsBlock lang="de" schema />
    </>
  );
}
