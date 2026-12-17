'use client';
// Sayfa üstü ince şerit: "Fotoğraf gönder, fiyat al" · "Terziye sor" · "Alo terzi" + adrese gelen servis cümlesi.
// Rakam/süre/mesafe vaadi yok; alım-teslim ücreti bölgeye ve mesafeye göre değişir (WhatsApp'tan sorulur).
import { usePathname } from 'next/navigation';
import { SERVIS } from '@/components/AdreseServis';

const WA = '905318986418';
const HIDE = ['/admin', '/giris', '/api', '/uye-ol'];
const LANGS = ['en', 'de', 'ru', 'es', 'fr', 'pl', 'uk', 'nl', 'ar'];
const FOTO: Record<string, string> = { tr: 'Fotoğraf Gönder, Fiyat Al', en: 'Send a Photo, Get a Price', de: 'Foto senden, Preis erhalten', ru: 'Пришлите фото, узнайте цену' };
const ASK: Record<string, string> = { tr: 'Terziye Sor', en: 'Ask the Tailor', de: 'Schneider fragen', ru: 'Спросить портного' };
const ALO: Record<string, string> = { tr: 'Alo Terzi', en: 'Call the tailor', de: 'Schneider anrufen', ru: 'Позвонить портному' };
const FOTOMSG: Record<string, string> = { tr: 'Merhaba, fotoğrafını gönderiyorum, fiyat almak istiyorum.', en: 'Hello, I am sending a photo and would like a price.', de: 'Hallo, ich sende ein Foto und möchte einen Preis erfahren.', ru: 'Здравствуйте, отправляю фото, хочу узнать цену.' };
const ASKMSG: Record<string, string> = { tr: 'Merhaba, terziye bir sorum var: ', en: 'Hello, I have a question for the tailor: ', de: 'Hallo, ich habe eine Frage an den Schneider: ', ru: 'Здравствуйте, у меня вопрос к портному: ' };

export default function UstSerit() {
  const path = usePathname() || '/';
  if (HIDE.some((h) => path === h || path.startsWith(h + '/'))) return null;
  const seg = path.split('/')[1] || '';
  const l = LANGS.includes(seg) ? seg : path.startsWith('/online-tailor-service') ? 'en' : 'tr';
  const wa = (m: string) => `https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
  const b = { fontWeight: 800, fontSize: '.85rem', padding: '.4rem 1rem', borderRadius: 8, textDecoration: 'none', whiteSpace: 'nowrap' as const };
  const servis = (SERVIS as Record<string, { h: string }>)[l] ?? SERVIS.en;
  return (
    <div id="ust-serit" lang={l} dir={l === 'ar' ? 'rtl' : undefined} style={{ background: '#2C4A3E', color: '#fff', padding: '.55rem 1rem', textAlign: 'center' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '.5rem .7rem' }}>
        <a href={wa(FOTOMSG[l] ?? FOTOMSG.en)} target="_blank" rel="noopener noreferrer" style={{ ...b, background: '#0F7B3C', color: '#fff' }}>{FOTO[l] ?? FOTO.en}</a>
        <a href={wa(ASKMSG[l] ?? ASKMSG.en)} target="_blank" rel="noopener noreferrer" style={{ ...b, background: '#C9A96E', color: '#1E3329' }}>❓ {ASK[l] ?? ASK.en}</a>
        <a href="tel:+905318986418" dir="ltr" style={{ ...b, background: '#1c1814', color: '#fff' }}>📞 {ALO[l] ?? ALO.en}: +90 531 898 64 18</a>
      </div>
      <p style={{ margin: '.4rem auto 0', maxWidth: 1100, fontSize: '.85rem', lineHeight: 1.4, fontWeight: 600 }}>🚚 {servis.h}</p>
    </div>
  );
}
