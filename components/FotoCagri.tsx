'use client';
// Her sayfanın altında "Fotoğraf gönder, fiyat al" çağrısı (sahip kararı, 13 Aralık 2026): firmanın çalışma biçimi,
// tüm sayfalarda ve 10 dilde aynı cümleyle görünür. İlk HTML'de sunucuda basılır; vaat edilen süre/mesafe/fiyat yoktur.
import { usePathname } from 'next/navigation';

const WA = '905318986418';
const LANGS = ['en', 'de', 'ru', 'es', 'fr', 'pl', 'uk', 'nl', 'ar'] as const;
type L = 'tr' | (typeof LANGS)[number];

const T: Record<L, { h: string; p: string; b: string; msg: string }> = {
  tr: { h: 'Fotoğraf gönderin, fiyat alın', p: 'Kıyafetin fotoğrafını WhatsApp’tan gönderin, terziye sorun; yapılacak işe göre fiyatı öğrenin.', b: 'WhatsApp’tan fotoğraf gönder', msg: 'Merhaba, kıyafetin fotoğrafını gönderiyorum. Fiyat alabilir miyim?' },
  en: { h: 'Send a photo, get a price', p: 'Send a photo of your garment on WhatsApp and ask the tailor; get a price for the job.', b: 'Send a photo on WhatsApp', msg: 'Hello, I am sending a photo of my garment. Could I get a price?' },
  de: { h: 'Foto senden, Preis erhalten', p: 'Senden Sie ein Foto Ihres Kleidungsstücks per WhatsApp und fragen Sie den Schneider; Sie erhalten den Preis für die Arbeit.', b: 'Foto per WhatsApp senden', msg: 'Hallo, ich sende ein Foto meines Kleidungsstücks. Können Sie mir einen Preis nennen?' },
  ru: { h: 'Пришлите фото — назовём цену', p: 'Отправьте фото одежды в WhatsApp и спросите портного: назовём цену работы.', b: 'Отправить фото в WhatsApp', msg: 'Здравствуйте, отправляю фото одежды. Подскажите, пожалуйста, цену.' },
  es: { h: 'Envíe una foto y le damos el precio', p: 'Envíe por WhatsApp una foto de su prenda y consulte al sastre; le indicamos el precio del trabajo.', b: 'Enviar foto por WhatsApp', msg: 'Hola, le envío una foto de mi prenda. ¿Me puede indicar el precio?' },
  fr: { h: 'Envoyez une photo, recevez un prix', p: 'Envoyez une photo de votre vêtement sur WhatsApp et interrogez le tailleur ; vous recevez le prix du travail.', b: 'Envoyer une photo sur WhatsApp', msg: 'Bonjour, je vous envoie la photo de mon vêtement. Pouvez-vous m’indiquer le prix ?' },
  pl: { h: 'Wyślij zdjęcie, poznaj cenę', p: 'Wyślij zdjęcie ubrania przez WhatsApp i zapytaj krawca; poznasz cenę usługi.', b: 'Wyślij zdjęcie na WhatsApp', msg: 'Dzień dobry, wysyłam zdjęcie ubrania. Proszę o podanie ceny.' },
  uk: { h: 'Надішліть фото — назвемо ціну', p: 'Надішліть фото одягу у WhatsApp і запитайте кравця: назвемо ціну роботи.', b: 'Надіслати фото у WhatsApp', msg: 'Добрий день, надсилаю фото одягу. Підкажіть, будь ласка, ціну.' },
  nl: { h: 'Stuur een foto, krijg een prijs', p: 'Stuur via WhatsApp een foto van uw kledingstuk en vraag het de kleermaker; u krijgt de prijs van het werk.', b: 'Stuur een foto via WhatsApp', msg: 'Hallo, ik stuur een foto van mijn kledingstuk. Wat is de prijs?' },
  ar: { h: 'أرسل صورة واحصل على السعر', p: 'أرسل صورة القطعة عبر واتساب واسأل الخياط، واحصل على سعر العمل.', b: 'أرسل صورة عبر واتساب', msg: 'مرحباً، أرسل صورة القطعة. هل يمكنني معرفة السعر؟' },
};

function langOf(path: string): L {
  const seg = path.split('/')[1] || '';
  if ((LANGS as readonly string[]).includes(seg)) return seg as L;
  if (path.startsWith('/online-tailor-service')) return 'en';
  return 'tr';
}

const HIDE = ['/admin', '/giris', '/api', '/uye-ol'];

export default function FotoCagri() {
  const path = usePathname() || '/';
  if (HIDE.some((h) => path === h || path.startsWith(h + '/'))) return null;
  const l = langOf(path);
  const t = T[l];
  return (
    <section data-foto-cagri="" aria-label={t.h} dir={l === 'ar' ? 'rtl' : 'ltr'}
      style={{ maxWidth: 1100, margin: '1.5rem auto 0', padding: '1.1rem 1rem', textAlign: 'center', border: '1px solid #d1d5db', borderRadius: 14, background: '#f0fdf4', color: '#14532d' }}>
      <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, lineHeight: 1.25 }}>{t.h}</h2>
      <p style={{ margin: '.5rem 0 .9rem', fontSize: '.95rem', lineHeight: 1.5 }}>{t.p}</p>
      <a href={`https://wa.me/${WA}?text=${encodeURIComponent(t.msg)}`} target="_blank" rel="noopener noreferrer"
        style={{ display: 'inline-block', padding: '.75rem 1.4rem', borderRadius: 999, background: '#15803d', color: '#fff', fontWeight: 700, textDecoration: 'none' }}>
        {t.b}
      </a>
    </section>
  );
}
