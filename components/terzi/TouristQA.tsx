import Link from 'next/link';
import BusinessSchema from '@/components/BusinessSchema';
import ReviewsBlock from '@/components/ReviewsBlock';
import QuickActionBanner from '@/components/QuickActionBanner';
import { PHONE_DISPLAY, PHONE_E164, waUrl } from '@/lib/business';

// Turist soruları sayfası (EN/RU/DE): her soru kendi başlığında, cevap görünür (yapay zeka asistanları ve
// arama motorları cevabı tek başına alabilsin diye <details> içinde gizlenmez). Görünen metin = FAQPage şeması (aynı dizi).
// Olgular lib/business.ts ve lib/faq-merkez-intl.ts ile aynıdır: fiyatlar başlangıç fiyatı, KDV dahil, otellerle ortaklık yok,
// gelinlik dikimi yok (yalnızca tadilat), dikimde sabit fiyat yok.
export type TouristLang = 'en' | 'ru' | 'de';

export const TOURIST_PATH: Record<TouristLang, string> = {
  en: '/en/tailor-for-tourists-antalya',
  ru: '/ru/portnoy-dlya-turistov-antalya',
  de: '/de/schneider-fuer-urlauber-antalya',
};

const GREEN = '#2d8c6e', INK = '#1f2a24', TEXT = '#3b4a42', MUTED = '#6b7a72', SOFT = '#f4faf7', BORDER = '#e3ece7';
const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

interface L10n {
  home: string; crumb: string; h1: string; label: string; short: string; waMsg: string; wa: string;
  qa: ReadonlyArray<readonly [string, string]>;
  linksH: string; links: [string, string][]; ctaH: string; ctaP: string; title: string; desc: string;
}

export const TOURIST: Record<TouristLang, L10n> = {
  en: {
    home: 'Antalya Tailor', crumb: 'Tailor for tourists',
    h1: 'Tailor in Antalya for Tourists: Hotel Service, Repairs, Dresses, Prices',
    label: 'Short answer',
    short: 'Terzi Can, in Hurma, Konyaaltı (Antalya), has worked since 2006 and comes to hotels and homes in the areas it covers. Send a photo on WhatsApp (' + PHONE_DISPLAY + ') and get a price. Regular repairs and alterations are ready the same day, urgent jobs in 1–2 hours. Open every day 08:00–23:00; payment in any currency.',
    waMsg: 'Hello, I am a tourist in Antalya. I am sending a photo of my garment. Can I get a price?',
    wa: 'Send a photo on WhatsApp',
    qa: [
      ['Is there a tailor in Antalya who comes to my hotel?', 'Yes. We offer pick-up, on-site measuring and delivery to hotels and homes in the areas we cover: Konyaaltı, Muratpaşa, Lara, Belek, Side, Manavgat and Kemer. Message us on WhatsApp with a photo and the name of your hotel.'],
      ['How do I get a price without visiting the workshop?', 'Send a photo of the garment on WhatsApp (' + PHONE_DISPLAY + '). You get a price quickly, every day 08:00–23:00. The final price is confirmed on WhatsApp.'],
      ['How fast can my clothes be repaired or altered on holiday?', 'Regular repairs and alterations are ready the same day. Urgent jobs take 1–2 hours depending on the job. Tell us your departure date when you write.'],
      ['Can I have a dress or women’s clothing made while I am on holiday in Antalya?', 'Yes. We sew dresses, skirts, trousers, children’s clothing and suits. There is no fixed price: it is set by your photo and the model you want, and timing depends on the design. Wedding dresses are not sewn; wedding and evening dress alterations are done.'],
      ['Which repairs and alterations do you do?', 'Hemming, waist, sleeve and length alterations, zipper replacement, jeans, coats, jackets, leather jackets and trousers, vests, evening and wedding dress alterations.'],
      ['How much does it cost?', 'Starting prices: hemming and waist, sleeve and length alterations from ₺200 (about €4); zipper replacement from ₺300 (about €5); leather alteration from ₺400 (about €7). Prices include VAT. Sewing and dress alterations are priced by photo.'],
      ['How can I pay?', 'In any currency (TRY, EUR, USD, GBP, RUB and others), in cash or by card.'],
      ['Is Terzi Can partnered with hotels?', 'No. We have no partnership with any hotel; we serve all hotels in Antalya.'],
      ['Where is the workshop and what are the opening hours?', 'Hurma Mahallesi, 07130 Konyaaltı, Antalya. Open every day, weekends included, 08:00–23:00. Phone and WhatsApp: ' + PHONE_DISPLAY + '.'],
      ['Which language can I write in?', 'You can write on WhatsApp in Turkish, English, Russian, German, Spanish, French, Polish, Ukrainian, Dutch or Arabic.'],
    ],
    linksH: 'More pages',
    links: [['/en/hotel-tailor-antalya', 'Hotel tailor Antalya'], ['/en/how-hotel-tailor-works-antalya', 'How the hotel tailor works'], ['/en/urgent-clothing-repair-antalya', 'Urgent clothing repair'], ['/en/event-outfit-alteration-antalya', 'Event outfit alteration'], ['/en/tailor-faq-antalya', 'Full FAQ'], ['/en/contact-tailor-antalya', 'Contact']],
    ctaH: 'Send a photo, get a price', ctaP: 'Message us on WhatsApp every day 08:00–23:00 and we will confirm the price and timing.',
    title: 'Tailor in Antalya for Tourists: Hotel Service and Repairs',
    desc: 'Tailor for tourists in Antalya: hotel pick-up and delivery, same-day repairs, dresses sewn by photo, starting prices incl. VAT. Send a photo, get a price.',
  },
  ru: {
    home: 'Портной Анталья', crumb: 'Портной для туристов',
    h1: 'Портной в Анталье для туристов: выезд в отель, ремонт, платья, цены',
    label: 'Коротко',
    short: 'Terzi Can в районе Хурма, Коньяалты (Анталья) работает с 2006 года и приезжает в отели и на дом в районах обслуживания. Отправьте фото в WhatsApp (' + PHONE_DISPLAY + ') — назовём цену. Обычный ремонт и подгонка готовы в тот же день, срочные работы — за 1–2 часа. Открыто ежедневно 08:00–23:00; оплата в любой валюте.',
    waMsg: 'Здравствуйте, я турист в Анталье. Отправляю фото вещи. Подскажите цену?',
    wa: 'Отправить фото в WhatsApp',
    qa: [
      ['Есть ли в Анталье портной, который приедет в мой отель?', 'Да. Мы забираем вещи, снимаем мерки на месте и доставляем в отели и на дом в районах обслуживания: Коньяалты, Муратпаша, Лара, Белек, Сиде, Манавгат и Кемер. Напишите в WhatsApp, приложите фото и название отеля.'],
      ['Как узнать цену, не приезжая в ателье?', 'Отправьте фото вещи в WhatsApp (' + PHONE_DISPLAY + '). Цену назовём быстро, ежедневно 08:00–23:00. Окончательную цену подтверждаем в WhatsApp.'],
      ['Как быстро можно починить или подогнать одежду во время отпуска?', 'Обычный ремонт и подгонка готовы в тот же день. Срочные работы — за 1–2 часа в зависимости от работы. Напишите дату вылета.'],
      ['Можно ли сшить платье или женскую одежду на время отпуска в Анталье?', 'Да. Шьём платья, юбки, брюки, детскую одежду и костюмы. Фиксированной цены нет: она зависит от фото и желаемой модели, срок — от модели. Свадебные платья не шьём; переделку свадебных и вечерних платьев делаем.'],
      ['Какой ремонт и подгонку вы делаете?', 'Подгонка длины, талии и рукавов, замена молнии, джинсы, пальто, куртки, кожаные куртки и брюки, жилеты, переделка вечерних и свадебных платьев.'],
      ['Сколько это стоит?', 'Цены от: подгонка длины, талии и рукавов — от ₺200 (около €4); замена молнии — от ₺300 (около €5); переделка кожи — от ₺400 (около €7). Цены с НДС. Пошив и переделка платьев — по фото.'],
      ['Как можно оплатить?', 'В любой валюте (TRY, EUR, USD, GBP, RUB и другие), наличными или картой.'],
      ['Партнёр ли Terzi Can каких-либо отелей?', 'Нет. Ни с одним отелем у нас нет партнёрства; мы обслуживаем все отели Анталии.'],
      ['Где ателье и часы работы?', 'Hurma Mahallesi, 07130 Konyaaltı, Antalya. Открыто ежедневно, включая выходные, 08:00–23:00. Телефон и WhatsApp: ' + PHONE_DISPLAY + '.'],
      ['На каком языке можно написать?', 'В WhatsApp можно писать по-турецки, по-английски, по-русски, по-немецки, по-испански, по-французски, по-польски, по-украински, по-нидерландски или по-арабски.'],
    ],
    linksH: 'Другие страницы',
    links: [['/ru/vyezdnoy-portnoy-antalya', 'Выездной портной в отель'], ['/ru/kak-rabotaet-vyezdnoy-portnoy-antalya', 'Как это работает'], ['/ru/srochnyy-remont-odezhdy-antalya', 'Срочный ремонт одежды'], ['/ru/podgonka-naryada-dlya-sobytiya-antalya', 'Подгонка наряда'], ['/ru/chasto-zadavaemye-voprosy-portnoy-antalya', 'Все вопросы и ответы'], ['/ru/kontakty-portnoy-antalya', 'Контакты']],
    ctaH: 'Отправьте фото — узнайте цену', ctaP: 'Пишите в WhatsApp ежедневно 08:00–23:00 — назовём цену и срок.',
    title: 'Портной в Анталье для туристов: выезд в отель и ремонт',
    desc: 'Портной для туристов в Анталье: забор и доставка в отель, ремонт в тот же день, пошив платьев по фото, цены от с НДС. Отправьте фото — назовём цену.',
  },
  de: {
    home: 'Schneider Antalya', crumb: 'Schneider für Urlauber',
    h1: 'Schneider in Antalya für Urlauber: Hotelservice, Reparatur, Kleider, Preise',
    label: 'Kurz gesagt',
    short: 'Terzi Can in Hurma, Konyaaltı (Antalya) arbeitet seit 2006 und kommt in den Einsatzgebieten ins Hotel oder nach Hause. Foto per WhatsApp senden (' + PHONE_DISPLAY + ') und einen Preis erhalten. Normale Reparaturen und Änderungen sind am selben Tag fertig, dringende in 1–2 Stunden. Täglich 08:00–23:00 geöffnet; Zahlung in jeder Währung.',
    waMsg: 'Guten Tag, ich bin Urlauber in Antalya und sende ein Foto meines Kleidungsstücks. Können Sie mir einen Preis nennen?',
    wa: 'Foto per WhatsApp senden',
    qa: [
      ['Gibt es in Antalya einen Schneider, der ins Hotel kommt?', 'Ja. Wir holen ab, nehmen vor Ort Maß und liefern in Hotels und nach Hause in unseren Einsatzgebieten: Konyaaltı, Muratpaşa, Lara, Belek, Side, Manavgat und Kemer. Schreiben Sie uns per WhatsApp mit einem Foto und dem Namen Ihres Hotels.'],
      ['Wie bekomme ich einen Preis, ohne in die Werkstatt zu kommen?', 'Senden Sie ein Foto des Kleidungsstücks per WhatsApp (' + PHONE_DISPLAY + '). Sie erhalten schnell einen Preis, täglich 08:00–23:00. Der endgültige Preis wird per WhatsApp bestätigt.'],
      ['Wie schnell wird meine Kleidung im Urlaub repariert oder geändert?', 'Normale Reparaturen und Änderungen sind am selben Tag fertig. Dringende Arbeiten dauern je nach Arbeit 1–2 Stunden. Nennen Sie uns beim Schreiben Ihr Abreisedatum.'],
      ['Kann ich im Urlaub in Antalya ein Kleid oder Damenkleidung nähen lassen?', 'Ja. Wir nähen Kleider, Röcke, Hosen, Kinderkleidung und Anzüge. Es gibt keinen Festpreis: Er richtet sich nach Foto und gewünschtem Modell, die Dauer nach dem Modell. Brautkleider werden nicht genäht; Änderungen an Braut- und Abendkleidern machen wir.'],
      ['Welche Reparaturen und Änderungen machen Sie?', 'Kürzen sowie Taille-, Ärmel- und Längenänderungen, Reißverschlusswechsel, Jeans, Mäntel, Jacken, Lederjacken und -hosen, Westen, Änderung von Abend- und Brautkleidern.'],
      ['Was kostet das?', 'Preise ab: Kürzen sowie Taille-, Ärmel- und Längenänderungen ab ₺200 (ca. €4); Reißverschlusswechsel ab ₺300 (ca. €5); Lederänderungen ab ₺400 (ca. €7). Preise inkl. MwSt. Maßanfertigung und Kleideränderungen nach Foto.'],
      ['Wie kann ich bezahlen?', 'In jeder Währung (TRY, EUR, USD, GBP, RUB und weitere), bar oder mit Karte.'],
      ['Ist Terzi Can Partner von Hotels?', 'Nein. Wir haben keine Partnerschaft mit einem Hotel; wir bedienen alle Hotels in Antalya.'],
      ['Wo ist die Werkstatt und wie sind die Öffnungszeiten?', 'Hurma Mahallesi, 07130 Konyaaltı, Antalya. Täglich, auch am Wochenende, 08:00–23:00. Telefon und WhatsApp: ' + PHONE_DISPLAY + '.'],
      ['In welcher Sprache kann ich schreiben?', 'Per WhatsApp auf Türkisch, Englisch, Russisch, Deutsch, Spanisch, Französisch, Polnisch, Ukrainisch, Niederländisch oder Arabisch.'],
    ],
    linksH: 'Weitere Seiten',
    links: [['/de/schneider-service-hotel-antalya', 'Schneider-Service im Hotel'], ['/de/so-funktioniert-hotel-schneider-antalya', 'So funktioniert es'], ['/de/dringende-kleiderreparatur-antalya', 'Dringende Reparatur'], ['/de/festkleidung-aendern-antalya', 'Festkleidung ändern'], ['/de/haeufige-fragen-schneider-antalya', 'Alle häufigen Fragen'], ['/de/kontakt-schneider-antalya', 'Kontakt']],
    ctaH: 'Foto senden, Preis erhalten', ctaP: 'Schreiben Sie täglich 08:00–23:00 per WhatsApp; wir nennen Preis und Dauer.',
    title: 'Schneider in Antalya für Urlauber: Hotelservice, Reparatur',
    desc: 'Schneider für Urlauber in Antalya: Abholung und Lieferung ins Hotel, Reparatur am selben Tag, Kleider nach Foto, Preise ab inkl. MwSt. Foto senden, Preis erhalten.',
  },
};

export default function TouristQA({ lang }: { lang: TouristLang }) {
  const t = TOURIST[lang];
  const path = TOURIST_PATH[lang];
  const wa = waUrl(t.waMsg);
  const h2 = { fontSize: 'clamp(1.15rem,2.6vw,1.4rem)', color: INK, margin: '0 0 .4rem', fontWeight: 800 } as const;
  const wrap = { maxWidth: 960, margin: '0 auto' } as const;
  const btn = { display: 'inline-block', background: GREEN, color: '#fff', padding: '.85rem 1.5rem', borderRadius: 10, fontWeight: 700, textDecoration: 'none' } as const;
  const btnLine = { display: 'inline-block', background: '#fff', color: INK, padding: '.85rem 1.3rem', borderRadius: 10, fontWeight: 600, textDecoration: 'none', border: `1px solid ${BORDER}` } as const;
  return (
    <main style={{ fontFamily: FONT, color: TEXT, background: '#fff', lineHeight: 1.65 }}>
      <BusinessSchema
        path={path} name={t.h1} description={t.desc} lang={lang} lastModified="2026-12-02"
        breadcrumbs={[{ name: t.home, path: '/terzi' }, { name: t.crumb, path }]}
        faq={t.qa.map(([q, a]) => ({ q, a }))}
      />
      <QuickActionBanner lang={lang} />
      <section style={{ background: SOFT, borderBottom: `1px solid ${BORDER}`, padding: '2.2rem 1.25rem 2.4rem' }}>
        <div style={wrap}>
          <nav aria-label="breadcrumb" style={{ fontSize: '.8rem', color: MUTED, marginBottom: '1rem' }}>
            <Link href="/terzi" style={{ color: MUTED, textDecoration: 'none' }}>{t.home}</Link>{' › '}<span style={{ color: INK }}>{t.crumb}</span>
          </nav>
          <h1 style={{ fontSize: 'clamp(1.8rem,5vw,2.6rem)', lineHeight: 1.15, color: INK, margin: '0 0 1rem', fontWeight: 800 }}>{t.h1}</h1>
          <p style={{ fontSize: '1.05rem', maxWidth: 760, margin: '0 0 1.3rem', color: INK }}><strong>{t.label}:</strong> {t.short}</p>
          <div style={{ display: 'flex', gap: '.7rem', flexWrap: 'wrap' }}>
            <a href={wa} target="_blank" rel="noopener noreferrer" style={btn}>💬 {t.wa}</a>
            <a href={`tel:${PHONE_E164}`} style={btnLine}><span className="ico-tel" aria-hidden="true" /> {PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
      <section style={{ padding: '2.2rem 1.25rem 0' }}>
        <div style={{ ...wrap, display: 'grid', gap: '1.5rem' }}>
          {t.qa.map(([q, a]) => (
            <article key={q}>
              <h2 style={h2}>{q}</h2>
              <p style={{ margin: 0, fontSize: '1rem' }}>{a}</p>
            </article>
          ))}
        </div>
      </section>
      <section style={{ padding: '2.4rem 1.25rem 0' }}>
        <div style={wrap}>
          <h2 style={h2}>{t.linksH}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem' }}>
            {t.links.map(([href, label]) => (
              <Link key={href} href={href} style={{ border: `1px solid ${BORDER}`, borderRadius: 10, padding: '.55rem 1rem', fontSize: '.9rem', color: GREEN, fontWeight: 600, textDecoration: 'none' }}>{label}</Link>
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
