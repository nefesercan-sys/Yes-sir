// Ana sayfa üst bloğu: /terzi, yabancı dil sayfaları ve turist/otel bölgesi sayfaları.
import Link from 'next/link';
import { OTEL_BOLGELERI } from '@/lib/otel-bolgeleri';
import { HOTEL_BASE } from '@/lib/seo-data';

const DILLER = [
  { lang: 'en', base: HOTEL_BASE.en, ana: 'Hotel tailor in Antalya', bolge: (n: string) => `Hotel tailor ${n}`, diger: [['/online-tailor-service', 'Online tailor service']] },
  { lang: 'ru', base: HOTEL_BASE.ru, ana: 'Портной в отель в Анталии', bolge: (n: string) => `Портной в отель: ${n}`, diger: [['/ru/atelie-antalya', 'Ателье в Анталии']] },
  { lang: 'de', base: HOTEL_BASE.de, ana: 'Schneider-Service im Hotel in Antalya', bolge: (n: string) => `Schneider in ${n}`, diger: [['/de/online-schneiderservice-antalya', 'Online-Schneiderservice']] },
] as const;

const link = { display: 'inline-block', padding: '.55rem .9rem', border: '1px solid currentColor', borderRadius: 999, color: 'inherit', textDecoration: 'none', fontSize: '.9rem' } as const;
const satir = { display: 'flex', flexWrap: 'wrap', gap: '.5rem', margin: '.5rem 0 0' } as const;

export default function OtelTuristOne() {
  return (
    <section className="tv-sec" aria-labelledby="tv-otel-baslik">
      <h2 id="tv-otel-baslik">Turistler ve otel misafirleri için terzi</h2>
      <p><Link href="/terzi" style={{ ...link, fontWeight: 700 }}>Antalya terzi hizmetleri: tüm sayfalar →</Link></p>
      {DILLER.map((d) => (
        <div key={d.lang} lang={d.lang} style={{ marginTop: '1.2rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.05rem' }}><Link href={d.base} style={{ color: 'inherit' }}>{d.ana} →</Link></h3>
          <div style={satir}>
            {OTEL_BOLGELERI.map((b) => (<Link key={b.slug} href={`${d.base}/${b.slug}`} style={link}>{d.bolge(b.name)}</Link>))}
            {d.diger.map(([h, t]) => (<Link key={h} href={h} style={link}>{t}</Link>))}
          </div>
        </div>
      ))}
    </section>
  );
}
