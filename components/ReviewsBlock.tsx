// Görünür müşteri yorumları (Google'daki gerçek yorumlar; iki Google profili). Yorum yıldızı şeması verilmez (sahip kararı, 29 Kasım 2026).
import { GOOGLE_REVIEWS, GOOGLE_PROFILE_URL, GOOGLE_REVIEW_URL_2, reviewStats } from '@/lib/reviews';

type L = 'tr' | 'en' | 'ru' | 'de' | 'es' | 'fr' | 'pl' | 'uk' | 'nl' | 'ar';
const hasLang = (x: string | string[], l: string) => (Array.isArray(x) ? x.includes(l) : x === l);
const T = {
  tr: { w: "Google'da yorum yazın", h: 'Müşteri Yorumları', on: "Google'da", rev: 'yorum', all: "Tüm yorumları Google'da gör", shown: (n: number, c: number) => `Google profillerimizde ${c} yorum var; metni doğrulanmış ${n} tanesi burada gösteriliyor.` },
  en: { w: 'Write a review on Google', h: 'Customer Reviews', on: 'on Google', rev: 'reviews', all: 'See all reviews on Google', shown: (n: number, c: number) => `Our Google profiles have ${c} reviews; the ${n} with verified text are shown here.` },
  ru: { w: 'Оставить отзыв в Google', h: 'Отзывы клиентов', on: 'в Google', rev: 'отзывов', all: 'Все отзывы в Google', shown: (n: number, c: number) => `В наших профилях Google ${c} отзывов; здесь показаны ${n} с проверенным текстом.` },
  de: { w: 'Bewertung bei Google schreiben', h: 'Kundenbewertungen', on: 'bei Google', rev: 'Bewertungen', all: 'Alle Bewertungen bei Google ansehen', shown: (n: number, c: number) => `Unsere Google-Profile haben ${c} Bewertungen; ${n} mit geprüftem Text werden hier gezeigt.` },
  es: { w: 'Escribir una opinión en Google', h: 'Opiniones de clientes', on: 'en Google', rev: 'opiniones', all: 'Ver todas las opiniones en Google', shown: (n: number, c: number) => `Nuestros perfiles de Google tienen ${c} opiniones; aquí se muestran ${n} con texto verificado.` },
  fr: { w: 'Laisser un avis sur Google', h: 'Avis clients', on: 'sur Google', rev: 'avis', all: 'Voir tous les avis sur Google', shown: (n: number, c: number) => `Nos profils Google comptent ${c} avis ; ${n} avec texte vérifié sont affichés ici.` },
  pl: { w: 'Napisz opinię w Google', h: 'Opinie klientów', on: 'w Google', rev: 'opinii', all: 'Zobacz wszystkie opinie w Google', shown: (n: number, c: number) => `Nasze profile Google mają ${c} opinii; tutaj pokazano ${n} ze zweryfikowanym tekstem.` },
  uk: { w: 'Залишити відгук у Google', h: 'Відгуки клієнтів', on: 'у Google', rev: 'відгуків', all: 'Усі відгуки в Google', shown: (n: number, c: number) => `У наших профілях Google ${c} відгуків; тут показано ${n} з перевіреним текстом.` },
  nl: { w: 'Schrijf een review op Google', h: 'Klantbeoordelingen', on: 'op Google', rev: 'beoordelingen', all: 'Alle beoordelingen op Google bekijken', shown: (n: number, c: number) => `Onze Google-profielen hebben ${c} beoordelingen; ${n} met geverifieerde tekst worden hier getoond.` },
  ar: { w: 'اكتب تقييمًا على Google', h: 'آراء العملاء', on: 'على Google', rev: 'تقييمات', all: 'عرض كل التقييمات على Google', shown: (n: number, c: number) => `لدى ملفاتنا على Google ${c} تقييمًا؛ يُعرض هنا ${n} منها بنص موثّق.` },
} as const;

// schema: sayfada işletme şeması yorumları zaten üretmiyorsa (BusinessSchema reviews=...) true ver; aynı @id'li düğüme yalnızca yorum alanlarını ekler.
export default function ReviewsBlock({ lang = 'tr', schema = false }: { lang?: L | string; schema?: boolean }) {
  const t = T[(lang in T ? lang : 'en') as L];
  const { count, average } = reviewStats();
  // Sayfa dilindeki yorumlar önce
  const list = [...GOOGLE_REVIEWS].sort((a, b) => Number(hasLang(b.lang, lang)) - Number(hasLang(a.lang, lang)));
  // Sahip kararı (29 Kasım 2026): yorum yıldızı işaretlemesi kaldırıldı; blok yalnızca görünür metin (`schema` prop'u yok sayılır).
  void schema;
  return (
    <section
      id="musteri-yorumlari"
      style={{ maxWidth: 1000, margin: '32px auto', padding: '0 16px', fontFamily: 'system-ui,-apple-system,sans-serif' }}
    >
      <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{t.h}</h2>
      <p style={{ fontSize: 14, margin: '0 0 14px', opacity: 0.85 }}>
        <span aria-hidden="true" style={{ color: '#f5a623' }}>★★★★★</span> {average} · {count} {t.rev} {t.on}
      </p>
      <p style={{ fontSize: 12, margin: '-8px 0 14px', opacity: 0.7 }}>{t.shown(list.length, count)}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 12 }}>
        {list.map(r => (
          <figure key={r.author + r.date} style={{ margin: 0, border: '1px solid rgba(128,128,128,.35)', borderRadius: 12, padding: 14 }}>
            <div style={{ color: '#f5a623', fontSize: 14 }} aria-label={`${r.rating} / 5`}>{'★'.repeat(r.rating)}</div>
            <blockquote style={{ margin: '8px 0', fontSize: 14, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{r.text}</blockquote>
            <figcaption style={{ fontSize: 12, opacity: 0.7 }}>
              {r.author} · {r.date}
            </figcaption>
          </figure>
        ))}
      </div>
      <p style={{ marginTop: 12, fontSize: 14 }}>
        <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer">{t.all}</a>
        {' · '}
        <a href={GOOGLE_REVIEW_URL_2} target="_blank" rel="noopener noreferrer">{t.w}</a>
      </p>
    </section>
  );
}
