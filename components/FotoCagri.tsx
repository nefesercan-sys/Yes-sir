'use client';
// Her sayfanın altında "Fotoğraf gönder, fiyat al" çağrısı (sahip kararı, 13 Aralık 2026): firmanın çalışma biçimi,
// tüm sayfalarda ve 10 dilde aynı cümleyle görünür. İlk HTML'de sunucuda basılır; vaat edilen süre/mesafe/fiyat yoktur.
import { usePathname } from 'next/navigation';

const WA = '905318986418';
const TEL = '+905318986418';
const SHOW = '+90 531 898 64 18';
const LANGS = ['en', 'de', 'ru', 'es', 'fr', 'pl', 'uk', 'nl', 'ar'] as const;
type L = 'tr' | (typeof LANGS)[number];

const T: Record<L, { h: string; p: string; b: string; c: string; msg: string }> = {
  tr: { h: 'Fotoğraf gönderin veya terziye sorun, fiyat alın', p: 'Kıyafetin fotoğrafını WhatsApp’tan gönderin ya da terziye yazın veya arayın; yapılacak işe göre fiyatı öğrenin.', b: 'WhatsApp’tan fotoğraf gönderin veya yazın', c: 'Terziyi arayın', msg: 'Merhaba, kıyafetin fotoğrafını gönderiyorum. Fiyat alabilir miyim?' },
  en: { h: 'Send a photo or ask the tailor, get a price', p: 'Send a photo of your garment on WhatsApp, or message or call the tailor; get a price for the job.', b: 'Send a photo or write on WhatsApp', c: 'Call the tailor', msg: 'Hello, I am sending a photo of my garment. Could I get a price?' },
  de: { h: 'Foto senden oder den Schneider fragen, Preis erhalten', p: 'Senden Sie ein Foto per WhatsApp oder schreiben bzw. rufen Sie den Schneider an; Sie erhalten den Preis für die Arbeit.', b: 'Foto senden oder per WhatsApp schreiben', c: 'Schneider anrufen', msg: 'Hallo, ich sende ein Foto meines Kleidungsstücks. Können Sie mir einen Preis nennen?' },
  ru: { h: 'Пришлите фото или спросите портного — назовём цену', p: 'Отправьте фото одежды в WhatsApp, напишите или позвоните портному: назовём цену работы.', b: 'Отправить фото или написать в WhatsApp', c: 'Позвонить портному', msg: 'Здравствуйте, отправляю фото одежды. Подскажите, пожалуйста, цену.' },
  es: { h: 'Envíe una foto o consulte al sastre, reciba el precio', p: 'Envíe una foto de su prenda por WhatsApp, o escriba o llame al sastre; le indicamos el precio del trabajo.', b: 'Enviar foto o escribir por WhatsApp', c: 'Llamar al sastre', msg: 'Hola, le envío una foto de mi prenda. ¿Me puede indicar el precio?' },
  fr: { h: 'Envoyez une photo ou interrogez le tailleur, recevez un prix', p: 'Envoyez une photo de votre vêtement sur WhatsApp, ou écrivez ou appelez le tailleur ; vous recevez le prix du travail.', b: 'Envoyer une photo ou écrire sur WhatsApp', c: 'Appeler le tailleur', msg: 'Bonjour, je vous envoie la photo de mon vêtement. Pouvez-vous m’indiquer le prix ?' },
  pl: { h: 'Wyślij zdjęcie lub zapytaj krawca, poznaj cenę', p: 'Wyślij zdjęcie ubrania przez WhatsApp albo napisz lub zadzwoń do krawca; poznasz cenę usługi.', b: 'Wyślij zdjęcie lub napisz na WhatsApp', c: 'Zadzwoń do krawca', msg: 'Dzień dobry, wysyłam zdjęcie ubrania. Proszę o podanie ceny.' },
  uk: { h: 'Надішліть фото або запитайте кравця — назвемо ціну', p: 'Надішліть фото одягу у WhatsApp, напишіть або зателефонуйте кравцю: назвемо ціну роботи.', b: 'Надіслати фото або написати у WhatsApp', c: 'Подзвонити кравцю', msg: 'Добрий день, надсилаю фото одягу. Підкажіть, будь ласка, ціну.' },
  nl: { h: 'Stuur een foto of vraag het de kleermaker, krijg een prijs', p: 'Stuur via WhatsApp een foto van uw kledingstuk, of schrijf of bel de kleermaker; u krijgt de prijs van het werk.', b: 'Stuur een foto of schrijf via WhatsApp', c: 'Bel de kleermaker', msg: 'Hallo, ik stuur een foto van mijn kledingstuk. Wat is de prijs?' },
  ar: { h: 'أرسل صورة أو اسأل الخياط واحصل على السعر', p: 'أرسل صورة القطعة عبر واتساب، أو راسل الخياط أو اتصل به، واحصل على سعر العمل.', b: 'أرسل صورة أو اكتب عبر واتساب', c: 'اتصل بالخياط', msg: 'مرحباً، أرسل صورة القطعة. هل يمكنني معرفة السعر؟' },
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
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem', justifyContent: 'center' }}>
        <a href={`https://wa.me/${WA}?text=${encodeURIComponent(t.msg)}`} target="_blank" rel="noopener noreferrer"
          style={{ display: 'inline-block', padding: '.75rem 1.4rem', borderRadius: 999, background: '#15803d', color: '#fff', fontWeight: 700, textDecoration: 'none' }}>
          {t.b}
        </a>
        <a href={`tel:${TEL}`} dir="ltr"
          style={{ display: 'inline-block', padding: '.75rem 1.4rem', borderRadius: 999, background: '#1c1814', color: '#fff', fontWeight: 700, textDecoration: 'none' }}>
          {t.c}: {SHOW}
        </a>
      </div>
    </section>
  );
}
