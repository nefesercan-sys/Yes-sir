// Yabancı misafirler (otel / tatil) için "yakınımda terzi" bloğu: EN/RU/DE.
// variant="hedef": dilin hedef sayfasında bölüm + otel bölgesi bağlantıları.
// variant="baglanti": diğer sayfalardan hedef sayfaya tek bağlantı. Diğer dillerde hiçbir şey göstermez.
import { OTEL_BOLGELERI } from '@/lib/otel-bolgeleri';

const COPY = {
  en: {
    href: '/en/hotel-tailor-antalya', zones: '/en/hotel-tailor-antalya', zone: (n: string) => `Hotel tailor in ${n}`,
    h: 'Looking for a tailor near your hotel?',
    p: 'Send a photo of your garment and your hotel name on WhatsApp. We reply with a price, then arrange pick-up and delivery at your hotel. Garment repair and alterations, daily 08:00–23:00.',
    a: 'Tailor near your hotel in Antalya: garment repair with pick-up',
  },
  ru: {
    href: '/ru/atelie-antalya', zones: '/ru/vyezdnoy-portnoy-antalya', zone: (n: string) => `Портной в отель: ${n}`,
    h: 'Ищете ателье рядом с отелем?',
    p: 'Пришлите в WhatsApp фото вещи и название отеля. Мы назовём цену и договоримся о том, чтобы забрать и вернуть вещь в отель. Ремонт и подгонка одежды, ежедневно 08:00–23:00.',
    a: 'Ателье рядом с вашим отелем в Анталии: ремонт одежды',
  },
  de: {
    href: '/de/schneider-service-hotel-antalya', zones: '/de/schneider-service-hotel-antalya', zone: (n: string) => `Schneider in ${n}`,
    h: 'Suchen Sie eine Schneiderei in der Nähe Ihres Hotels?',
    p: 'Senden Sie uns per WhatsApp ein Foto des Kleidungsstücks und den Namen Ihres Hotels. Wir nennen den Preis und vereinbaren Abholung und Lieferung im Hotel. Reparaturen und Änderungen, täglich 08:00–23:00.',
    a: 'Änderungsschneiderei in der Nähe Ihres Hotels in Antalya',
  },
} as const;

export default function YakinTerziBlok({ lang, variant = 'baglanti' }: { lang: string; variant?: 'hedef' | 'baglanti' }) {
  if (lang !== 'en' && lang !== 'ru' && lang !== 'de') return null;
  const c = COPY[lang];
  const link = { color: '#1F6B52', fontWeight: 700, textDecoration: 'underline' } as const;
  return (
    <section lang={lang} style={{ background: '#FAF7F2', color: '#3A3028', padding: '2rem 1.5rem', lineHeight: 1.7 }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        {variant === 'hedef' ? (
          <>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '1.6rem', color: '#1C1814', margin: '0 0 .7rem' }}>{c.h}</h2>
            <p style={{ margin: '0 0 .8rem', color: '#3A3028' }}>{c.p}</p>
            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem 1.2rem', listStyle: 'none', padding: 0, margin: 0 }}>
              {OTEL_BOLGELERI.map((b) => (<li key={b.slug}><a href={`${c.zones}/${b.slug}`} style={link}>{c.zone(b.name)}</a></li>))}
            </ul>
          </>
        ) : (
          <p style={{ margin: 0 }}>🏨 <a href={c.href} style={link}>{c.a} →</a></p>
        )}
      </div>
    </section>
  );
}
