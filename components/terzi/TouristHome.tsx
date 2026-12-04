import Link from 'next/link';
import BusinessSchema from '@/components/BusinessSchema';
import ReviewsBlock from '@/components/ReviewsBlock';
import QuickActionBanner from '@/components/QuickActionBanner';
import { PHONE_DISPLAY, PHONE_E164, waUrl } from '@/lib/business';
import { DISTRICTS, byPriority, districtUrl, isFocus } from '@/lib/seo-data';
import { FAQ_HUB } from '@/components/terzi/FaqHub';
import { TOURIST, TOURIST_PATH } from '@/components/terzi/TouristQA';
import { ONLINE_PATH } from '@/lib/intl-online';

// Ana sayfa: EN / RU / DE (turist odaklı). TR ana sayfa app/page.tsx (TerziVitrin). Dört dil hreflang ile bağlıdır.
// Olgular lib/business.ts ve faq-merkez ile aynı: başlangıç fiyatları KDV dahil, otellerle ortaklık yok, gelinlik dikimi yok.
export type HomeLang = 'en' | 'ru' | 'de';
export const HOME_PATH: Record<HomeLang | 'tr', string> = { tr: '/', en: '/en', ru: '/ru', de: '/de' };

const GREEN = '#2d8c6e', INK = '#1f2a24', TEXT = '#3b4a42', MUTED = '#6b7a72', SOFT = '#f4faf7', BORDER = '#e3ece7';
const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

interface H {
  title: string; desc: string; h1: string; label: string; short: string; waMsg: string; wa: string; navLabel: string;
  whyH: string; why: string[];
  areasH: string; areasP: string;
  qaH: string; qaMore: string;
  moreH: string; ctaH: string; ctaP: string; crumb: string;
  mainH: string; hotelLbl: string; onlineLbl: string; priceLbl: string;
}

const TXT: Record<HomeLang, H> = {
  en: {
    title: 'Antalya Tailor for Tourists: Hotel Pick-up, Repairs | Terzi Can',
    desc: 'Terzi Can, Konyaaltı Antalya since 2006: hotel pick-up and delivery, same-day repairs, dresses sewn by photo. Send a photo, get a quote. Open daily 08:00–23:00.',
    h1: 'Tailor in Antalya for Tourists: Hotel Service, Repairs and Dresses',
    label: 'Short answer',
    short: 'Terzi Can is a tailoring atelier in Hurma, Konyaaltı (Antalya), working since 2006. We pick up and deliver to hotels and homes in the areas we cover, repair and alter clothes the same day (urgent jobs in 1–2 hours) and sew dresses and clothing from your photo. Send a photo on WhatsApp (' + PHONE_DISPLAY + ') and get a quote. Open every day 08:00–23:00; payment in any currency.',
    waMsg: 'Hello, I am a tourist in Antalya. I am sending a photo of my garment. Can I get a quote?',
    wa: 'Send a photo, get a quote',
    navLabel: 'Languages',
    whyH: 'Why tourists choose us',
    why: ['Hotel and home pick-up and delivery in the areas we cover', 'Same-day repairs and alterations, urgent jobs in 1–2 hours', 'Send a photo on WhatsApp and get a price before you come', 'Pay in any currency, cash or card; prices include VAT', 'Open every day 08:00–23:00, weekends included', 'No partnership with any hotel; we serve all hotels in Antalya'],
    areasH: 'Areas and hotel districts we serve',
    areasP: 'Pick-up and delivery to hotels and homes in Konyaaltı, Lara, Belek, Side, Manavgat, Kemer and other districts. Choose your area:',
    qaH: 'Questions tourists ask', qaMore: 'All questions for tourists',
    moreH: 'More pages', ctaH: 'Send a photo, get a quote', ctaP: 'Message us on WhatsApp every day 08:00–23:00; we will confirm the price and timing.', crumb: 'Home', mainH: 'Start here', hotelLbl: 'Hotel tailor service', onlineLbl: 'Online tailor service', priceLbl: 'Prices and services',
  },
  ru: {
    title: 'Портной в Анталье для туристов: выезд в отель, ремонт | Terzi Can',
    desc: 'Terzi Can, Коньяалты, Анталья, с 2006 года: выезд в отель, ремонт в тот же день, пошив платьев по фото. Отправьте фото — узнайте цену. Ежедневно 08:00–23:00.',
    h1: 'Портной в Анталье для туристов: выезд в отель, ремонт и пошив платьев',
    label: 'Коротко',
    short: 'Terzi Can — ателье в районе Хурма, Коньяалты (Анталья), работает с 2006 года. Забираем и доставляем вещи в отели и на дом в районах обслуживания, ремонтируем и подгоняем одежду в тот же день (срочные работы — за 1–2 часа) и шьём платья и одежду по вашему фото. Отправьте фото в WhatsApp (' + PHONE_DISPLAY + ') — назовём цену. Открыто ежедневно 08:00–23:00; оплата в любой валюте.',
    waMsg: 'Здравствуйте, я турист в Анталье. Отправляю фото вещи. Подскажите цену?',
    wa: 'Отправьте фото, узнайте цену',
    navLabel: 'Языки',
    whyH: 'Почему туристы выбирают нас',
    why: ['Забор и доставка в отели и на дом в районах обслуживания', 'Ремонт и подгонка в тот же день, срочные работы — за 1–2 часа', 'Отправьте фото в WhatsApp и узнайте цену ещё до визита', 'Оплата в любой валюте, наличными или картой; цены с НДС', 'Открыто ежедневно 08:00–23:00, включая выходные', 'Ни с одним отелем нет партнёрства; обслуживаем все отели Анталии'],
    areasH: 'Районы и отельные зоны, где мы работаем',
    areasP: 'Забор и доставка в отели и на дом в Коньяалты, Ларе, Белеке, Сиде, Манавгате, Кемере и других районах. Выберите ваш район:',
    qaH: 'Вопросы, которые задают туристы', qaMore: 'Все вопросы для туристов',
    moreH: 'Другие страницы', ctaH: 'Отправьте фото — узнайте цену', ctaP: 'Пишите в WhatsApp ежедневно 08:00–23:00 — назовём цену и срок.', crumb: 'Главная', mainH: 'С чего начать', hotelLbl: 'Выезд портного в отель', onlineLbl: 'Онлайн-ателье', priceLbl: 'Цены и услуги',
  },
  de: {
    title: 'Schneider Antalya für Urlauber: Hotelservice, Reparatur | Terzi Can',
    desc: 'Terzi Can, Konyaaltı Antalya seit 2006: Abholung im Hotel, Reparatur am selben Tag, Kleider nach Foto. Foto senden, Preis erhalten. Täglich 08:00–23:00.',
    h1: 'Schneider in Antalya für Urlauber: Hotelservice, Reparatur und Kleider',
    label: 'Kurz gesagt',
    short: 'Terzi Can ist ein Schneideratelier in Hurma, Konyaaltı (Antalya) und arbeitet seit 2006. Wir holen ab und liefern in Hotels und nach Hause in unseren Einsatzgebieten, reparieren und ändern Kleidung am selben Tag (dringende Arbeiten in 1–2 Stunden) und nähen Kleider und Kleidung nach Ihrem Foto. Foto per WhatsApp senden (' + PHONE_DISPLAY + ') und einen Preis erhalten. Täglich 08:00–23:00 geöffnet; Zahlung in jeder Währung.',
    waMsg: 'Guten Tag, ich bin Urlauber in Antalya und sende ein Foto meines Kleidungsstücks. Können Sie mir einen Preis nennen?',
    wa: 'Foto senden, Preis erhalten',
    navLabel: 'Sprachen',
    whyH: 'Warum Urlauber uns wählen',
    why: ['Abholung und Lieferung ins Hotel oder nach Hause in unseren Einsatzgebieten', 'Reparatur und Änderung am selben Tag, dringende Arbeiten in 1–2 Stunden', 'Foto per WhatsApp senden und den Preis vorab erfahren', 'Zahlung in jeder Währung, bar oder mit Karte; Preise inkl. MwSt.', 'Täglich 08:00–23:00 geöffnet, auch am Wochenende', 'Keine Partnerschaft mit einem Hotel; wir bedienen alle Hotels in Antalya'],
    areasH: 'Gebiete und Hotelregionen, die wir bedienen',
    areasP: 'Abholung und Lieferung in Hotels und nach Hause in Konyaaltı, Lara, Belek, Side, Manavgat, Kemer und weiteren Stadtteilen. Wählen Sie Ihre Region:',
    qaH: 'Fragen von Urlaubern', qaMore: 'Alle Fragen für Urlauber',
    moreH: 'Weitere Seiten', ctaH: 'Foto senden, Preis erhalten', ctaP: 'Schreiben Sie täglich 08:00–23:00 per WhatsApp; wir nennen Preis und Dauer.', crumb: 'Startseite', mainH: 'Hier starten', hotelLbl: 'Schneider-Service im Hotel', onlineLbl: 'Online-Schneiderservice', priceLbl: 'Preise und Leistungen',
  },
};

export const homeMeta = (lang: HomeLang) => ({ title: TXT[lang].title, desc: TXT[lang].desc });

export default function TouristHome({ lang }: { lang: HomeLang }) {
  const t = TXT[lang];
  const f = FAQ_HUB[lang];
  const tq = TOURIST[lang];
  const path = HOME_PATH[lang];
  const wa = waUrl(t.waMsg);
  const areas = byPriority(DISTRICTS.filter((d) => isFocus(d.slug)));
  const qa = tq.qa.slice(0, 6);
  const h2 = { fontSize: 'clamp(1.3rem,3vw,1.7rem)', color: INK, margin: '0 0 .7rem', fontWeight: 800 } as const;
  const wrap = { maxWidth: 960, margin: '0 auto' } as const;
  const btn = { display: 'inline-block', background: GREEN, color: '#fff', padding: '.85rem 1.5rem', borderRadius: 10, fontWeight: 700, textDecoration: 'none' } as const;
  const btnLine = { display: 'inline-block', background: '#fff', color: INK, padding: '.85rem 1.3rem', borderRadius: 10, fontWeight: 600, textDecoration: 'none', border: `1px solid ${BORDER}` } as const;
  const chip = { border: `1px solid ${BORDER}`, borderRadius: 10, padding: '.5rem .9rem', fontSize: '.9rem', color: GREEN, fontWeight: 600, textDecoration: 'none' } as const;
  const langs: [string, string, string][] = [['tr', 'Türkçe', '/'], ['en', 'English', '/en'], ['ru', 'Русский', '/ru'], ['de', 'Deutsch', '/de']];
  return (
    <main style={{ fontFamily: FONT, color: TEXT, background: '#fff', lineHeight: 1.65 }}>
      <BusinessSchema
        path={path} name={t.h1} description={t.desc} lang={lang} lastModified="2026-12-03"
        faq={qa.map(([q, a]) => ({ q, a }))}
      />
      <QuickActionBanner lang={lang} />
      <section style={{ background: SOFT, borderBottom: `1px solid ${BORDER}`, padding: '2.2rem 1.25rem 2.4rem' }}>
        <div style={wrap}>
          <nav aria-label={t.navLabel} style={{ fontSize: '.85rem', marginBottom: '1rem', display: 'flex', gap: '.9rem', flexWrap: 'wrap' }}>
            {langs.map(([code, name, href]) => (
              code === lang
                ? <strong key={code} style={{ color: INK }}>{name}</strong>
                : <a key={code} href={href} hrefLang={code} lang={code} style={{ color: MUTED, textDecoration: 'none' }}>{name}</a>
            ))}
          </nav>
          <h1 style={{ fontSize: 'clamp(1.8rem,5vw,2.6rem)', lineHeight: 1.15, color: INK, margin: '0 0 1rem', fontWeight: 800 }}>{t.h1}</h1>
          <p style={{ fontSize: '1.05rem', maxWidth: 780, margin: '0 0 1.3rem', color: INK }}><strong>{t.label}:</strong> {t.short}</p>
          <div style={{ display: 'flex', gap: '.7rem', flexWrap: 'wrap' }}>
            <a href={wa} target="_blank" rel="noopener noreferrer" style={btn}>💬 {t.wa}</a>
            <a href={`tel:${PHONE_E164}`} style={btnLine}><span className="ico-tel" aria-hidden="true" /> {PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
      <section style={{ padding: '1.6rem 1.25rem 0' }}>
        <div style={wrap}>
          <h2 style={{ ...h2, fontSize: '1.05rem', color: MUTED, textTransform: 'uppercase', letterSpacing: '.04em' }}>{t.mainH}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem' }}>
            <Link href={tq.links[0][0]} style={{ ...btn, padding: '.7rem 1.2rem' }}>{t.hotelLbl}</Link>
            <Link href={TOURIST_PATH[lang]} style={{ ...btnLine, padding: '.7rem 1.2rem' }}>{tq.crumb}</Link>
            <Link href={ONLINE_PATH[lang]} style={{ ...btnLine, padding: '.7rem 1.2rem' }}>{t.onlineLbl}</Link>
            <Link href="/terzi" style={{ ...btnLine, padding: '.7rem 1.2rem' }}>{t.priceLbl}</Link>
          </div>
        </div>
      </section>
      <section style={{ padding: '2.4rem 1.25rem 0' }}>
        <div style={wrap}>
          <h2 style={h2}>{f.tableH}</h2>
          <div style={{ overflowX: 'auto', border: `1px solid ${BORDER}`, borderRadius: 12 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '.94rem' }}>
              <thead><tr style={{ background: SOFT, textAlign: 'left' }}>{f.cols.map((c) => <th key={c} style={{ padding: '.75rem 1rem', color: INK }}>{c}</th>)}</tr></thead>
              <tbody>
                {f.rows.map(([a, b, c]) => (
                  <tr key={a} style={{ borderTop: `1px solid ${BORDER}` }}>
                    <td style={{ padding: '.7rem 1rem' }}>{a}</td>
                    <td style={{ padding: '.7rem 1rem', color: GREEN, fontWeight: 700 }}>{b}</td>
                    <td style={{ padding: '.7rem 1rem' }}>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ margin: '.7rem 0 0', fontSize: '.88rem', color: MUTED }}>{f.tableNote}</p>
        </div>
      </section>
      <section style={{ padding: '2.4rem 1.25rem 0' }}>
        <div style={wrap}>
          <h2 style={h2}>{t.whyH}</h2>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '.4rem' }}>{t.why.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </section>
      <section style={{ padding: '2.4rem 1.25rem 0' }}>
        <div style={wrap}>
          <h2 style={h2}>{t.areasH}</h2>
          <p style={{ margin: '0 0 .8rem' }}>{t.areasP}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem' }}>
            {areas.map((d) => <Link key={d.slug} href={districtUrl(lang, d)} style={chip}>{d.name[lang]}</Link>)}
          </div>
        </div>
      </section>
      <section style={{ padding: '2.4rem 1.25rem 0' }}>
        <div style={{ ...wrap, display: 'grid', gap: '1.3rem' }}>
          <h2 style={{ ...h2, margin: 0 }}>{t.qaH}</h2>
          {qa.map(([q, a]) => (
            <article key={q}>
              <h3 style={{ fontSize: '1.1rem', color: INK, margin: '0 0 .3rem', fontWeight: 800 }}>{q}</h3>
              <p style={{ margin: 0 }}>{a}</p>
            </article>
          ))}
          <p style={{ margin: 0 }}><Link href={TOURIST_PATH[lang]} style={{ color: GREEN, fontWeight: 700 }}>{t.qaMore} →</Link></p>
        </div>
      </section>
      <section style={{ padding: '2.4rem 1.25rem 0' }}>
        <div style={wrap}>
          <h2 style={h2}>{t.moreH}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem' }}>
            {[...tq.links, ...f.links].filter(([href], i, all) => all.findIndex(([h]) => h === href) === i).map(([href, label]) => (
              <Link key={href} href={href} style={chip}>{label}</Link>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: '2.4rem 1.25rem 3rem' }}>
        <div style={{ ...wrap, background: SOFT, border: `1px solid ${BORDER}`, borderRadius: 16, padding: '1.6rem 1.3rem', textAlign: 'center' }}>
          <h2 style={{ ...h2, margin: '0 0 .4rem' }}>{t.ctaH}</h2>
          <p style={{ margin: '0 0 1rem' }}>{t.ctaP}</p>
          <a href={wa} target="_blank" rel="noopener noreferrer" style={btn}>💬 {t.wa}</a>
        </div>
      </section>
      <ReviewsBlock lang={lang} schema />
    </main>
  );
}
