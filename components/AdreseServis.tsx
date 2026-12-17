'use client';
// "Terzi servisi": uzaktaki veya gelemeyen müşteri için adresten alım, dikim/tamir, adrese teslim (sahip kararı, 17 Aralık 2026).
// Alım-teslim ücreti bölgeye ve mesafeye göre değişir; rakam, süre veya mesafe vaadi YOKTUR. Bilgi ve ücret WhatsApp'tan.
import { usePathname } from 'next/navigation';

const WA = '905318986418';
const LANGS = ['en', 'de', 'ru', 'es', 'fr', 'pl', 'uk', 'nl', 'ar'] as const;
type L = 'tr' | (typeof LANGS)[number];

export const SERVIS: Record<L, { h: string; p: string; b: string; msg: string }> = {
  tr: { h: 'Terzi servisi: adresinize gelir, alır, teslim ederiz', p: 'Uzaktaysanız veya terziye gelemiyorsanız, ürününüzü adresinizden alır, dikim ve tamiratını yapar, tekrar adresinize teslim ederiz. Önce WhatsApp’tan yazın, fotoğraf gönderin, fiyat ve bilgi alın. Alım ve teslim ücreti bölgeye ve mesafeye göre değişir.', b: 'Terzi çağır: servis ücretini sor', msg: 'Merhaba, adresimden ürün alım ve teslim (terzi servisi) hizmeti için bilgi ve servis ücreti almak istiyorum. Bölgem: ' },
  en: { h: 'Tailor service: we come to your address, collect and deliver', p: 'If you are far away or cannot visit the tailor, we collect your garment from your address, do the sewing or repair, and deliver it back. First message us on WhatsApp, send a photo, and get a price and details. The pick-up and delivery fee depends on your area and the distance.', b: 'Call the tailor: ask the service fee', msg: 'Hello, I would like information and the service fee for pick-up and delivery (tailor service) from my address. My area: ' },
  de: { h: 'Schneider-Service: wir holen ab und liefern zu Ihrer Adresse', p: 'Wenn Sie weiter entfernt sind oder nicht vorbeikommen können, holen wir Ihr Kleidungsstück an Ihrer Adresse ab, nähen oder reparieren es und liefern es zurück. Schreiben Sie uns zuerst per WhatsApp, senden Sie ein Foto und erhalten Sie Preis und Infos. Die Gebühr für Abholung und Lieferung hängt von Region und Entfernung ab.', b: 'Schneider rufen: Servicegebühr erfragen', msg: 'Hallo, ich möchte Informationen und die Servicegebühr für Abholung und Lieferung (Schneider-Service) an meiner Adresse. Meine Region: ' },
  ru: { h: 'Сервис портного: приедем, заберём и доставим по вашему адресу', p: 'Если вы далеко или не можете приехать в ателье, мы заберём вещь по вашему адресу, выполним пошив или ремонт и доставим обратно. Сначала напишите в WhatsApp, пришлите фото, узнайте цену и подробности. Стоимость забора и доставки зависит от района и расстояния.', b: 'Вызвать портного: узнать стоимость выезда', msg: 'Здравствуйте, хочу узнать условия и стоимость забора и доставки вещей по моему адресу (сервис портного). Мой район: ' },
  es: { h: 'Servicio de sastre: recogemos y entregamos en su dirección', p: 'Si está lejos o no puede venir, recogemos su prenda en su dirección, hacemos la costura o el arreglo y se la entregamos de nuevo. Primero escríbanos por WhatsApp, envíe una foto y reciba precio e información. La tarifa de recogida y entrega depende de la zona y la distancia.', b: 'Llamar al sastre: consultar la tarifa', msg: 'Hola, quisiera información y la tarifa del servicio de recogida y entrega (servicio de sastre) en mi dirección. Mi zona: ' },
  fr: { h: 'Service tailleur : nous venons chercher et livrons à votre adresse', p: 'Si vous êtes loin ou ne pouvez pas vous déplacer, nous récupérons votre vêtement à votre adresse, effectuons la couture ou la retouche et le livrons de nouveau. Écrivez-nous d’abord sur WhatsApp, envoyez une photo et recevez prix et informations. Les frais de collecte et de livraison dépendent de la zone et de la distance.', b: 'Appeler le tailleur : demander les frais', msg: 'Bonjour, je souhaite des informations et les frais du service de collecte et livraison (service tailleur) à mon adresse. Ma zone : ' },
  pl: { h: 'Serwis krawiecki: odbieramy i dostarczamy pod Twój adres', p: 'Jeśli jesteś daleko lub nie możesz przyjechać, odbieramy ubranie spod Twojego adresu, szyjemy lub naprawiamy i dostarczamy z powrotem. Najpierw napisz na WhatsApp, wyślij zdjęcie i poznaj cenę oraz szczegóły. Opłata za odbiór i dostawę zależy od rejonu i odległości.', b: 'Wezwij krawca: zapytaj o opłatę', msg: 'Dzień dobry, proszę o informacje i opłatę za odbiór i dostawę (serwis krawiecki) spod mojego adresu. Mój rejon: ' },
  uk: { h: 'Сервіс кравця: заберемо та доставимо за вашою адресою', p: 'Якщо ви далеко або не можете приїхати, ми заберемо річ за вашою адресою, виконаємо пошив чи ремонт і доставимо назад. Спершу напишіть у WhatsApp, надішліть фото, дізнайтеся ціну та подробиці. Вартість забору й доставки залежить від району та відстані.', b: 'Викликати кравця: дізнатися вартість', msg: 'Добрий день, хочу дізнатися умови та вартість забору й доставки за моєю адресою (сервіс кравця). Мій район: ' },
  nl: { h: 'Kleermakersservice: wij halen op en brengen bij u thuis', p: 'Woont u ver weg of kunt u niet langskomen, dan halen wij uw kledingstuk op bij uw adres, doen de naai- of herstelwerkzaamheden en brengen het terug. Schrijf ons eerst via WhatsApp, stuur een foto en ontvang prijs en informatie. De kosten voor ophalen en bezorgen hangen af van de regio en de afstand.', b: 'Roep de kleermaker: vraag de servicekosten', msg: 'Hallo, ik wil informatie en de servicekosten voor ophalen en bezorgen (kleermakersservice) bij mijn adres. Mijn regio: ' },
  ar: { h: 'خدمة الخياط: نأتي إلى عنوانك ونستلم ونسلّم', p: 'إذا كنت بعيداً أو لا تستطيع القدوم، نستلم قطعتك من عنوانك وننفذ الخياطة أو التصليح ثم نسلّمها لك مجدداً. راسلنا أولاً عبر واتساب وأرسل صورة واحصل على السعر والتفاصيل. تختلف رسوم الاستلام والتسليم بحسب المنطقة والمسافة.', b: 'اطلب الخياط: اسأل عن رسوم الخدمة', msg: 'مرحباً، أريد معلومات ورسوم خدمة الاستلام والتسليم (خدمة الخياط) من عنواني. منطقتي: ' },
};

function langOf(path: string): L {
  const seg = path.split('/')[1] || '';
  if ((LANGS as readonly string[]).includes(seg)) return seg as L;
  if (path.startsWith('/online-tailor-service')) return 'en';
  return 'tr';
}

const HIDE = ['/admin', '/giris', '/api', '/uye-ol'];

export default function AdreseServis() {
  const path = usePathname() || '/';
  if (HIDE.some((h) => path === h || path.startsWith(h + '/'))) return null;
  const l = langOf(path);
  const t = SERVIS[l];
  return (
    <section data-adrese-servis="" aria-label={t.h} dir={l === 'ar' ? 'rtl' : 'ltr'}
      style={{ maxWidth: 1100, margin: '1.5rem auto 0', padding: '1.1rem 1rem', textAlign: 'center', border: '1px solid #d1d5db', borderRadius: 14, background: '#fffbeb', color: '#78350f' }}>
      <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, lineHeight: 1.25 }}>{t.h}</h2>
      <p style={{ margin: '.5rem 0 .9rem', fontSize: '.95rem', lineHeight: 1.5 }}>{t.p}</p>
      <a href={`https://wa.me/${WA}?text=${encodeURIComponent(t.msg)}`} target="_blank" rel="noopener noreferrer"
        style={{ display: 'inline-block', padding: '.75rem 1.4rem', borderRadius: 999, background: '#b45309', color: '#fff', fontWeight: 700, textDecoration: 'none' }}>
        {t.b}
      </a>
    </section>
  );
}
