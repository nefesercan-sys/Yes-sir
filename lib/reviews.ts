// ============================================================
// lib/reviews.ts — Google işletme profilindeki GERÇEK yorumlar (tek kaynak)
// Profil: TERZİ Can - Antalya Tailor Service (cid=6436895271281342624) — yorumlar bu profilde (terzihizmeti.com.tr profili). swaphubs'ın kendi profili lib/business.ts MAPS_URL.
// Yeni yorum geldikçe buraya ekle (metin Google'daki ile birebir aynı olmalı); sayıyı GOOGLE_PROFILE_STATS'ta güncelle.
// Sadece Google'da gerçekten yayınlanmış yorumları ekle, metni değiştirme.
// ============================================================
export interface GoogleReview {
  author: string;          // gizlilik için ad + soyad baş harfi
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;            // YYYY-MM-DD veya YYYY-MM (Google "3 ay önce" gibi göreli tarih gösterdiğinde ay hassasiyetinde)
  /** Yorum metninin dili; iki dilde yazılmış yorumlarda dizi (metin değiştirilmez, yalnız etiket doğru verilir). */
  lang: RLang | RLang[];
}
export type RLang = 'tr' | 'en' | 'ru' | 'de';

export const GOOGLE_PROFILE_URL = 'https://www.google.com/maps?cid=6436895271281342624';
export const GOOGLE_REVIEW_URL  = 'https://www.google.com/maps?cid=6436895271281342624';
/** swaphubs.com'un kendi Google profili (29 Kasım 2026'dan itibaren; 3 yorum, 5,0). */
export const GOOGLE_PROFILE_URL_2 = 'https://www.google.com/maps?cid=5846987472659818117';

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: 'Style', // Google'daki görünen ad büyük harfle "STYLE"; diğer yazarlarla aynı biçimde yazıldı
    rating: 5,
    date: '2026-09',
    lang: 'tr',
    text: '6 parça kısaltma, kol tadilatı ve yırtık bir bluzun tamirini yaptırdım. Hepsini tertemiz ve çok düzgün bir şekilde bir günde teslim etti. İşçiliği mükemmel, elinize sağlık. Kesinlikle tavsiye ederim.',
  },
  {
    author: 'Hamza A.',
    rating: 5,
    date: '2026-07',
    lang: 'tr',
    text: 'Fermuar değişimi yaptırdım cok hızlı yaptı sagolsun eskininden iyi oldu',
  },
  {
    author: 'Merve A.',
    rating: 5,
    date: '2026-07',
    lang: 'tr',
    text: 'Güler yüzlü,uygun fiyatlı ve işinde profesyonel.Emeklerinize sağlık👍',
  },
  {
    author: 'Sumaya U.',
    rating: 5,
    date: '2026-07',
    lang: ['tr', 'ru'], // metnin ilk paragrafı Türkçe, ikinci paragrafı Rusça
    text: 'Çok iyi bir terzi. Yaptığı işten çok memnun kaldım. Fiyatları uygun, dikişleri ve işçiliği oldukça kaliteli. Titiz ve özenli çalışıyor. Kesinlikle tavsiye ederim.\n\nДействительно очень хороший портной. И цены доступные, и качество работы отличное. Всё делает аккуратно и качественно. Я очень довольна результатом. С чистой совестью рекомендую.',
  },
  {
    author: 'Mehmet E.',
    rating: 5,
    date: '2026-07',
    lang: 'tr',
    text: 'İş tecrübesi ve ustalığı çok iyi. Fiyatları uygun.',
  },
  {
    author: 'Alena U.',
    rating: 5,
    date: '2026-07',
    lang: 'tr',
    text: 'Her şey harika.',
  },
  {
    author: 'Ira G.',
    rating: 5,
    date: '2026-07',
    lang: 'ru',
    text: 'Супер мастер своего дела. Очень аккуратно выполняет работу, может подчинить любую вещь, а также сшить любую модель на заказ. ВСЕМ РЕКОМЕНДУЮ 👍👍👍👍👍👌',
  },
  {
    author: 'Cemile N.',
    rating: 5,
    date: '2026-07',
    lang: 'tr',
    text: 'Arkadaşlarımızla eğlenmeye çıktık arkadaşımın elbisenin fermuarı patladı gittik 15 dkda halloldu kesinlikle tavsiye ediyoruz ayriyetten çok güler yüzlü bir abimizdi 🙏❤️',
  },
  {
    author: 'Andy B.',
    rating: 5,
    date: '2026-11-04',
    lang: 'de',
    text: 'Top Service, tolle Arbeit. Vielen Dank und bis zum nächsten Mal.',
  },
  // ── swaphubs profili (cid=5846987472659818117) — sahibin ekran görüntüsünden, 29 Kasım 2026 ──
  // Selvinaz D. (5★, ~Ekim 2026) metni ekranda kısaltılmış göründüğü için EKLENMEDİ; tam metin gelince eklenebilir.
  {
    author: 'Anastasia B.',
    rating: 5,
    date: '2026-10',
    lang: 'en',
    text: 'Very happy with the Service. Quick and efficient. Got my trousers picked up and delivered the next day. Can only recommend',
  },
  {
    author: 'M. Akın E.',
    rating: 5,
    date: '2026-08',
    lang: 'tr',
    text: 'İstanbul da yetişmiş işinin ehli bir usta.. Fiyat ları da çok uygun.',
  },
];

// İşletmenin iki Google profilindeki toplam: terzihizmeti profili 5,0 · 10 yorum + swaphubs profili 5,0 · 3 yorum (29 Kasım 2026, sahibin ekranından). Yeni yorum gelince count'u güncelle.
// Listedeki GOOGLE_REVIEWS yalnızca metni birebir doğrulanmış yorumlardır; sayı profildeki toplamı gösterir.
export const GOOGLE_PROFILE_STATS = { count: 13, average: '5.0' };

export function reviewStats() {
  return GOOGLE_PROFILE_STATS;
}

// LocalBusiness düğümüne `...reviewSchema()` olarak eklenir. Yorum yoksa boş döner.
export function reviewSchema(): Record<string, unknown> {
  const { count, average } = reviewStats();
  if (!count) return {};
  return {
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: average,
      reviewCount: String(count),
      bestRating: '5',
      worstRating: '1',
    },
    review: GOOGLE_REVIEWS.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.author },
      datePublished: r.date,
      reviewBody: r.text,
      inLanguage: r.lang,
      // reviewCount (GOOGLE_PROFILE_STATS.count) Google profilindeki toplamdır; burada metni doğrulanmış yorumlar listelenir
      reviewRating: { '@type': 'Rating', bestRating: '5', ratingValue: String(r.rating) },
    })),
  };
}
