// ============================================================
// swaphubs.com — lib/fg-service-desc.ts
// EN/RU/DE hizmet sayfalarının meta açıklamaları (sahip isteği, 7 Aralık 2026): her hizmetin kendi aranan söylenişleri
// (daraltma, kol kısaltma, yelek, paça, fermuar…) açıklamada geçer; önceki ortak kalıp bütün sayfalarda aynıydı.
// Başlıklar DEĞİŞMEZ. Fiyat/süre iddiası yazılmaz (fiyat sayfada ve şemada). Her açıklama ≤155 karakter ve fotoğraf cümlesini içerir.
// ============================================================
type L3 = 'en' | 'ru' | 'de';
export const FG_SERVICE_DESC: Record<string, Record<L3, string>> = {
  paca: {
    en: "Hem trousers in Antalya: shorten pants, hem jeans, men's and women's. Terzi Can tailor with hotel pick-up. Send a photo, get a price.",
    ru: 'Подшив брюк в Анталье: укоротим брюки и джинсы, мужские и женские. Ателье Terzi Can, выезд в отели. Пришлите фото — назовём цену.',
    de: 'Hosen kürzen in Antalya: Hosenbeine und Jeans säumen, für Damen und Herren. Schneider Terzi Can, Hotelabholung. Foto senden, Preis erhalten.',
  },
  kot: {
    en: 'Jeans hemming and taking in jeans in Antalya: shorten legs, narrow waist and legs. Terzi Can, hotel pick-up. Send a photo, get a price.',
    ru: 'Подшив джинсов и ушивание джинсов в Анталье: длина, талия, штанины. Ателье Terzi Can, выезд в отели. Пришлите фото — назовём цену.',
    de: 'Jeans kürzen und enger machen in Antalya: Länge, Bund und Beine. Schneider Terzi Can, Hotelabholung. Foto senden, Preis erhalten.',
  },
  bel: {
    en: 'Take in the waist of trousers, skirts, dresses and jeans in Antalya. Terzi Can tailor, hotel pick-up. Send a photo, get a price.',
    ru: 'Ушить брюки, юбку, платье или джинсы в талии в Анталье. Ателье Terzi Can, выезд в отели. Пришлите фото — назовём цену.',
    de: 'Bund enger machen in Antalya: Hose, Rock, Kleid und Jeans in der Taille ändern. Terzi Can, Hotelabholung. Foto senden, Preis erhalten.',
  },
  fermuar: {
    en: 'Zipper replacement and repair in Antalya: trousers, jeans, jackets, coats, dresses, bags. Terzi Can tailor. Send a photo, get a price.',
    ru: 'Замена и ремонт молнии в Анталье: брюки, джинсы, куртки, пальто, платья, сумки. Ателье Terzi Can. Пришлите фото — назовём цену.',
    de: 'Reißverschluss wechseln und reparieren in Antalya: Hose, Jeans, Jacke, Mantel, Kleid, Tasche. Terzi Can. Foto senden, Preis erhalten.',
  },
  'elbise-dikim': {
    en: 'Custom dressmaking in Antalya: dresses and clothing made to measure for women and men. Terzi Can tailor. Send a photo, get a price.',
    ru: 'Пошив платьев на заказ в Анталье: женская и мужская одежда по меркам. Ателье Terzi Can, выезд в отели. Пришлите фото — назовём цену.',
    de: 'Kleider nähen lassen in Antalya: Maßanfertigung für Damen und Herren. Schneider Terzi Can, Hotelabholung. Foto senden, Preis erhalten.',
  },
  'ozel-dikim': {
    en: 'Made-to-measure tailoring in Antalya: suits, shirts, trousers and dresses for men and women. Terzi Can. Send a photo, get a price.',
    ru: 'Индивидуальный пошив в Анталье: костюмы, рубашки, брюки, платья для мужчин и женщин. Terzi Can. Пришлите фото — назовём цену.',
    de: 'Maßanfertigung in Antalya: Anzug, Hemd, Hose und Kleid für Damen und Herren. Schneider Terzi Can. Foto senden, Preis erhalten.',
  },
  'elbise-tamir': {
    en: 'Dress repair and alteration in Antalya: take in, let out, shorten, replace zippers. Terzi Can tailor, hotel pick-up. Send a photo, get a price.',
    ru: 'Ремонт и подгонка платьев в Анталье: ушить, расширить, укоротить, заменить молнию. Ателье Terzi Can. Пришлите фото — назовём цену.',
    de: 'Kleid ändern und reparieren in Antalya: enger machen, weiter machen, kürzen, Reißverschluss. Terzi Can. Foto senden, Preis erhalten.',
  },
  'gelinlik-abiye': {
    en: 'Wedding dress and evening gown alteration in Antalya: take in, shorten, fit to your figure. Terzi Can tailor. Send a photo, get a price.',
    ru: 'Подгонка свадебных и вечерних платьев в Анталье: ушить, укоротить, подогнать по фигуре. Terzi Can. Пришлите фото — назовём цену.',
    de: 'Brautkleid und Abendkleid ändern in Antalya: enger machen, kürzen, anpassen. Schneider Terzi Can. Foto senden, Preis erhalten.',
  },
  abiye: {
    en: 'Evening dress alteration in Antalya: take in, shorten, replace zippers. Terzi Can tailor with hotel pick-up. Send a photo, get a price.',
    ru: 'Подгонка вечерних платьев в Анталье: ушить, укоротить, заменить молнию. Ателье Terzi Can, выезд в отели. Пришлите фото — назовём цену.',
    de: 'Abendkleid ändern in Antalya: enger machen, kürzen, Reißverschluss wechseln. Schneider Terzi Can, Hotelabholung. Foto senden, Preis erhalten.',
  },
  pantolon: {
    en: 'Trouser alteration in Antalya: hem pants, take in waist and legs, repair zippers. Terzi Can tailor, hotel pick-up. Send a photo, get a price.',
    ru: 'Подгонка брюк в Анталье: подшить низ, ушить в талии и по штанинам, ремонт молнии. Ателье Terzi Can. Пришлите фото — назовём цену.',
    de: 'Hose ändern in Antalya: kürzen, Bund und Beine enger machen, Reißverschluss reparieren. Schneider Terzi Can. Foto senden, Preis erhalten.',
  },
  kol: {
    en: 'Shorten sleeves in Antalya: jacket, blazer, coat and shirt sleeve shortening. Terzi Can tailor, hotel pick-up. Send a photo, get a price.',
    ru: 'Укорочение рукавов в Анталье: пиджак, пальто, куртка, рубашка. Ателье Terzi Can, выезд в отели. Пришлите фото — назовём цену.',
    de: 'Ärmel kürzen in Antalya: Sakko, Mantel, Jacke und Hemd. Schneider Terzi Can, Hotelabholung. Foto senden, Preis erhalten.',
  },
  takim: {
    en: 'Jacket and suit alteration in Antalya: take in a jacket, shorten sleeves, blazer and waistcoat fitting. Terzi Can. Send a photo, get a price.',
    ru: 'Подгонка пиджака и костюма в Анталье: ушить пиджак, укоротить рукава, жилет и блейзер. Ателье Terzi Can. Пришлите фото — назовём цену.',
    de: 'Sakko und Anzug ändern in Antalya: Sakko enger machen, Ärmel kürzen, Weste und Blazer. Terzi Can. Foto senden, Preis erhalten.',
  },
  mont: {
    en: 'Coat and jacket alteration in Antalya: take in a coat, shorten coat sleeves, repair zippers and tears. Terzi Can. Send a photo, get a price.',
    ru: 'Подгонка и ремонт курток и пальто в Анталье: ушить пальто, укоротить рукава, молнии. Ателье Terzi Can. Пришлите фото — назовём цену.',
    de: 'Mantel und Jacke ändern in Antalya: Mantel enger machen, Ärmel kürzen, Reißverschluss. Terzi Can. Foto senden, Preis erhalten.',
  },
  gomlek: {
    en: 'Shirt alteration in Antalya: take in a shirt, shorten shirt sleeves, slim-fit fitting. Terzi Can tailor, hotel pick-up. Send a photo, get a price.',
    ru: 'Подгонка рубашек в Анталье: ушить рубашку, укоротить рукава, приталить. Ателье Terzi Can, выезд в отели. Пришлите фото — назовём цену.',
    de: 'Hemd ändern in Antalya: Hemd enger machen, Ärmel kürzen, Slim-Fit anpassen. Schneider Terzi Can, Hotelabholung. Foto senden, Preis erhalten.',
  },
  deri: {
    en: 'Leather jacket alteration in Antalya: sleeves, length, waist and zipper repair; also leather trousers and waistcoats. Terzi Can. Send a photo, get a price.',
    ru: 'Ремонт и подгонка кожаных курток в Анталье: рукава, длина, талия, молния; кожаные брюки и жилеты. Terzi Can. Пришлите фото — назовём цену.',
    de: 'Lederjacke ändern und reparieren in Antalya: Ärmel, Länge, Bund, Reißverschluss; auch Lederhose und Weste. Terzi Can. Foto senden, Preis erhalten.',
  },
  tisort: {
    en: 'T-shirt and shorts alteration in Antalya: shorten and take in shorts, shirts and tees. Terzi Can tailor, hotel pick-up. Send a photo, get a price.',
    ru: 'Подгонка футболок и шортов в Анталье: укоротить и ушить шорты, футболки. Ателье Terzi Can, выезд в отели. Пришлите фото — назовём цену.',
    de: 'T-Shirt und Shorts ändern in Antalya: Shorts und Shirts kürzen oder enger machen. Terzi Can, Hotelabholung. Foto senden, Preis erhalten.',
  },
  etek: {
    en: 'Skirt alteration in Antalya: shorten a skirt, take in the waist, hem and repair zippers. Terzi Can tailor, hotel pick-up. Send a photo, get a price.',
    ru: 'Подгонка юбок в Анталье: укоротить юбку, ушить в талии, подшить, заменить молнию. Ателье Terzi Can. Пришлите фото — назовём цену.',
    de: 'Rock ändern in Antalya: Rock kürzen, Bund enger machen, säumen, Reißverschluss. Schneider Terzi Can. Foto senden, Preis erhalten.',
  },
  'gece-kiyafeti': {
    en: 'Evening wear made and altered in Antalya: evening dresses and formal outfits, sewing and alteration. Terzi Can. Send a photo, get a price.',
    ru: 'Пошив и подгонка вечерней одежды в Анталье: вечерние платья и наряды. Ателье Terzi Can, выезд в отели. Пришлите фото — назовём цену.',
    de: 'Abendmode nähen und ändern in Antalya: Abendkleider und festliche Outfits. Schneider Terzi Can, Hotelabholung. Foto senden, Preis erhalten.',
  },
  'kiyafet-tamiri': {
    en: 'Clothing repair in Antalya: mend all garments, fix tears, seams, hems and zippers for men and women. Terzi Can. Send a photo, get a price.',
    ru: 'Ремонт одежды в Анталье: зашьём дыры и швы, подошьём низ, заменим молнию; мужская и женская. Terzi Can. Пришлите фото — назовём цену.',
    de: 'Kleidung reparieren in Antalya: Risse, Nähte, Säume, Reißverschlüsse für Damen und Herren. Terzi Can. Foto senden, Preis erhalten.',
  },
  beden: {
    en: 'Size adjustment in Antalya: make clothes bigger or smaller, take in or let out. Terzi Can tailor, hotel pick-up. Send a photo, get a price.',
    ru: 'Подгонка одежды по фигуре в Анталье: увеличить или уменьшить, ушить, расставить. Ателье Terzi Can. Пришлите фото — назовём цену.',
    de: 'Kleidung anpassen in Antalya: größer oder kleiner machen, enger oder weiter. Schneider Terzi Can. Foto senden, Preis erhalten.',
  },
};
