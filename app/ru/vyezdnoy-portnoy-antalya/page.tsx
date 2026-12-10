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
const SITE_URL = 'https://swaphubs.com/ru/vyezdnoy-portnoy-antalya';
const TR_URL = 'https://swaphubs.com/terzi/eve-gelen-terzi-antalya';
const EN_URL = 'https://swaphubs.com/en/hotel-tailor-antalya';
const DE_URL = 'https://swaphubs.com/de/schneider-service-hotel-antalya';
const PARENT_URL = 'https://swaphubs.com/terzi';
const HOME_URL = 'https://swaphubs.com';
const PHONE = '+90 531 898 64 18';
const PHONE_E164 = '+905318986418';
const WA_URL = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent('Здравствуйте, хочу вызвать выездного портного. Мой адрес: ')}`;
const TODAY = lastMod('/ru/vyezdnoy-portnoy-antalya', '2026-11-24'); // gerçek içerik tarihi (lib/lastmod.json); derleme günü değil
const TURN = `${DURATION.ru.normalShort} · ${DURATION.ru.urgentShort}`; // lib/business.ts DURATION (tek kaynak)

const HOTELS = [
  'Rixos Downtown Antalya','Regnum Carya','Kaya Palazzo Golf Resort',
  'Gloria Golf Resort','Delphin BE Grand Resort','Delphin Diva Premiere',
  'Susesi Luxury Resort','Adam & Eve Hotel','Calista Luxury Resort',
  'TUI Magic Life Belek','Ela Quality Resort','Cornelia Diamond Golf Resort',
  'Maxx Royal Belek','Maxx Royal Kemer','Titanic Mardan Palace',
  'Sheraton Cesme','Rixos Premium Belek','Crystal Sunset Luxury Resort',
  'Fame Residence Lara','Akra Hotel','Hillside Su Hotel','Lara Barut Collection',
  'Concorde De Luxe Resort','Papillon Ayscha Resort','Limak Atlantis',
];

// SSS: görünür liste ve FAQPage şeması bu tek diziden beslenir.
const FAQ: [string, string][] = [
  ['Есть ли выездной портной в Анталье?', `Да! Terzi Can приедет по любому адресу в Анталье. Напишите адрес или отель в WhatsApp. WhatsApp: ${PHONE}`],
  ['Выезжает ли портной в отель?', 'Да, выезжаем в отели во всех отельных районах, где мы работаем; детали уточняются в WhatsApp. Подшив брюк, ушив платья.'],
  ['Вы обслуживаете отели Белека?', `Да! Мы приезжаем во все отели Белека, включая Regnum, Rixos, Kaya Palazzo, Gloria, Delphin, Calista, Maxx Royal и Cornelia. WhatsApp: ${PHONE}`],
  ['Вы обслуживаете отели Лары?', `Да! Мы обслуживаем все отели Лары, включая Titanic Mardan, Delphin Diva, Fame Residence, Akra и Lara Barut Collection. WhatsApp: ${PHONE}`],
  ['Как быстро приезжает портной?', 'Мы согласуем время в WhatsApp в часы работы (ежедневно 08:00–23:00). Время приезда зависит от вашего адреса и нашего графика.'],
  ['Do you come to hotels in Antalya?', `Yes! Terzi Can serves hotels in Belek, Lara, Kemer and Side — Belek, Lara, Kemer. English-speaking tailor service. WhatsApp: ${PHONE}`],
  ['В какие отели Белека и Лары вы приезжаете?', `Мы обслуживаем все крупные отели — Rixos, Regnum, Maxx Royal, Kaya Palazzo, Delphin, Calista, Gloria, Titanic. ${HOTEL_NOTE.ru} WhatsApp: ${PHONE}`],
  ['Можно ли сделать срочный ремонт перед мероприятием?', `Да. Напишите дату мероприятия в WhatsApp — скажем, что возможно; обычная подгонка готова в тот же день, срочная — за 1–2 часа. Работаем по всей Анталье, включая отели Белека, Лары, Кемера и Аланьи. WhatsApp: ${PHONE}`],
  ['Вы говорите по-русски?', `Да — напишите нам в WhatsApp на своём языке, и мы ответим. WhatsApp: ${PHONE}`],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}#service`,
      name: 'Выездной портной Анталья — обслуживание в отеле',
      alternateName: [
        'Портной в отель Анталья','Выездной портной','Русскоговорящий портной Анталья',
        'Eve Gelen Terzi Antalya','Otele Gelen Terzi Antalya',
      ],
      description: 'Выездной портной в Анталье. Приедем в ваш отель в Белеке, Ларе, Кемере и Сиде, а также в ближайших районах Антальи. Снятие мерок, пошив и доставка к вашей двери.',
      provider: { '@type': 'LocalBusiness', '@id': `${PARENT_URL}#business`, name: 'TERZİ - Antalya Tailoring Service', telephone: PHONE_E164 },
      areaServed: [
        {name:'Antalya'},{name:'Konyaaltı'},{name:'Muratpaşa'},
        {name:'Lara'},{name:'Belek'},{name:'Kemer'},{name:'Side'},{name:'Kepez'},
      ].map(c=>({...c,'@type':'City'})),
      offers: { '@type': 'Offer', priceCurrency: 'TRY', availability: 'https://schema.org/InStock' },
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}#webpage`,
      name: 'Выездной портной Анталья · Обслуживание в отеле · Terzi Can',
      url: SITE_URL,
      description: 'Выездной портной и обслуживание в отеле в Анталье. Белек, Лара, Кемер и все районы. Срочный ремонт по договорённости. WhatsApp на вашем языке.',
      inLanguage: 'ru',
      dateModified: TODAY,
      breadcrumb: {'@id': `${SITE_URL}#breadcrumb`},
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}#breadcrumb`,
      itemListElement: [
        {position:1, name:'Terzi Can', item:HOME_URL},
        {position:2, name:'Портной Анталья', item:PARENT_URL},
        {position:3, name:'Выездной портной Анталья', item:SITE_URL},
      ].map(i=>({...i,'@type':'ListItem'})),
    },
    faqPageSchema(FAQ),
    {
      '@type': 'HowTo',
      name: 'Как работает выездной портной / обслуживание в отеле',
      step: [
        { '@type':'HowToStep', name:'Напишите в WhatsApp', text:`Отправьте геолокацию или название отеля на номер ${PHONE}.` },
        { '@type':'HowToStep', name:'Согласуйте время', text:'Мы подтвердим удобное время в WhatsApp.' },
        { '@type':'HowToStep', name:'Портной приезжает', text:'Портной приезжает по адресу, снимает мерки и забирает вещь.' },
        { '@type':'HowToStep', name:'Доставка', text:'Готовая вещь доставляется обратно; время выдачи согласуем при записи.' },
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(HOME_URL),
  title: { absolute: 'Выездное ателье в Анталье · ремонт, подгонка, пошив' },
  description: photoPrice('Выездной портной в Анталье: приедем в отель в Белеке, Ларе, Кемере. Подшив от ₺200 (≈€4), молния от ₺300, срочный ремонт. WhatsApp на вашем языке.', 'ru'),
  keywords: [
    'выездной портной Анталья','портной в отель Анталья','портной Анталья',
    'русскоговорящий портной Анталья','ателье Белек','ателье Лара',
    'ателье Кемер','срочный ремонт одежды Анталья',
    'подгонка платья Анталья отель','подгонка костюма Анталья',
  ],
  // Sahip kararı (Kasım 2026): swaphubs kendi adresinde canonical kalır; crossCanonical boşsa kendi URL'si kullanılır
  alternates: {
    canonical: crossCanonical('/ru/vyezdnoy-portnoy-antalya') ?? 'https://swaphubs.com/ru/vyezdnoy-portnoy-antalya',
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
    title: 'Выездное ателье и портной Анталья · В отель',
    description: 'Выездной портной приедет в ваш отель в Белеке, Ларе, Кемере и по всей Анталье.',
    url: SITE_URL, type: 'website', locale: 'ru_RU',
  },
  robots: { index: true, follow: true },
};

const DISTRICTS = [
  {name:'Коньяалты', time:'Район мастерской', desc:'Район мастерской Terzi Can: Хурма, Лиман, Улуч, Унджалы, Гюрсу, Огретменевлери, Арапсую', slug:'konyaalti', href:'/ru/portnoy-antalya/konyaalti'},
  {name:'Кемер', time:'Забор из отеля', desc:'Все отели Кемера — Maxx Royal Kemer, Club Med Palmiye, Rixos Sungate, Sentido Perissia', slug:'kemer', href:'/ru/vyezdnoy-portnoy-antalya/kemer'},
  {name:'Муратпаша', time:'Забор из отеля', desc:'Центр города, Калеичи, Мельтем, Ширинъялы, Фенер', slug:'muratpasa', href:'/ru/vyezdnoy-portnoy-antalya/muratpasa'},
  {name:'Лара', time:'Забор из отеля', desc:'Все отели Лары — Delphin Diva, Titanic Mardan, Fame Residence, Akra, Lara Barut Collection', slug:'lara', href:'/ru/vyezdnoy-portnoy-antalya/lara'},
  {name:'Гюзельоба', time:'Забор из отеля', desc:'Sherwood, Delphin Imperial, Adalya Elite и другие пляжные отели Гюзельобы', slug:'guzeloba', href:'/ru/vyezdnoy-portnoy-antalya/guzeloba'},
  {name:'Кунду', time:'Забор из отеля', desc:'Отели Кунду', slug:'kundu', href:'/ru/vyezdnoy-portnoy-antalya/kundu'},
  {name:'Белек', time:'Забор из отеля', desc:'Все отели Белека — Rixos, Regnum, Kaya Palazzo, Gloria, Delphin, Calista, Cornelia, Maxx Royal', slug:'belek', href:'/ru/vyezdnoy-portnoy-antalya/belek'},
  {name:'Сиде', time:'Забор из отеля', desc:'Отели Сиде, Соргуна, Кумкёй, Эвренсеки', slug:'side', href:'/ru/vyezdnoy-portnoy-antalya/side'},
  {name:'Манавгат', time:'Забор из отеля', desc:'Манавгат и курортные посёлки', slug:'manavgat', href:'/ru/portnoy-antalya/manavgat'},
  {name:'Гёйнюк', time:'Забор из отеля', desc:'Отели Гёйнюка', slug:'goynuk', href:'/ru/vyezdnoy-portnoy-antalya/goynuk'},
  {name:'Бельдиби', time:'Забор из отеля', desc:'Отели Бельдиби', slug:'beldibi', href:'/ru/portnoy-antalya/beldibi'},
  {name:'Серик / Дёшемеалты', time:'Забор из отеля', desc:'Центр Серика и окрестные деревни', slug:'serik', href:'/ru/portnoy-antalya/serik'},
  {name:'Хурма', time:'Забор вещей', desc:'Хурма, Коньяалты: район мастерской Terzi Can', slug:'hurma', href:'/ru/portnoy-antalya/hurma'},
  {name:'Лиман', time:'Забор вещей', desc:'Лиман, Коньяалты: квартиры и отели', slug:'liman', href:'/ru/portnoy-antalya/liman'},
  {name:'Сарысу', time:'Забор вещей', desc:'Сарысу, Коньяалты: квартиры и отели', slug:'sarisu', href:'/ru/portnoy-antalya/sarisu'},
  {name:'Алтынкум', time:'Забор вещей', desc:'Алтынкум, Коньяалты: квартиры и отели', slug:'altinkum', href:'/ru/portnoy-antalya/altinkum'},
  {name:'Ситлер', time:'Забор вещей', desc:'Ситлер, Коньяалты: квартиры и отели', slug:'siteler', href:'/ru/portnoy-antalya/siteler'},
  {name:'Торос', time:'Забор вещей', desc:'Торос, Коньяалты: квартиры и отели', slug:'toros', href:'/ru/portnoy-antalya/toros'},
];

export default function VyezdnoyPortnoyAntalyaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <main style={{ fontFamily: 'system-ui,sans-serif', background: '#FAF7F2', color: '#3A3028', minHeight: '100vh' }}>

        <SpeakableSchema path="/ru/vyezdnoy-portnoy-antalya" />
        <QuickActionBanner lang="ru" variant="hotel-service" />

        <nav style={{ padding: '1rem 1.5rem', fontSize: '.75rem', color: '#6B5F53', background: '#F2EDE4', borderBottom: '1px solid rgba(184,151,90,.1)' }}>
          <Link href="/" style={{ color: '#B8975A', textDecoration: 'none' }}>Terzi Can</Link>
          {' › '}
          <Link href="/terzi" style={{ color: '#B8975A', textDecoration: 'none' }}>Портной Анталья</Link>
          {' › '}
          <span>Выездной портной Анталья</span>
        </nav>

        <section style={{ background: 'linear-gradient(135deg,#1C1814 0%,#2E2820 100%)', padding: '5rem 1.5rem 4rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: `url('/gorseller/antalya-eve-otele-gelen-terzi.webp') center/cover`, opacity: .15 }} />
          <div style={{ maxWidth: '860px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
            <div style={{ fontSize: '.68rem', letterSpacing: '.3em', textTransform: 'uppercase', color: '#D4B07A', marginBottom: '1rem' }}>
              🚗 Выездной портной · Вся Анталья
            </div>
            <h1 style={{ fontFamily: 'Georgia,serif', fontSize: 'clamp(2.2rem,5vw,4rem)', fontWeight: 700, lineHeight: 1.05, color: '#fff', marginBottom: '1.2rem' }}>
              Выездной портной Анталья<br />
              <span style={{ color: '#D4B07A', fontStyle: 'italic' }}>Приедем в ваш отель</span>
            </h1>
            <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.8)', lineHeight: 1.8, maxWidth: '600px', marginBottom: '1.5rem' }}>
              <strong style={{ color: '#fff' }}>Terzi Can</strong> приезжает <strong style={{ color: '#D4B07A' }}>в любой район Антальи</strong> с выездным сервисом.
              Белек, Лара, Кемер, Сиде — все отели. Снятие мерок, пошив и доставка к вашей двери.
              Время выдачи согласуем в WhatsApp.
            </p>
            <div style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              {[
                ['🇷🇺', 'Приедем в ваш отель'],
                ['🇹🇷', 'Выезжаем на дом и в отель'],
                ['🇬🇧', 'We come to your hotel'],
                ['🇩🇪', 'Wir kommen zu Ihnen'],
              ].map(([flag, text]) => (
                <span key={flag as string} style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.65)', background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.12)', padding: '.3rem .8rem', borderRadius: '2px' }}>
                  {flag} {text}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                style={{ background: '#B8975A', color: '#1C1814', padding: '1rem 2.2rem', fontWeight: 700, textDecoration: 'none', fontSize: '.88rem', letterSpacing: '.1em', textTransform: 'uppercase' }}>
                💬 Отправить геолокацию → Портной приедет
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
              Как работает выездной портной
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.9rem', marginBottom: '2.5rem' }}>Сервис к вашей двери за 4 шага</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1px', background: '#E8E0D2' }}>
              {[
                ['📍', 'Отправьте геолокацию в WhatsApp', `Отправьте адрес или название отеля на номер ${PHONE}`],
                ['📞', 'Запись в WhatsApp', 'Мы согласуем удобное для вас время'],
                ['✂️', 'Снятие мерок на месте', 'Портной приезжает, снимает мерки и забирает вещь'],
                ['🚗', 'Доставка к вам', 'Готовая вещь доставляется к вашей двери'],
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

        <section style={{ background: '#F2EDE4', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '.5rem' }}>
              Выездной портной в ближайшие районы Антальи
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.88rem', marginBottom: '2.5rem' }}>Из нашей мастерской в Коньяалты — в ближайшие районы Антальи</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1rem' }}>
              {byPriority(DISTRICTS).map(({name, time, desc, href}) => {
                return (
                  <Link key={name} href={href} style={{ background: '#fff', border: '1px solid rgba(184,151,90,.15)', borderRadius: '2px', padding: '1.4rem', borderLeft: '3px solid #B8975A', textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.5rem' }}>
                      <strong style={{ fontFamily: 'Georgia,serif', fontSize: '1.1rem', color: '#1C1814' }}>📍 {name}</strong>
                      <span style={{ fontSize: '.7rem', color: '#B8975A', fontWeight: 600, letterSpacing: '.08em' }}>{time}</span>
                    </div>
                    <p style={{ fontSize: '.78rem', color: '#6B5F53', lineHeight: 1.6 }}>{desc}</p>
                    <p style={{ fontSize: '.72rem', color: '#B8975A', fontWeight: 600, marginTop: '.5rem' }}>Подробнее: {name} →</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section style={{ background: '#fff', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '.5rem' }}>
              Портной в отелях Антальи
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.88rem', marginBottom: '2rem' }}>
              Мы приезжаем в отели Белека, Лары, Кемера и Сиде, включая перечисленные ниже.
              Не обязательно обращаться к консьержу — просто напишите нам напрямую в WhatsApp.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem', marginBottom: '1.5rem' }}>
              {HOTELS.map(hotel => (
                <span key={hotel} style={{ fontSize: '.77rem', color: '#3A3028', background: '#F2EDE4', border: '1px solid rgba(184,151,90,.2)', padding: '.3rem .75rem', borderRadius: '2px' }}>
                  {hotel}
                </span>
              ))}
            </div>
            <p style={{ fontSize: '.8rem', color: '#6B5F53', fontStyle: 'italic' }}>
              + Все остальные отели Антальи. Просто напишите название вашего отеля в WhatsApp.
            </p>
            <div style={{ marginTop: '1.8rem' }}>
              <a href={`https://wa.me/${PHONE_E164}?text=${encodeURIComponent('Здравствуйте, нужен портной в наш отель. Наш отель: ')}`} target="_blank" rel="noopener noreferrer"
                style={{ background: '#15803d', color: '#fff', padding: '1rem 2rem', fontWeight: 700, textDecoration: 'none', fontSize: '.85rem', borderRadius: '4px', display: 'inline-block' }}>
                💬 Напишите название отеля → Портной приедет
              </a>
            </div>
          </div>
        </section>

        <section style={{ background: '#F2EDE4', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.9rem', color: '#1C1814', marginBottom: '.5rem' }}>
              Цены на выездного портного
            </h2>
            <p style={{ color: '#6B5F53', fontSize: '.85rem', marginBottom: '1.5rem' }}>Выезд в отель обсуждается в WhatsApp — работа оценивается по фото</p>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(184,151,90,.2)' }}>
                  {['Услуга', 'Цена', 'Срок'].map(h => (
                    <th key={h} style={{ textAlign: h==='Услуга'?'left':'right', padding: '.7rem .8rem', fontSize: '.7rem', letterSpacing: '.18em', textTransform: 'uppercase', color: '#B8975A', fontWeight: 500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Выезд в отель и на дом','По договорённости в WhatsApp','—'],
                  ['Подшив брюк','от ₺200 (≈€4)',TURN],
                  ['Замена молнии','от ₺300 (≈€5; пальто / кожа — так же)',TURN],
                  ['Ушив платья / пиджака','от ₺200 (≈€4)',TURN],
                  ['Укорачивание рукавов','от ₺200 (≈€4)',TURN],
                  ['Ремонт вечернего платья','по фото',TURN],
                  ['Подгонка свадебного платья (пошив не делаем)','по фото','Срок по объёму работы'],
                  ['Ремонт разрыва ткани','по фото',TURN],
                ].map(([s, p, t], i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(60,40,20,.06)', background: i % 2 ? 'rgba(184,151,90,.02)' : '#fff' }}>
                    <td style={{ padding: '.85rem .8rem', fontSize: '.88rem' }}>{s}</td>
                    <td style={{ padding: '.85rem .8rem', fontSize: '.88rem', color: p==='По договорённости в WhatsApp'?'#22c55e':'#8A6E3E', fontWeight: 600, textAlign: 'right' }}>{p}</td>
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
              Выездной портной Анталья — Часто задаваемые вопросы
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

        <OrnekGorselSeridi konu="bolge" lang="ru" tema="acik" anahtarlar={['eve-gelen-terzi', 'abiye-askida', 'erkek-takim-olcu', 'abiye-elbise-atolye']} />

        <section style={{ background: '#B8975A', padding: '4rem 1.5rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '2rem', color: '#1C1814', marginBottom: '.8rem' }}>
            Вызвать портного сейчас
          </h2>
          <p style={{ color: 'rgba(255,255,255,.85)', marginBottom: '2rem', fontSize: '.92rem' }}>
            Отправьте геолокацию — подтвердим запись и привезём готовую вещь
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer"
              style={{ background: '#15803d', color: '#fff', padding: '1rem 2.5rem', fontWeight: 700, textDecoration: 'none', fontSize: '.92rem', borderRadius: '4px' }}>
              💬 WhatsApp — Отправить геолокацию
            </a>
            <a href={`tel:${PHONE_E164}`}
              style={{ background: 'rgba(255,255,255,.35)', color: '#1C1814', border: '1px solid rgba(28,24,20,.5)', padding: '1rem 2rem', textDecoration: 'none', fontSize: '.92rem', borderRadius: '4px' }}>
              <span className="ico-tel" aria-hidden="true" /> {PHONE}
            </a>
          </div>
          <p style={{ marginTop: '1.2rem', fontSize: '.78rem', color: 'rgba(255,255,255,.7)' }}>
            Открыто ежедневно · 08:00–23:00
          </p>
        </section>

        <section style={{ padding: '2.5rem 1.5rem', background: '#F2EDE4' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto' }}>
            <p style={{ fontSize: '.72rem', letterSpacing: '.18em', textTransform: 'uppercase', color: '#B8975A', marginBottom: '1rem' }}>Похожие страницы</p>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
              {[
                ['English — Mobile Tailor', '/en/hotel-tailor-antalya'],
                ['Deutsch — Schneider Service', '/de/schneider-service-hotel-antalya'],
                ['Türkçe — Eve Gelen Terzi', '/terzi/eve-gelen-terzi-antalya'],
                ['Портной: Кемер', '/ru/vyezdnoy-portnoy-antalya/kemer'],
                ['Портной: Хурма', '/ru/portnoy-antalya/hurma'],
                ['Портной: Лиман', '/ru/portnoy-antalya/liman'],
                ['Портной: Сарысу', '/ru/portnoy-antalya/sarisu'],
                ['Портной: Алтынкум', '/ru/portnoy-antalya/altinkum'],
                ['Портной: Ситлер', '/ru/portnoy-antalya/siteler'],
                ['Портной: Торос', '/ru/portnoy-antalya/toros'],
                ['Портной: Муратпаша', '/ru/vyezdnoy-portnoy-antalya/muratpasa'],
                ['Портной: Лара', '/ru/vyezdnoy-portnoy-antalya/lara'],
                ['Портной: Гюзельоба', '/ru/vyezdnoy-portnoy-antalya/guzeloba'],
                ['Портной: Кунду', '/ru/vyezdnoy-portnoy-antalya/kundu'],
                ['Портной: Белек', '/ru/vyezdnoy-portnoy-antalya/belek'],
                ['Портной: Сиде', '/ru/vyezdnoy-portnoy-antalya/side'],
                ['Портной: Гёйнюк', '/ru/vyezdnoy-portnoy-antalya/goynuk'],
                ['← Все услуги', '/terzi'],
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString({ '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': `${PARENT_URL}#business`, name: 'TERZİ - Antalya Tailoring Service', url: PARENT_URL, telephone: PHONE_E164 }) }} />
      <p style={{ textAlign: 'center', padding: '1.5rem 1rem', margin: 0 }}>
        <a href="/ru/portnoy-dlya-turistov-antalya" style={{ color: '#8A6E3E', fontWeight: 700 }}>Отдыхаете в Анталье? Вопросы туристов о портном и ответы →</a>
      </p>
      <ReviewsBlock lang="ru" schema />
    </>
  );
}
