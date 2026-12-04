// ============================================================
// lib/reviews.ts — Google işletme profilindeki GERÇEK yorumlar (tek kaynak)
// Profil: TERZİ Can - Antalya Tailor Service (cid=5846987472659818117)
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

export const GOOGLE_PROFILE_URL = 'https://www.google.com/maps?cid=5846987472659818117';
export const GOOGLE_REVIEW_URL  = 'https://g.page/r/CYUmDLIgrCRREAE/review';

export const GOOGLE_REVIEWS: GoogleReview[] = [
  // Profil cid=5846987472659818117 — sahibin ekran görüntüsünden, 29 Kasım 2026.
  // Selvinaz D.: tam metin sahibin 4 Aralık 2026 ekran görüntüsünden; yazım hataları dahil birebir.
  {
    author: 'Selvinaz D.',
    rating: 5,
    date: '2026-10',
    lang: 'tr',
    text: 'Terzi can a Özel kiyafet diktirdim ve önceki kıyafetlerimin de tadilatını yaptırdım dikis kalitesi ve kalıp olarak oturması cok güzel oldu ve zamaninda teslim ettii ve istedigim elbise tam  gibi dikti elbiselerimde bek daraltma ve bir kaç boy kisaltma isinide ojinal sekolde yaptı cok memnun kaldım antalyadakj en iyi en profesyonel ve en guker yüzlü terzi',
  },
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

// Google profilindeki toplam puan ve yorum sayısı (sahibin ekranından, 29 Kasım 2026: 5,0 · 3 yorum). Yeni yorum gelince count'u güncelle.
// Listedeki GOOGLE_REVIEWS yalnızca metni birebir doğrulanmış yorumlardır; sayı profildeki toplamı gösterir.
export const GOOGLE_PROFILE_STATS = { count: 3, average: '5.0' };

export function reviewStats() {
  return GOOGLE_PROFILE_STATS;
}

// LocalBusiness düğümüne `...reviewSchema()` olarak eklenir. Yorum yoksa boş döner.
// Sahip kararı (29 Kasım 2026, bağımsız denetim): yorum yıldızı işaretlemesi (aggregateRating/review) KALDIRILDI.
// Google işletmenin kendi sitesindeki kendi yorumlarına yıldız göstermez ve Google Haritalar'dan alınan yorumların
// işaretlenmesi kurallara aykırı sayılabilir. Yorumlar sayfada düz metin olarak görünmeye devam eder.
export function reviewSchema(): Record<string, unknown> {
  return {};
}
