import YakinTerziBlok from '@/components/terzi/YakinTerziBlok';
import ReviewsBlock from '@/components/ReviewsBlock';
import OrnekGorselSeridi from '@/components/terzi/OrnekGorselSeridi';
import { zoneAlt } from '@/lib/intl-zones';
import { crossCanonical } from '@/lib/cross-canonical';
import type { Metadata } from 'next';
import SpeakableSchema from '@/components/SpeakableSchema';
import QuickActionBanner from '@/components/QuickActionBanner';
import BusinessSchema from '@/components/BusinessSchema';
import Link from 'next/link';
import { DURATION, HOTEL_NOTE, OG_IMAGES, OG_IMAGE_URL } from '@/lib/business';
import { byPriority } from '@/lib/seo-data';

import { photoPrice } from '@/lib/meta-fit';
const SITE_URL = 'https://swaphubs.com/en/hotel-tailor-antalya';
const TR_URL = 'https://swaphubs.com/terzi/eve-gelen-terzi-antalya';
const RU_URL = 'https://swaphubs.com/ru/vyezdnoy-portnoy-antalya';
const DE_URL = 'https://swaphubs.com/de/schneider-service-hotel-antalya';
const PARENT_URL = 'https://swaphubs.com/terzi';
const HOME_URL = 'https://swaphubs.com';
const PHONE = '+90 531 898 64 18';
const PHONE_E164 = '+905318986418';
const WA_URL = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent('Hello, I need a mobile tailor at my hotel. My location: ')}`;
const TODAY = '2026-10-04';
const TURN = `${DURATION.en.normalShort} · ${DURATION.en.urgentShort}`; // lib/business.ts DURATION (tek kaynak)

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

// SSS: görünür liste ve FAQPage şeması (BusinessSchema faq=) bu tek diziden beslenir.
const FAQ = [
  { q: 'Do you offer mobile tailor service directly to hotel rooms?', a: `Yes. Terzi Can's mobile tailor service visits hotels in our Antalya service area (Konyaaltı, Lara, Belek, Kemer, Side and nearby). Share your hotel name and room number on WhatsApp. WhatsApp: ${PHONE}` },
  { q: 'What currencies and payment methods do you accept?', a: 'Payment in any currency, cash or card, including international credit cards, contactless and mobile payments, right at your hotel. Prices include VAT.' },
  { q: 'Do you visit hotels?', a: 'Yes. We visit hotels in every hotel area we cover; arrange the time on WhatsApp. The tailoring work is priced from a photo.' },
  { q: 'Do you serve Belek and Lara luxury hotels?', a: `Yes! We regularly visit all hotels in Belek, Lara, Kundu, Kemer, and Side. WhatsApp: ${PHONE}` },
  { q: 'How fast can the tailor arrive at my hotel?', a: 'We confirm an appointment on WhatsApp during opening hours (daily 08:00–23:00). The arrival time depends on your location and our schedule.' },
  { q: 'Do your tailors speak English?', a: `Yes. We reply on WhatsApp in 10 languages, including English, Russian and German.` },
  { q: 'Do you offer a mobile tailor service in Antalya hotels?', a: `Yes. Terzi Can's mobile tailor service comes to hotels and addresses in our Antalya service area. Share your hotel name or location on WhatsApp and our tailor will come to measure, sew and deliver. WhatsApp: ${PHONE}` },
  { q: 'Which currencies and payment methods do you accept?', a: `Payment in any currency, cash or card, including international credit cards and contactless mobile payments, right at your hotel.` },
  { q: 'Which hotels do you serve in Belek, Lara and Kemer?', a: `We serve all major hotels including Rixos, Regnum, Maxx Royal, Kaya Palazzo, Delphin, Calista, Gloria and Titanic. ${HOTEL_NOTE.en} WhatsApp: ${PHONE}` },
  { q: 'Does the tailor come to the hotel?', a: `Yes, we visit hotels in every hotel area we cover. The price is confirmed on WhatsApp from a photo. WhatsApp: ${PHONE}` },
  { q: 'Can I get alterations done before an event?', a: `Yes. Tell us the date when you message us on WhatsApp and we will say what is possible; regular alterations are ready the same day and urgent jobs in 1–2 hours. We serve hotels in Belek, Lara, Kemer and across Antalya. WhatsApp: ${PHONE}` },
];
const HOWTO = {
  '@type': 'HowTo',
  name: 'How the Mobile / Hotel Tailor Service Works',
  step: [
    { '@type':'HowToStep', name:'Message us on WhatsApp', text:`Send your hotel name or room details to ${PHONE}.` },
    { '@type':'HowToStep', name:'Book a time', text:'Our English-speaking coordinator confirms a suitable time with you on WhatsApp.' },
    { '@type':'HowToStep', name:'Tailor visits your hotel', text:'Our professional tailor visits your hotel lobby or room, takes measurements and collects the garment.' },
    { '@type':'HowToStep', name:'Fast Delivery', text:'Your finished garment is delivered back to your hotel; the handover time is agreed at the appointment.' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(HOME_URL),
  title: { absolute: 'Tailor to Your Hotel, Antalya · Repairs, Alterations' },
  description: photoPrice('Hotel tailor in Antalya: Belek, Lara, Kemer. Hemming from ₺200 (≈€4), zipper from ₺300 (≈€5), same-day alterations, English-speaking tailor.', 'en'),
  keywords: [
    'mobile tailor Antalya','hotel tailor Antalya','tailor service Antalya hotel',
    'English speaking tailor Antalya','Belek hotel tailor','Lara hotel tailor',
    'Kemer hotel tailor','emergency tailor Antalya',
    'dress alteration Antalya hotel','suit alteration Antalya',
  ],
  // Sahip kararı (Kasım 2026): swaphubs kendi adresinde canonical kalır; crossCanonical boşsa kendi URL'si kullanılır
  alternates: {
    canonical: crossCanonical('/en/hotel-tailor-antalya') ?? 'https://swaphubs.com/en/hotel-tailor-antalya',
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
    title: 'Mobile Tailor Antalya · Hotel Tailor Service',
    description: 'Mobile tailor service to your hotel in Belek, Lara, Kemer, Side and nearby districts. Accepts foreign currencies & cards.',
    url: SITE_URL, type: 'website', locale: 'en_US',
  },
  robots: { index: true, follow: true },
};

const DISTRICTS = [
  {name:'Konyaaltı', time:'Workshop area', desc:'Terzi Can workshop area: Hurma, Liman, Uluç, Uncalı, Gürsu, Öğretmenevleri, Arapsuyu', slug:'konyaalti', href:'/en/tailor-antalya/konyaalti'},
  {name:'Kemer', time:'Hotel pick-up', desc:'All Kemer hotels — Maxx Royal Kemer, Club Med Palmiye, Rixos Sungate, Sentido Perissia', slug:'kemer', href:'/en/hotel-tailor-antalya/kemer'},
  {name:'Muratpaşa', time:'Hotel pick-up', desc:'City centre, Kaleiçi, Meltem, Şirinyalı, Fener', slug:'muratpasa', href:'/en/hotel-tailor-antalya/muratpasa'},
  {name:'Lara', time:'Hotel pick-up', desc:'All Lara hotels — Delphin Diva, Titanic Mardan, Fame Residence, Akra, Lara Barut Collection', slug:'lara', href:'/en/hotel-tailor-antalya/lara'},
  {name:'Güzeloba', time:'Hotel pick-up', desc:'Sherwood, Delphin Imperial, Adalya Elite and other Güzeloba beachfront hotels', slug:'guzeloba', href:'/en/hotel-tailor-antalya/guzeloba'},
  {name:'Kundu', time:'Hotel pick-up', desc:'Hotels in Kundu', slug:'kundu', href:'/en/hotel-tailor-antalya/kundu'},
  {name:'Belek', time:'Hotel pick-up', desc:'All Belek hotels — Rixos, Regnum, Kaya Palazzo, Gloria, Delphin, Calista, Cornelia, Maxx Royal', slug:'belek', href:'/en/hotel-tailor-antalya/belek'},
  {name:'Side', time:'Hotel pick-up', desc:'Side, Sorgun, Kumköy, Evrenseki hotels', slug:'side', href:'/en/hotel-tailor-antalya/side'},
  {name:'Manavgat', time:'Hotel pick-up', desc:'Manavgat and its holiday areas', slug:'manavgat', href:'/en/tailor-antalya/manavgat'},
  {name:'Göynük', time:'Hotel pick-up', desc:'Hotels in Göynük', slug:'goynuk', href:'/en/hotel-tailor-antalya/goynuk'},
  {name:'Beldibi', time:'Hotel pick-up', desc:'Hotels in Beldibi', slug:'beldibi', href:'/en/tailor-antalya/beldibi'},
  {name:'Serik / Döşemealtı', time:'Hotel pick-up', desc:'Serik center and surrounding villages', slug:'serik', href:'/en/tailor-antalya/serik'},
  {name:'Hurma', time:'Home & hotel pick-up', desc:'Hurma, Konyaaltı: the Terzi Can workshop neighbourhood', slug:'hurma', href:'/en/tailor-antalya/hurma'},
  {name:'Liman', time:'Home & hotel pick-up', desc:'Liman, Konyaaltı: homes, apartments and hotels', slug:'liman', href:'/en/tailor-antalya/liman'},
  {name:'Sarısu', time:'Local pick-up', desc:'Sarısu, Konyaaltı: homes, apartments and hotels', slug:'sarisu', href:'/en/tailor-antalya/sarisu'},
  {name:'Altınkum', time:'Local pick-up', desc:'Altınkum, Konyaaltı: homes, apartments and hotels', slug:'altinkum', href:'/en/tailor-antalya/altinkum'},
  {name:'Siteler', time:'Local pick-up', desc:'Siteler, Konyaaltı: homes, apartments and hotels', slug:'siteler', href:'/en/tailor-antalya/siteler'},
  {name:'Toros', time:'Local pick-up', desc:'Toros, Konyaaltı: homes, apartments and hotels', slug:'toros', href:'/en/tailor-antalya/toros'},
];

export default function HotelTailorAntalyaPage() {
  return (
    <>
      <BusinessSchema
        path='/en/hotel-tailor-antalya'
        name='Mobile Tailor Antalya · Hotel Tailor Service · Terzi Can'
        description='Mobile and hotel tailor service in Antalya. We come to your hotel in Belek, Lara, Kemer, Side — Konyaaltı and nearby districts. Measurement, tailoring and delivery to your door. Accepts EUR, USD, RUB, TRY and cards.'
        lang={'en'}
        lastModified={TODAY}
        breadcrumbs={[{ name: 'Terzi Can', path: '/terzi' }, { name: 'Mobile Tailor Antalya', path: '/en/hotel-tailor-antalya' }]}
        faq={FAQ}
        areaServed={['Konyaaltı','Muratpaşa','Kepez','Lara','Belek','Kemer','Side','Antalya']}
        extra={[HOWTO]}
      />
      <main style={{ fontFamily: 'system-ui,sans-serif', background: '#FAF7F2', color: '#3A3028', minHeight: '100vh' }}>

        <SpeakableSchema path="/en/hotel-tailor-antalya" />
        <QuickActionBanner lang="en" variant="hotel-service" />

        <nav style={{ padding: '1rem 1.5rem', fontSize: '.75rem', color: '#6B5F53', background: '#F2EDE4', borderBottom: '1px solid rgba(184,151,90,.1)' }}>
          <Link href="/" style={{ color: '#B8975A', textDecoration: 'none' }}>Terzi Can</Link>
          {' › '}
          <Link href="/terzi" style={{ color: '#B8975A', textDecoration: 'none' }}>Antalya Tailor</Link>
          {' › '}
          <span>Mobile Tailor Antalya</span>
        </nav>

        {/* HERO SECTION WITH IMAGE SEO & TRUST BADGES */}
        <section style={{ background: 'linear-gradient(135deg,#1C1814 0%,#2E2820 100%)', padding: '5rem 1.5rem 4rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '.68rem', letterSpacing: '.3em', textTransform: 'uppercase', color: '#D4B07A', marginBottom: '1rem' }}>
                Hotel Tailor Service · Konyaaltı & Nearby
              </div>
              <h1 style={{ fontFamily: 'Georgia,serif', fontSize: 'clamp(2.2rem,5vw,4rem)', fontWeight: 700, lineHeight: 1.05, color: '#fff', marginBottom: '1.2rem' }}>
                Mobile Tailor Antalya<br />
                <span style={{ color: '#D4B07A', fontStyle: 'italic' }}>We Come to Your Hotel</span>
              </h1>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.8)', lineHeight: 1.8, maxWidth: '600px', marginBottom: '1.5rem' }}>
                <strong style={{ color: '#fff' }}>Terzi Can</strong> comes directly to your hotel room or lobby across <strong style={{ color: '#D4B07A' }}>Belek, Lara, Kemer, and Side</strong>. 
                Professional measurement, emergency dress alterations, suit repairs, and delivery back to your room. 
                <span style={{ display: 'block', marginTop: '.5rem', color: '#D4B07A', fontSize: '.9rem' }}>💳 Payment in any currency — cash or card.</span>
              </p>

              {/* Trust Badges */}
              <div style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                {[
                  ['📍', 'Find Us on Google Maps'],
                  ['🏨', 'All Hotels Covered'],
                  ['💳', 'Any currency / cash / card'],
                  ['⚡', 'Delivered to Your Room'],
                ].map(([icon, text]) => (
                  <span key={icon} style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.8)', background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.15)', padding: '.35rem .8rem', borderRadius: '4px' }}>
                    {icon} {text}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                  style={{ background: '#15803d', color: '#fff', padding: '1rem 2.2rem', fontWeight: 700, textDecoration: 'none', fontSize: '.88rem', letterSpacing: '.1em', textTransform: 'uppercase', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', gap: '.5rem' }}>
                  💬 WhatsApp — Call Tailor to Hotel
                </a>
                <a href={`tel:${PHONE_E164}`}
                  style={{ border: '1px solid rgba(255,255,255,.3)', color: '#fff', padding: '1rem 1.8rem', textDecoration: 'none', fontSize: '.88rem', borderRadius: '4px' }}>
                  <span className="ico-tel" aria-hidden="true" /> {PHONE}
                </a>
              </div>
            </div>

            {/* Image SEO Element */}
            <div style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', border: '1px solid rgba(184,151,90,0.3)' }}>
              <img 
                src="/gorseller/antalya-eve-otele-gelen-terzi.webp" 
                alt="Tailor with measuring tape and garment bag, hotel visit service in Antalya (illustrative image)" 
                width={800} height={360} loading="lazy" decoding="async"
                style={{ width: '100%', height: '360px', objectFit: 'cover', display: 'block' }}
              />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', padding: '1.5rem 1rem 1rem', color: '#fff', fontSize: '.8rem' }}>
                📍 Serving Luxury Hotels across Belek, Lara, Kemer & Kundu
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section style={{ background: '#fff', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '.6rem' }}>
              How the Hotel Tailor Service Works
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.9rem', marginBottom: '2.5rem' }}>Seamless tailoring service delivered to your hotel in 4 easy steps</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1px', background: '#E8E0D2' }}>
              {[
                ['📍', 'Message on WhatsApp', `Send your hotel name and room or request to ${PHONE}`],
                ['📞', 'Quick Confirmation', 'We confirm an appointment time on WhatsApp in English'],
                ['✂️', 'Tailor Visits Hotel', 'Our professional mobile tailor visits your hotel room or lobby'],
                ['🚗', 'Room Delivery', 'Finished garment delivered back to your hotel door'],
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

        <YakinTerziBlok lang="en" variant="hedef" />
        {/* DISTRICTS */}
        <section style={{ background: '#F2EDE4', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '.5rem' }}>
              Hotel Tailor Service Across Konyaaltı & Nearby Districts
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.88rem', marginBottom: '2.5rem' }}>Pick-up and delivery to every resort region we cover</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1rem' }}>
              {byPriority(DISTRICTS).map(({name, time, desc, href}) => {
                return (
                  <Link key={name} href={href} style={{ background: '#fff', border: '1px solid rgba(184,151,90,.15)', borderRadius: '2px', padding: '1.4rem', borderLeft: '3px solid #B8975A', textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.5rem' }}>
                      <strong style={{ fontFamily: 'Georgia,serif', fontSize: '1.1rem', color: '#1C1814' }}>📍 {name}</strong>
                      <span style={{ fontSize: '.7rem', color: '#B8975A', fontWeight: 600, letterSpacing: '.08em' }}>{time}</span>
                    </div>
                    <p style={{ fontSize: '.78rem', color: '#6B5F53', lineHeight: 1.6 }}>{desc}</p>
                    <p style={{ fontSize: '.72rem', color: '#B8975A', fontWeight: 600, marginTop: '.5rem' }}>View {name} →</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOTELS LIST */}
        <section style={{ background: '#fff', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '.5rem' }}>
              Hotels in Our Antalya Service Area
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.88rem', marginBottom: '2rem' }}>
              Examples of hotels in the areas we serve (we are not affiliated with them). No need to consult the concierge desk — message us directly on WhatsApp for fast service.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem', marginBottom: '1.5rem' }}>
              {HOTELS.map(hotel => (
                <span key={hotel} style={{ fontSize: '.77rem', color: '#3A3028', background: '#F2EDE4', border: '1px solid rgba(184,151,90,.2)', padding: '.3rem .75rem', borderRadius: '2px' }}>
                  {hotel}
                </span>
              ))}
            </div>
            <p style={{ fontSize: '.8rem', color: '#6B5F53', fontStyle: 'italic' }}>
              + Any other hotel or villa in Antalya region. Just tell us your hotel name via WhatsApp.
            </p>
            <div style={{ marginTop: '1.8rem' }}>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                style={{ background: '#15803d', color: '#fff', padding: '1rem 2rem', fontWeight: 700, textDecoration: 'none', fontSize: '.85rem', borderRadius: '4px', display: 'inline-block' }}>
                💬 Tell Us Your Hotel Name → Tailor Dispatched
              </a>
            </div>
          </div>
        </section>

        {/* PRICES & CURRENCY ACCEPTANCE */}
        <section style={{ background: '#F2EDE4', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '.5rem' }}>
              Transparent Pricing (any currency)
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.85rem', marginBottom: '1.5rem' }}>Hotel visits and measurements are arranged on WhatsApp — the price is confirmed from a photo.</p>
            <style>{`@media(max-width:480px){.fiyat-tablo th,.fiyat-tablo td{padding:.6rem .25rem!important;letter-spacing:0!important;font-size:.74rem!important;overflow-wrap:anywhere}}`}</style>
            <table className="fiyat-tablo" style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(184,151,90,.2)' }}>
                  {['Service', 'Price (TRY / EUR)', 'Turnaround'].map(h => (
                    <th key={h} style={{ textAlign: h==='Service'?'left':'right', padding: '.7rem .8rem', fontSize: '.7rem', letterSpacing: '.18em', textTransform: 'uppercase', color: '#B8975A', fontWeight: 500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Hotel Visit / Measurement','Arranged on WhatsApp','—'],
                  ['Trouser / Pant Hemming','from ₺200 (≈€4)',TURN],
                  ['Zipper Replacement','from ₺300 (≈€5; coat / leather too)',TURN],
                  ['Dress Alteration','from ₺200 (≈€4)',TURN],
                  ['Jacket Alteration','from ₺400 (≈€7)',TURN],
                  ['Sleeve Shortening','from ₺200 (≈€4)',TURN],
                  ['Evening Gown Repair','by photo',TURN],
                  ['Wedding Dress Alteration (no wedding dress sewing)','by photo','Time depends on the work'],
                  ['Tear Repair','by photo',TURN],
                ].map(([s, p, t], i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(60,40,20,.06)', background: i % 2 ? 'rgba(184,151,90,.02)' : '#fff' }}>
                    <td style={{ padding: '.85rem .8rem', fontSize: '.88rem' }}>{s}</td>
                    <td style={{ padding: '.85rem .8rem', fontSize: '.88rem', color: '#8A6E3E', fontWeight: 600, textAlign: 'right' }}>{p}</td>
                    <td style={{ padding: '.85rem .8rem', fontSize: '.78rem', color: '#6B5F53', textAlign: 'right' }}>{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: '1rem', fontSize: '.8rem', color: '#6B5F53', textAlign: 'center' }}>
              💳 Payment in any currency: cash or card (contactless accepted). Prices include VAT.
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section style={{ background: '#FAF7F2', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '2rem' }}>
              Mobile & Hotel Tailor Antalya — FAQ
            </h2>
            {FAQ.map(({ q, a }, i) => (
              <details key={i} style={{ borderBottom: '1px solid rgba(184,151,90,.1)', padding: '1rem 0' }}>
                <summary style={{ cursor: 'pointer', fontSize: '.93rem', fontWeight: 500, color: '#1C1814', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {q} <span style={{ color: '#B8975A', fontSize: '1.2rem', fontWeight: 300 }}>+</span>
                </summary>
                <p style={{ marginTop: '.8rem', fontSize: '.84rem', color: '#6B5F53', lineHeight: 1.85 }}>{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA SECTION */}
        <OrnekGorselSeridi konu="bolge" lang="en" tema="acik" anahtarlar={['eve-gelen-terzi', 'abiye-askida', 'erkek-takim-olcu', 'abiye-elbise-atolye']} />

        <section style={{ background: '#B8975A', padding: '4rem 1.5rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '2rem', color: '#1C1814', marginBottom: '.8rem' }}>
            Need an Urgent Tailor at Your Hotel?
          </h2>
          <p style={{ color: 'rgba(255,255,255,.85)', marginBottom: '2rem', fontSize: '.92rem' }}>
            Send your hotel name on WhatsApp — we confirm your appointment and deliver back to your room.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer"
              style={{ background: '#15803d', color: '#fff', padding: '1rem 2.5rem', fontWeight: 700, textDecoration: 'none', fontSize: '.92rem', borderRadius: '4px' }}>
              💬 WhatsApp — Dispatch Tailor to Hotel
            </a>
            <a href={`tel:${PHONE_E164}`}
              style={{ background: 'rgba(255,255,255,.35)', color: '#1C1814', border: '1px solid rgba(28,24,20,.5)', padding: '1rem 2rem', textDecoration: 'none', fontSize: '.92rem', borderRadius: '4px' }}>
              <span className="ico-tel" aria-hidden="true" /> {PHONE}
            </a>
          </div>
          <p style={{ marginTop: '1.2rem', fontSize: '.78rem', color: 'rgba(255,255,255,.7)' }}>
            Open daily · 08:00–23:00 · English, Russian, German & Turkish spoken
          </p>
        </section>

        {/* RELATED LINKS */}
        <section style={{ padding: '2.5rem 1.5rem', background: '#F2EDE4' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto' }}>
            <p style={{ fontSize: '.72rem', letterSpacing: '.18em', textTransform: 'uppercase', color: '#B8975A', marginBottom: '1rem' }}>Related Pages & Languages</p>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
              {[
                ['Русский — Выездной портной', '/ru/vyezdnoy-portnoy-antalya'],
                ['Deutsch — Schneider Service', '/de/schneider-service-hotel-antalya'],
                ['Türkçe — Eve Gelen Terzi', '/terzi/eve-gelen-terzi-antalya'],
                ['Kemer Hotel Tailor', '/en/hotel-tailor-antalya/kemer'],
                ['Tailor in Hurma', '/en/tailor-antalya/hurma'],
                ['Tailor in Liman', '/en/tailor-antalya/liman'],
                ['Tailor in Sarısu', '/en/tailor-antalya/sarisu'],
                ['Tailor in Altınkum', '/en/tailor-antalya/altinkum'],
                ['Tailor in Siteler', '/en/tailor-antalya/siteler'],
                ['Tailor in Toros', '/en/tailor-antalya/toros'],
                ['Muratpaşa Hotel Tailor', '/en/hotel-tailor-antalya/muratpasa'],
                ['Lara Hotel Tailor', '/en/hotel-tailor-antalya/lara'],
                ['Güzeloba Hotel Tailor', '/en/hotel-tailor-antalya/guzeloba'],
                ['Kundu Hotel Tailor', '/en/hotel-tailor-antalya/kundu'],
                ['Belek Hotel Tailor', '/en/hotel-tailor-antalya/belek'],
                ['Side Hotel Tailor', '/en/hotel-tailor-antalya/side'],
                ['Göynük Hotel Tailor', '/en/hotel-tailor-antalya/goynuk'],
                ['← Konyaaltı & Nearby Services', '/terzi'],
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
      <p style={{ textAlign: 'center', padding: '1.5rem 1rem', margin: 0 }}>
        <a href="/en/tailor-for-tourists-antalya" style={{ color: '#8A6E3E', fontWeight: 700 }}>Visiting Antalya? Tailor questions from tourists, answered →</a>
      </p>
      <ReviewsBlock lang="en" schema />
    </>
  );
}
