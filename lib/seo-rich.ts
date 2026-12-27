// Mont sayfası mantığı (kısa cevap, fiyat teklifleri, adımlar, ek SSS) — yalnızca Türkçe, seçili hizmet sayfaları için.
// Yalnızca sitede zaten yayınlanan fiyatlar yazılır.
export interface Rich {
  short: string;
  offers: [string, number][];
  steps: [string, string][];
  faq: [string, string][];
}

const STEP_PHOTO: [string, string] = ['Fotoğraf Gönderin', "WhatsApp'tan kıyafetin ve yapılacak yerin fotoğrafını gönderin, ön fiyat alın."];
const STEP_BRING: [string, string] = ['Kıyafeti Teslim Edin', 'Atölyeye getirin veya eve/otele alım-teslim isteyin.'];
const STEP_DONE: [string, string] = ['Teslim Alın', 'Kontrol edilip teslim edilir.'];
const HOME: [string, string] = ['Eve veya otele gelip alıyor musunuz?', 'Evet. Konyaaltı, Muratpaşa ve çevresinde eve ve otele alım-teslim yapılır.'];

export const RICH: Record<string, Rich> = {
  paca: {
    short: "Pantolon ve kot paça kısaltma ₺200'den, pantolon daraltma ₺200'den, fermuar değişimi ₺300'den başlar; normal işler aynı gün, acil işler 1–2 saatte teslim edilir. Fotoğrafını WhatsApp'tan gönderin, fiyatı hemen alın.",
    offers: [['Pantolon Paça Kısaltma', 200], ['Kot Paça Kısaltma', 200], ['Pantolon Daraltma', 200], ['Pantolon Fermuarı Değişimi', 300]],
    steps: [STEP_PHOTO, STEP_BRING, ['Boy İşaretlenir ve Dikilir', 'Boy, giyeceğiniz ayakkabıyla ve ayakta işaretlenir; paça kısaltılır. Normal işte aynı gün, acilde 1–2 saat.'], STEP_DONE],
    faq: [
      ['Pantolon paça kısaltma ne kadar?', "Pantolon ve kot paça kısaltma ₺200'den başlar. Net fiyat kumaşa ve işin kapsamına göre, fotoğrafla WhatsApp'tan söylenir."],
      ['Kot paçası orijinal görünümüyle kısaltılır mı?', "Evet. Kot paçası orijinal görünümü korunarak kısaltılır; fiyat ₺200'den başlar."],
      ['Pantolon daraltma yapılıyor mu?', "Evet. Pantolon daraltma ₺200'den başlar; yapılabilecek işlem kumaşa göre fotoğraftan değerlendirilir."],
      ['Etek boyu da kısaltılır mı?', "Evet. Etek kısaltma ve daraltma ₺200'den başlar."],
      ['Paça kısaltma ne kadar sürer?', 'Normal işler aynı gün teslim edilir; acil işler 1–2 saatte tamamlanır.'],
      HOME,
    ],
  },
  ceket: {
    short: "Ceket kol kısaltma ₺400'den, boy kısaltma ₺400'den, daraltma ₺400'den; fermuar değişimi ₺300'den başlar. Net fiyat fotoğrafa göre söylenir. Fotoğrafını WhatsApp'tan gönderin, fiyatı hemen alın.",
    offers: [['Ceket Kol Kısaltma', 400], ['Ceket Boy Kısaltma', 400], ['Ceket Daraltma', 400], ['Ceket Fermuarı Değişimi', 300]],
    steps: [STEP_PHOTO, STEP_BRING, ['Ölçü ve Dikiş', 'Ölçü ceket üzerinizdeyken işaretlenir; işlem yapılır. Teslim süresini fotoğrafı görünce söyleriz.'], STEP_DONE],
    faq: [
      ['Ceket tamiri ve tadilatı ne kadar?', "Ceket kol kısaltma, boy kısaltma ve daraltma ₺400'den, fermuar değişimi ₺300'den başlar. Net fiyat fotoğrafla WhatsApp'tan söylenir."],
      ['Ceket kolu kısaltılır mı?', "Evet. Kol boyu ceket üzerinizdeyken işaretlenir; ceket kol kısaltma ₺400'den başlar."],
      ['Ceket daraltma yapılıyor mu?', "Evet. Bay ve bayan ceketlerde beden ve kol daraltma ₺400'den başlar; yapılabilecek işlem kumaşa ve astara göre fotoğraftan değerlendirilir."],
      ['Deri ceket tadilatı yapılıyor mu?', "Evet, deri ceket onarım ve tadilatı yapılır; ₺400'den başlar."],
      HOME,
    ],
  },
  pantolon: {
    short: "Pantolon paça kısaltma ₺200'den, pantolon daraltma ve bel daraltma ₺200'den, fermuar değişimi ₺300'den başlar; normal işler aynı gün, acil işler 1–2 saatte teslim edilir. Fotoğrafını WhatsApp'tan gönderin, fiyatı hemen alın.",
    offers: [['Pantolon Paça Kısaltma', 200], ['Pantolon Daraltma', 200], ['Pantolon Bel Daraltma', 200], ['Pantolon Fermuarı Değişimi', 300]],
    steps: [STEP_PHOTO, STEP_BRING, ['Ölçü ve Dikiş', 'Pantolon ayakta, giyeceğiniz ayakkabıyla denenir ve işaretlenir. Normal işte aynı gün, acilde 1–2 saat.'], STEP_DONE],
    faq: [
      ['Pantolon tadilatı ne kadar?', "Paça kısaltma, pantolon daraltma ve bel daraltma ₺200'den, fermuar değişimi ₺300'den başlar. Net fiyat fotoğrafla WhatsApp'tan söylenir."],
      ['Pantolon paça kısaltma yapılıyor mu?', "Evet. Kumaş pantolon, takım pantolonu ve kotta paça kısaltma ₺200'den başlar."],
      ['Pantolon daraltma ve bel daraltma yapılıyor mu?', "Evet. Pantolon daraltma ve bel daraltma ₺200'den başlar; pens ve boy kısaltma için fiyat fotoğrafa göre söylenir."],
      ['Pantolon fermuarı değişiyor mu?', "Evet. Pantolon fermuarı değişimi ₺300'den başlar."],
      ['Pantolon tadilatı ne kadar sürer?', 'Normal işler aynı gün teslim edilir; acil işler 1–2 saatte tamamlanır.'],
      HOME,
    ],
  },
  bel: {
    short: "Bel daraltma ve genişletme ₺200'den, pantolon paça kısaltma ₺200'den, fermuar değişimi ₺300'den başlar; normal işler aynı gün, acil işler 1–2 saatte teslim edilir. Fotoğrafını WhatsApp'tan gönderin, fiyatı hemen alın.",
    offers: [['Bel Daraltma', 200], ['Bel Genişletme', 200], ['Pantolon Paça Kısaltma', 200], ['Fermuar Değişimi', 300]],
    steps: [STEP_PHOTO, STEP_BRING, ['Ölçü ve Dikiş', 'Bel üzerinizdeyken işaretlenir; daraltma veya genişletme yapılır. Normal işte aynı gün, acilde 1–2 saat.'], STEP_DONE],
    faq: [
      ['Bel daraltma ne kadar?', "Bel daraltma ve genişletme ₺200'den başlar. Net fiyat kumaşa ve işin kapsamına göre, fotoğrafla WhatsApp'tan söylenir."],
      ['Pantolon beli ne kadar daraltılabilir?', 'Bel dikişindeki ve kumaştaki paya göre değişir. Yapılabilecek miktar fotoğraftan değerlendirilir.'],
      ['Elbise ve etek beli de daraltılır mı?', "Evet. Elbise, etek ve pantolonda bel daraltma ₺200'den başlar; abiye elbiselerde fiyat ₺600'den başlar."],
      ['Bel genişletme yapılıyor mu?', "Evet. Dikişte yeterli pay varsa bel genişletilir; ₺200'den başlar."],
      ['Bel daraltma ne kadar sürer?', 'Normal işler aynı gün teslim edilir; acil işler 1–2 saatte tamamlanır.'],
      HOME,
    ],
  },
  kol: {
    short: "Kol boyu kısaltma gömlek ve diğer giysilerde ₺200'den, ceket ve montta ₺400'den başlar. Net fiyat fotoğrafa göre söylenir. Fotoğrafını WhatsApp'tan gönderin, fiyatı hemen alın.",
    offers: [['Gömlek ve Diğer Giysilerde Kol Kısaltma', 200], ['Ceket Kol Kısaltma', 400], ['Mont Kol Kısaltma', 400]],
    steps: [STEP_PHOTO, STEP_BRING, ['Kol Boyu İşaretlenir', 'Kol boyu giysi üzerinizdeyken, kolunuz doğal duruşta işaretlenir; kol kısaltılır.'], STEP_DONE],
    faq: [
      ['Kol boyu kısaltma ne kadar?', "Gömlek ve diğer giysilerde kol boyu kısaltma ₺200'den, ceket ve montta ₺400'den başlar. Net fiyat fotoğrafla WhatsApp'tan söylenir."],
      ['Ceket kolu kısaltılır mı?', "Evet. Ceket kol kısaltma ₺400'den başlar; kol boyu ceket üzerinizdeyken işaretlenir."],
      ['Gömlek kolu kısaltılır mı?', "Evet. Gömlek kol kısaltma ₺200'den başlar."],
      ['Mont kolu kısaltılır mı?', "Evet. Mont kol kısaltma ₺400'den başlar; kaz tüyü ve şişme montlarda yapılabilecek işlem fotoğraftan değerlendirilir."],
      HOME,
    ],
  },
  'elbise-tamir': {
    short: "Elbise kısaltma ve elbise daraltma ₺200'den başlar; abiye ve gece elbisesi tadilatı ₺600'den. Yanık, delik ve yırtık onarımında net fiyat fotoğrafa göre söylenir. Fotoğrafını WhatsApp'tan gönderin, fiyatı hemen alın.",
    offers: [['Elbise Kısaltma', 200], ['Elbise Daraltma', 200], ['Elbise Boyu Kısaltma', 200]],
    steps: [STEP_PHOTO, STEP_BRING, ['Boy İşaretlenir ve Dikilir', 'Elbise boyu üzerinizdeyken ve giyeceğiniz ayakkabıyla işaretlenir; kısaltma veya daraltma yapılır.'], STEP_DONE],
    faq: [
      ['Elbise kısaltma ne kadar?', "Elbise kısaltma ve daraltma ₺200'den başlar; abiye elbiselerde fiyat ₺600'den başlar. Net fiyat kumaşa göre, fotoğrafla WhatsApp'tan söylenir."],
      ['Elbise boyu nasıl kısaltılır?', 'Boy, elbise üzerinizdeyken ve giyeceğiniz ayakkabıyla işaretlenir; kumaşa ve astara göre uygun yöntemle kısaltılır.'],
      ['Elbise daraltma yapılıyor mu?', "Evet. Elbise daraltma ₺200'den başlar; yapılabilirlik kumaşa ve dikiş yapısına göre fotoğraftan değerlendirilir."],
      HOME,
    ],
  },
  etek: {
    short: "Etek kısaltma ve daraltma ₺200'den, bel daraltma ₺200'den başlar; abiye ve gece elbisesi tadilatı ₺600'den. Fotoğrafını WhatsApp'tan gönderin, fiyatı hemen alın.",
    offers: [['Etek Kısaltma', 200], ['Etek Daraltma', 200], ['Etek Bel Daraltma', 200]],
    steps: [STEP_PHOTO, STEP_BRING, ['Boy İşaretlenir ve Dikilir', 'Etek boyu üzerinizdeyken ve giyeceğiniz ayakkabıyla işaretlenir; kısaltma veya daraltma yapılır.'], STEP_DONE],
    faq: [
      ['Etek kısaltma ne kadar?', "Etek kısaltma ve daraltma ₺200'den başlar. Net fiyat kumaşa göre, fotoğrafla WhatsApp'tan söylenir."],
      ['Astarlı ve pilili etek kısaltılır mı?', 'Evet, kumaşa ve astara göre değerlendirilir. Fotoğrafı gönderin, yapılabilirliği söyleyelim.'],
      ['Etek beli daraltılır mı?', "Evet. Etek bel daraltma ₺200'den başlar."],
      HOME,
    ],
  },
  gomlek: {
    short: "Gömlek kol ve boy kısaltma ₺200'den, gömlek daraltma ₺200'den başlar. Net fiyat fotoğrafa göre söylenir. Fotoğrafını WhatsApp'tan gönderin, fiyatı hemen alın.",
    offers: [['Gömlek Kol Kısaltma', 200], ['Gömlek Boy Kısaltma', 200], ['Gömlek Daraltma', 200]],
    steps: [STEP_PHOTO, STEP_BRING, ['Ölçü ve Dikiş', 'Gömlek üzerinizdeyken kol ve boy işaretlenir; işlem yapılır.'], STEP_DONE],
    faq: [
      ['Gömlek daraltma ne kadar?', "Gömlek daraltma ₺200'den başlar. Net fiyat fotoğrafla WhatsApp'tan söylenir."],
      ['Gömlek kolu ve boyu kısaltılır mı?', "Evet. Gömlek kol ve boy kısaltma ₺200'den başlar."],
      ['Gömlekte düğme dikme ve sökük tamiri yapılıyor mu?', 'Evet. Düğme dikme ve sökük tamiri fotoğrafa göre fiyatlandırılır.'],
      HOME,
    ],
  },
  kot: {
    short: "Kot paça kısaltma ₺200'den, orijinal paça görünümüyle kısaltma ₺200'den, kot daraltma ₺200'den başlar; kot ceket ve mont ₺400'den. Fotoğrafını WhatsApp'tan gönderin, fiyatı hemen alın.",
    offers: [['Kot Paça Kısaltma', 200], ['Kot Daraltma', 200], ['Kot Ceket ve Mont Tadilatı', 400]],
    steps: [STEP_PHOTO, STEP_BRING, ['Boy İşaretlenir ve Dikilir', 'Kot, giyeceğiniz ayakkabıyla ve ayakta işaretlenir; orijinal paça görünümü korunarak kısaltılır.'], STEP_DONE],
    faq: [
      ['Kot paça kısaltma ne kadar?', "Kot paça kısaltma ₺200'den başlar. Net fiyat fotoğrafla WhatsApp'tan söylenir."],
      ['Kot paçası orijinal görünümüyle kısaltılır mı?', "Evet. Orijinal paça görünümü korunarak kısaltılır; fiyat ₺200'den başlar."],
      ['Kot daraltma yapılıyor mu?', "Evet. Kot pantolon daraltma ₺200'den başlar."],
      ['Kot ceket tadilatı yapılıyor mu?', "Evet. Kot ceket ve mont kısaltma ve daraltma ₺400'den başlar. Kot onarım ve tadilatı yapılır, yeni kot dikimi yapılmaz."],
      HOME,
    ],
  },
  beden: {
    short: "Pantolon, etek ve gömlek daraltma ve kısaltma ₺200'den, ceket ve mont ₺400'den başlar. Net fiyat fotoğrafa göre söylenir. Fotoğrafını WhatsApp'tan gönderin, fiyatı hemen alın.",
    offers: [['Pantolon, Etek ve Gömlek Daraltma ve Kısaltma', 200], ['Ceket ve Mont Daraltma ve Kısaltma', 400]],
    steps: [STEP_PHOTO, STEP_BRING, ['Ölçü Alınır', 'Kıyafet üzerinizdeyken omuz, bel, kol ve boy işaretlenir; beden ayarı yapılır.'], STEP_DONE],
    faq: [
      ['Beden ayarlama ne kadar?', "Pantolon, etek ve gömlekte daraltma ve kısaltma ₺200'den, ceket ve montta ₺400'den başlar. Net fiyat fotoğrafla WhatsApp'tan söylenir."],
      ['Kıyafet bir beden küçültülebilir mi?', 'Dikişlerdeki paya ve kumaşa göre değişir. Yapılabilecek miktar fotoğraftan değerlendirilir.'],
      ['Beden büyütme yapılıyor mu?', 'Dikişte yeterli pay varsa genişletme yapılır. Fotoğrafa göre değerlendirilir.'],
      ['Beden ayarı ne kadar sürer?', 'Teslim süresini işin kapsamına göre, fotoğrafı görünce söyleriz.'],
      HOME,
    ],
  },
};
