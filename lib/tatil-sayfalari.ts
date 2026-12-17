// Turist niyetli 4 dilli rehber sayfaları (Terzi Can, Konyaaltı): acil onarım, otele gelen terzi, etkinlik kıyafeti tadilatı.
// Yalnızca doğrulanmış bilgi: Hurma/Konyaaltı atölyesi, her gün 08:00–23:00, WhatsApp'tan fotoğrafla fiyat,
// Otellere alım-teslim her bölgede ücretsiz, eve de ücretsiz (lib/business.ts); paça ₺200'den, fermuar ₺300'den,
// bel daraltma ₺200'den, abiye/gelinlik TADİLATI fotoğrafa/işin detayına göre. Sabit dikim fiyatı YAZILMAZ (fotoğrafa ve istediğiniz modele göre); süre: normal aynı gün, acil 1–2 saat, özel dikim modele/adede göre.
// Para birimi, ödeme yöntemi, puan, müşteri sayısı veya sahte vaat YOKTUR.
type L4 = 'tr' | 'en' | 'ru' | 'de';
type Sec = { h: string; p?: string; ul?: string[] };
type Pg = { t: string; d: string; h1: string; badge: string; lead: string; secs: Sec[]; faq: [string, string][]; cta: string; wa: string; crumb: string };
export type TatilTopic = 'acil' | 'otel' | 'etkinlik';

export const TATIL_URLS: Record<TatilTopic, Record<L4, string>> = {
  acil: {
    tr: '/tatilde-acil-kiyafet-tamiri-antalya',
    en: '/en/urgent-clothing-repair-antalya',
    ru: '/ru/srochnyy-remont-odezhdy-antalya',
    de: '/de/dringende-kleiderreparatur-antalya',
  },
  otel: {
    tr: '/otele-gelen-terzi-nasil-calisir',
    en: '/en/how-hotel-tailor-works-antalya',
    ru: '/ru/kak-rabotaet-vyezdnoy-portnoy-antalya',
    de: '/de/so-funktioniert-hotel-schneider-antalya',
  },
  etkinlik: {
    tr: '/tatilde-abiye-takim-tadilati-antalya',
    en: '/en/event-outfit-alteration-antalya',
    ru: '/ru/podgonka-naryada-dlya-sobytiya-antalya',
    de: '/de/festkleidung-aendern-antalya',
  },
};

export const TATIL_NEXT: Record<TatilTopic, TatilTopic> = { acil: 'otel', otel: 'etkinlik', etkinlik: 'acil' };

export const TATIL_CONTENT: Record<TatilTopic, Record<L4, Pg>> = {
  acil: {
    tr: {
      t: 'Tatilde Acil Kıyafet Tamiri Antalya | Terzi Can',
      d: "Tatilde fermuar bozuldu, dikiş söküldü ya da pantolon yırtıldı mı? Fotoğraf gönderin, WhatsApp'tan fiyat alın. Her gün 08:00–23:00, Konyaaltı.",
      h1: 'Tatilde Acil Kıyafet Tamiri: Antalya',
      badge: 'Terzi Can · Konyaaltı, Antalya',
      lead: "Fermuar bozuldu, dikiş söküldü, pantolon yırtıldı: tatildeyken de çözümü var. Kıyafetin fotoğrafını WhatsApp'tan gönderin, ne yapılabileceğini ve fiyatı söyleyelim.",
      secs: [
        { h: 'Hangi sorunlara bakıyoruz?', ul: ["Fermuar değişimi: ₺300'den", "Paça kısaltma: ₺200'den", "Bel daraltma: ₺200'den", 'Söküklerin dikilmesi ve yırtık onarımı'] },
        { h: 'Nasıl ilerliyor?', ul: ["Sorunlu kıyafetin fotoğrafını WhatsApp'tan gönderin", 'Yapılacak işi ve fiyatı yazılı olarak bildiririz', "Atölyeye getirin ya da otelden/evden alım-teslim isteyin: eve ve otellere de gelinir", "Normal tamir aynı gün teslim edilir; acil işler 1–2 saatte hazırlanır"] },
        { h: 'Atölye ve çalışma saatleri', p: "Atölyemiz Konyaaltı, Hurma Mahallesi'nde. Haftanın her günü 08:00–23:00 arası açığız; Türkçe, İngilizce, Rusça, Almanca, İspanyolca, Fransızca, Lehçe, Ukraynaca, Felemenkçe ve Arapça yazışabilirsiniz." },
      ],
      faq: [
        ['Kıyafetim yarın lazım, yetişir mi?', 'Evet; normal tamir ve tadilat aynı gün teslim edilir. Daha acilse 1–2 saatte hazırlanır; fotoğrafla yazarken acil olduğunu belirtin.'],
        ['Otelimden alıp getiriyor musunuz?', "Evet. Hizmet verdiğimiz tüm otel bölgelerinde otelden alım-teslim yapılır."],
        ['Fermuar değişimi ne kadar?', "Fermuar değişimi ₺300'den başlar; kıyafete ve fermuar türüne göre netleşir."],
        ['Hangi dillerde yazışabilirim?', 'Türkçe, İngilizce, Rusça, Almanca, İspanyolca, Fransızca, Lehçe, Ukraynaca, Felemenkçe ve Arapça.'],
      ],
      cta: "WhatsApp'tan fotoğraf gönderin", wa: 'Merhaba, kıyafetim için acil tamir gerekiyor. Fotoğrafı gönderiyorum.', crumb: 'Acil kıyafet tamiri',
    },
    en: {
      t: 'Urgent Clothing Repair in Antalya on Holiday | Terzi Can',
      d: 'Broken zipper, open seam or torn trousers on holiday in Antalya? Send a photo on WhatsApp for a price. Open daily 08:00–23:00, Konyaaltı.',
      h1: 'Urgent Clothing Repair on Holiday in Antalya',
      badge: 'Terzi Can · Konyaaltı, Antalya',
      lead: 'Broken zipper, open seam, torn trousers: there is a fix even on holiday. Send a photo of the garment on WhatsApp and we will tell you what can be done and the price.',
      secs: [
        { h: 'What can we fix?', ul: ['Zipper replacement', 'Trouser hemming', 'Waist taking in', 'Open seams and tear repairs', 'Buttons, lining and belt repairs'] },
        { h: 'How does it work?', ul: ['Send a photo of the problem on WhatsApp', 'We reply with what we will do and the price, in writing', 'Bring it to the workshop or ask for hotel or home pick-up and delivery in the areas we serve', 'Regular repairs are ready the same day; urgent jobs in 1–2 hours'] },
        { h: 'Workshop and opening hours', p: 'Our workshop is in Hurma, Konyaaltı. We are open every day of the week from 08:00 to 23:00 and you can write to us in Turkish, English, Russian, German, Spanish, French, Polish, Ukrainian, Dutch or Arabic.' },
      ],
      faq: [
        ['I need my clothes tomorrow. Is that possible?', 'Yes; regular repairs and alterations are ready the same day. If it is more urgent, it can be done in 1–2 hours; mention this when you send the photo.'],
        ['Can you collect from my hotel?', 'Yes. We offer hotel pick-up and delivery in every hotel area we cover.'],
        ['How much is a zipper replacement?', 'The final price of a zipper replacement depends on the garment and zipper type.'],
        ['Which languages can I write in?', 'Turkish, English, Russian, German, Spanish, French, Polish, Ukrainian, Dutch and Arabic.'],
      ],
      cta: 'Send a photo on WhatsApp', wa: 'Hello, I need an urgent clothing repair. I am sending a photo.', crumb: 'Urgent clothing repair',
    },
    ru: {
      t: 'Срочный ремонт одежды в Анталье в отпуске | Terzi Can',
      d: 'Сломалась молния, разошёлся шов или порвались брюки? Пришлите фото в WhatsApp и узнайте цену. Ежедневно 08:00–23:00, Коньяалты.',
      h1: 'Срочный ремонт одежды в Анталье во время отпуска',
      badge: 'Terzi Can · Коньяалты, Анталья',
      lead: 'Сломалась молния, разошёлся шов, порвались брюки: решение есть и в отпуске. Пришлите фото вещи в WhatsApp, и мы скажем, что можно сделать и сколько это стоит.',
      secs: [
        { h: 'Что мы ремонтируем?', ul: ['Замена молнии', 'Подшив брюк', 'Ушивание в талии', 'Зашивание швов и ремонт разрывов'] },
        { h: 'Как это работает?', ul: ['Пришлите фото проблемы в WhatsApp', 'Мы письменно сообщим, что будем делать и сколько это стоит', 'Принесите вещь в мастерскую или закажите забор и доставку из отеля или с дома: доступен и в отели, и на дом во всех районах', 'Обычный ремонт готов в тот же день; срочный — за 1–2 часа'] },
        { h: 'Мастерская и часы работы', p: 'Наша мастерская находится в Хурме, Коньяалты. Мы работаем каждый день с 08:00 до 23:00; можно писать по-турецки, по-английски, по-русски, по-немецки, по-испански, по-французски, по-польски, по-украински, по-нидерландски и по-арабски.' },
      ],
      faq: [
        ['Вещь нужна завтра. Успеете?', 'Да; обычный ремонт и подгонка готовы в тот же день. Если срочно — за 1–2 часа; укажите это, когда пришлёте фото.'],
        ['Вы забираете вещи из отеля?', 'Да. Забор из отеля и доставка обратно доступен во всех отельных районах, где мы работаем.'],
        ['Сколько стоит замена молнии?', 'Окончательная цена замены молнии зависит от вещи и типа молнии.'],
        ['На каком языке можно писать?', 'По-русски, по-английски, по-турецки и по-немецки.'],
      ],
      cta: 'Отправить фото в WhatsApp', wa: 'Здравствуйте, нужен срочный ремонт одежды. Отправляю фото.', crumb: 'Срочный ремонт одежды',
    },
    de: {
      t: 'Dringende Kleiderreparatur in Antalya im Urlaub | Terzi Can',
      d: 'Reißverschluss kaputt, Naht aufgegangen oder Hose gerissen? Foto per WhatsApp senden und Preis erfahren. Täglich 08:00–23:00, Konyaaltı.',
      h1: 'Dringende Kleiderreparatur im Urlaub in Antalya',
      badge: 'Terzi Can · Konyaaltı, Antalya',
      lead: 'Reißverschluss kaputt, Naht aufgegangen, Hose gerissen: Auch im Urlaub gibt es eine Lösung. Senden Sie ein Foto per WhatsApp, wir sagen Ihnen, was möglich ist und was es kostet.',
      secs: [
        { h: 'Was reparieren wir?', ul: ['Reißverschluss wechseln', 'Hosen kürzen', 'Bund enger machen', 'Aufgegangene Nähte und Risse'] },
        { h: 'So läuft es ab', ul: ['Foto des Problems per WhatsApp senden', 'Wir nennen Ihnen schriftlich Arbeit und Preis', 'In die Werkstatt bringen oder Abholung und Lieferung am Hotel oder zu Hause wünschen: für Hotels und zu Hause überall', 'Normale Reparaturen sind am selben Tag fertig; dringende in 1–2 Stunden'] },
        { h: 'Werkstatt und Öffnungszeiten', p: 'Unsere Werkstatt liegt in Hurma, Konyaaltı. Wir sind jeden Tag von 08:00 bis 23:00 Uhr erreichbar; Sie können auf Türkisch, Englisch, Russisch, Deutsch, Spanisch, Französisch, Polnisch, Ukrainisch, Niederländisch oder Arabisch schreiben.' },
      ],
      faq: [
        ['Ich brauche meine Kleidung morgen. Geht das?', 'Ja; normale Reparaturen und Änderungen sind am selben Tag fertig. Eilt es mehr, geht es in 1–2 Stunden; schreiben Sie das zum Foto dazu.'],
        ['Holen Sie die Kleidung im Hotel ab?', 'Ja. Abholung im Hotel und Rücklieferung bieten wir in allen von uns bedienten Hotelgebieten an.'],
        ['Was kostet ein Reißverschlusswechsel?', 'Der Endpreis für den Reißverschlusswechsel hängt vom Kleidungsstück und der Reißverschlussart ab.'],
        ['In welcher Sprache kann ich schreiben?', 'Türkisch, Englisch, Russisch, Deutsch, Spanisch, Französisch, Polnisch, Ukrainisch, Niederländisch und Arabisch.'],
      ],
      cta: 'Foto per WhatsApp senden', wa: 'Guten Tag, ich brauche eine dringende Kleiderreparatur. Ich sende ein Foto.', crumb: 'Dringende Kleiderreparatur',
    },
  },
  otel: {
    tr: {
      t: 'Otele Gelen Terzi Antalya: Nasıl Çalışır? | Terzi Can',
      d: "Otele gelen terzi nasıl çalışır? Fotoğraf gönderin, fiyat alın; kıyafetinizi otelden alıp teslim edelim. Aynı gün teslim, acilse 1–2 saat.",
      h1: 'Otele Gelen Terzi Antalya: Adım Adım Nasıl Çalışır?',
      badge: 'Terzi Can · Konyaaltı, Antalya',
      lead: "Tatilde terziye gitmek zorunda değilsiniz: kıyafetinizi otelinizden alıp atölyemizde düzeltir, otelinize geri getiririz. Başlamak için WhatsApp'tan fotoğraf göndermeniz yeterli.",
      secs: [
        { h: 'Adım adım', ul: ["WhatsApp'tan kıyafetin fotoğrafını ve otelinizin bölgesini yazın", 'Yapılacak işi ve fiyatı size bildiririz', 'Kıyafetinizi otelinizden alırız (isterseniz atölyeye de getirebilirsiniz)', 'Tadilatı Konyaaltı atölyemizde yaparız', 'Hazır olunca otelinize teslim ederiz'] },
        { h: 'Alım-teslim', p: "Otelden alım-teslim; Konyaaltı, Lara, Güzeloba, Kundu, Belek, Kemer ve Side (Manavgat) dahil hizmet verdiğimiz otel bölgelerinde yapılır. Ayrıntı WhatsApp'ta netleşir." },
        { h: 'Ne zaman hazır olur?', p: "Normal tamir ve tadilat aynı gün teslim edilir; acil işler 1–2 saatte hazırlanır. Özel dikimde süre modele ve adede göre belirlenir. Otelden çıkış tarihinizi baştan yazmanız yeterli." },
      ],
      faq: [
        ['Otele gelen terzi hizmeti var mı?', "Evet, otele gelip teslim ediyoruz; ayrıntıyı WhatsApp'tan yazabilirsiniz."],
        ['Hangi otel bölgelerine hizmet veriyorsunuz?', 'Konyaaltı merkezli çalışıyoruz; Lara, Güzeloba, Kundu, Belek, Kemer, Side ve diğer Antalya bölgelerindeki otellere servis veriyoruz. Bölgenizi yazın, uygunluğu ve ücreti söyleyelim.'],
        ['Fiyatı önceden öğrenebilir miyim?', "Evet. Fotoğraf gönderin, işlemden önce fiyatı WhatsApp'ta yazılı olarak söyleyelim."],
        ['Hangi saatlerde ulaşabilirim?', 'Her gün 08:00–23:00 arası.'],
      ],
      cta: "WhatsApp'tan fotoğraf gönderin", wa: 'Merhaba, otelime gelen terzi hizmeti hakkında bilgi almak istiyorum. Fotoğrafı gönderiyorum.', crumb: 'Otele gelen terzi nasıl çalışır',
    },
    en: {
      t: 'Hotel Tailor in Antalya: How It Works | Terzi Can',
      d: 'How does a hotel tailor work? Send a photo, get a price, and we collect and return clothes at your hotel. Same-day; urgent in 1–2 hours.',
      h1: 'Hotel Tailor in Antalya: How It Works, Step by Step',
      badge: 'Terzi Can · Konyaaltı, Antalya',
      lead: 'You do not have to go to a tailor on holiday: we collect your garment from your hotel, fix it in our workshop and bring it back. To start, just send a photo on WhatsApp.',
      secs: [
        { h: 'Step by step', ul: ['Send a photo of the garment and your hotel area on WhatsApp', 'We tell you what we will do and the price', 'We collect the garment from your hotel (or you can bring it to the workshop)', 'We do the work in our Konyaaltı workshop', 'We deliver it back to your hotel when it is ready'] },
        { h: 'Pick-up and delivery', p: 'We offer hotel pick-up and delivery in the hotel areas we cover, including Konyaaltı, Lara, Güzeloba, Kundu, Belek, Kemer and Side (Manavgat). Details are confirmed on WhatsApp.' },
        { h: 'When will it be ready?', p: 'Regular repairs and alterations are ready the same day; urgent jobs in 1–2 hours. For made-to-measure pieces the timing depends on the design and quantity. Just tell us your check-out date at the start.' },
      ],
      faq: [
        ['Do you visit hotels?', 'Yes, we visit hotels and deliver back; details are confirmed on WhatsApp.'],
        ['Which hotel areas do you serve?', 'We are based in Konyaaltı and serve hotels in Lara, Güzeloba, Kundu, Belek, Kemer, Side and other parts of Antalya. Tell us your area and we will confirm availability and the fee.'],
        ['Can I get the price in advance?', 'Yes. Send a photo and we will give you the price in writing on WhatsApp before we start.'],
        ['When can I reach you?', 'Every day from 08:00 to 23:00.'],
      ],
      cta: 'Send a photo on WhatsApp', wa: 'Hello, I would like to know about the hotel tailor service. I am sending a photo.', crumb: 'How a hotel tailor works',
    },
    ru: {
      t: 'Выездной портной в Анталье: как это работает | Terzi Can',
      d: 'Как работает выездной портной? Пришлите фото, узнайте цену — мы заберём вещи из отеля и вернём. В тот же день, срочно — 1–2 часа.',
      h1: 'Выездной портной в Анталье: как это работает шаг за шагом',
      badge: 'Terzi Can · Коньяалты, Анталья',
      lead: 'В отпуске не нужно искать ателье: мы заберём вещь из отеля, исправим её в мастерской и вернём обратно. Чтобы начать, достаточно прислать фото в WhatsApp.',
      secs: [
        { h: 'Шаг за шагом', ul: ['Пришлите в WhatsApp фото вещи и район вашего отеля', 'Мы сообщим, что будем делать и сколько это стоит', 'Мы заберём вещь из отеля (или вы можете принести её в мастерскую)', 'Выполним работу в нашей мастерской в Коньяалты', 'Когда всё готово, доставим в ваш отель'] },
        { h: 'Стоимость выезда', p: 'Забор из отеля и доставка доступен во всех отельных районах, где мы работаем: Коньяалты, Лара, Гюзельоба, Кунду, Белек, Кемер и Сиде (Манавгат). Детали уточняются в WhatsApp.' },
        { h: 'Когда будет готово?', p: 'Обычный ремонт и подгонка готовы в тот же день, срочные работы — за 1–2 часа. Срок индивидуального пошива зависит от модели и количества. Сразу напишите дату выезда из отеля.' },
      ],
      faq: [
        ['Выезжает ли портной в отель?', 'Да, выезжаем в отель и доставляем обратно; детали уточняются в WhatsApp.'],
        ['В какие районы с отелями вы выезжаете?', 'Мы работаем из Коньяалты и выезжаем в отели в Ларе, Гюзельобе, Кунду, Белеке, Кемере, Сиде и других районах Антальи. Напишите район, и мы подтвердим возможность и стоимость.'],
        ['Можно узнать цену заранее?', 'Да. Пришлите фото, и мы письменно назовём цену в WhatsApp до начала работы.'],
        ['В какое время можно написать?', 'Ежедневно с 08:00 до 23:00.'],
      ],
      cta: 'Отправить фото в WhatsApp', wa: 'Здравствуйте, хочу узнать об услуге выездного портного. Отправляю фото.', crumb: 'Как работает выездной портной',
    },
    de: {
      t: 'Schneider im Hotel Antalya: So funktioniert es | Terzi Can',
      d: 'So funktioniert der Hotel-Schneider: Foto senden, Preis erhalten, wir holen Ihre Kleidung im Hotel ab. Am selben Tag, eilig in 1–2 Std.',
      h1: 'Schneider im Hotel in Antalya: So funktioniert es Schritt für Schritt',
      badge: 'Terzi Can · Konyaaltı, Antalya',
      lead: 'Im Urlaub müssen Sie keinen Schneider suchen: Wir holen das Kleidungsstück im Hotel ab, ändern es in unserer Werkstatt und bringen es zurück. Zum Start genügt ein Foto per WhatsApp.',
      secs: [
        { h: 'Schritt für Schritt', ul: ['Foto des Kleidungsstücks und Ihre Hotelgegend per WhatsApp senden', 'Wir nennen Ihnen Arbeit und Preis', 'Wir holen das Stück im Hotel ab (oder Sie bringen es in die Werkstatt)', 'Wir erledigen die Arbeit in unserer Werkstatt in Konyaaltı', 'Fertig geliefert wird es zurück ins Hotel'] },
        { h: 'Servicegebühr', p: 'Abholung im Hotel und Rücklieferung bieten wir in allen von uns bedienten Hotelgebieten an: Konyaaltı, Lara, Güzeloba, Kundu, Belek, Kemer und Side (Manavgat). Details klären wir per WhatsApp.' },
        { h: 'Wann ist es fertig?', p: 'Normale Reparaturen und Änderungen sind am selben Tag fertig, dringende in 1–2 Stunden. Bei Maßanfertigung richtet sich die Dauer nach Modell und Stückzahl. Nennen Sie uns gleich Ihr Abreisedatum.' },
      ],
      faq: [
        ['Kostet der Hotel-Schneider extra?', 'Nein, Hotelbesuch und Lieferung sind möglich.'],
        ['Welche Hotelgegenden bedienen Sie?', 'Wir arbeiten von Konyaaltı aus und bedienen Hotels in Lara, Güzeloba, Kundu, Belek, Kemer, Side und anderen Teilen von Antalya. Nennen Sie Ihre Gegend, wir bestätigen Verfügbarkeit und Preis.'],
        ['Kann ich den Preis vorher erfahren?', 'Ja. Senden Sie ein Foto, wir nennen Ihnen den Preis vor Beginn schriftlich per WhatsApp.'],
        ['Wann kann ich Sie erreichen?', 'Täglich von 08:00 bis 23:00 Uhr.'],
      ],
      cta: 'Foto per WhatsApp senden', wa: 'Guten Tag, ich möchte mich über den Schneider-Service im Hotel informieren. Ich sende ein Foto.', crumb: 'So funktioniert der Hotel-Schneider',
    },
  },
  etkinlik: {
    tr: {
      t: 'Tatilde Abiye ve Takım Tadilatı Antalya | Terzi Can',
      d: "Düğün, gala ya da akşam yemeği için abiye, gece elbisesi ve takım elbise tadilatı. Abiye tadilatı fotoğrafa göre fiyatlanır. Fotoğraf gönderin, tarihinizi yazın.",
      h1: 'Antalya\'da Tatilde Etkinlik Kıyafeti Tadilatı: Abiye, Gece Elbisesi, Takım',
      badge: 'Terzi Can · Konyaaltı, Antalya',
      lead: "Düğün, gala ya da özel bir akşam için kıyafetiniz olmuyor mu? Daraltma, kısaltma ve fermuar değişimi için fotoğraf gönderin; etkinlik tarihinizi yazın, buna göre planlayalım.",
      secs: [
        { h: 'Neler yapıyoruz?', ul: ["Abiye ve gece elbisesi tadilatı: fotoğrafa göre", "Gelinlik tadilatı: fotoğrafa göre", 'Takım elbise ve ceket tadilatı', 'Daraltma, kısaltma, fermuar değişimi',
          'Ölçüye göre gece kıyafeti dikimi (fiyat fotoğrafa ve istediğiniz modele göre)'] },
        { h: 'Tarihinizi baştan yazın', p: "Etkinlik tarihini ve otelinizin bölgesini WhatsApp'ta yazın. Süre işe ve yoğunluğa göre değişir; abiye ve gelinlik gibi kapsamlı işlerde daha erken yazmanız gerekir. Yetişip yetişmeyeceğini baştan açıkça söyleriz." },
        { h: 'Alım ve teslim', p: "Eve ve otele alım-teslim hizmet verdiğimiz bölgelerde yapılır; ayrıntı WhatsApp'ta netleşir." },
      ],
      faq: [
        ['Abiye tadilatı ne kadar?', "Abiye ve gelinlik tadilatı fiyatı fotoğrafa veya işin detayına göre belirlenir; süre işin durumuna göre belirlenir."],
        ['Etkinliğim birkaç gün sonra, yetişir mi?', 'Tadilat aynı gün teslim edilir, acil işler 1–2 saatte hazırlanır; özel dikimde süre modele ve adede göre belirlenir. Tarihi yazın, baştan söyleyelim.'],
        ['Kıyafeti otelden alıyor musunuz?', "Evet, otelden alım ve teslim yapıyoruz."],
        ['Sıfırdan gece elbisesi diktirebilir miyim?', "Evet, ölçüye göre elbise dikimi yapıyoruz; fiyat fotoğrafa ve istediğiniz modele göre belirlenir, süre modele ve adede göre değişir. Gelinlik dikimi yapılmaz, yalnızca tadilat yapılır."],
      ],
      cta: "WhatsApp'tan fotoğraf gönderin", wa: 'Merhaba, bir etkinlik için kıyafet tadilatı gerekiyor. Fotoğrafı ve tarihi gönderiyorum.', crumb: 'Abiye ve takım tadilatı',
    },
    en: {
      t: 'Evening Dress & Suit Alteration in Antalya | Terzi Can',
      d: 'Alterations for a wedding, gala or dinner: evening dress, gown and suit. Evening dress alteration. Send a photo and your date.',
      h1: 'Event Outfit Alteration on Holiday in Antalya: Evening Dress, Gown, Suit',
      badge: 'Terzi Can · Konyaaltı, Antalya',
      lead: 'Is your outfit for a wedding, gala or special evening not fitting right? Send a photo for taking in, shortening or a zipper replacement, and tell us your event date so we can plan around it.',
      secs: [
        { h: 'What do we do?', ul: ['Evening dress and gown alteration', 'Wedding dress alteration', 'Suit and jacket alteration', 'Taking in, shortening, zipper replacement', 'Evening outfits made to measure (priced by photo and the model you want)'] },
        { h: 'Tell us your date first', p: 'Write your event date and hotel area on WhatsApp. Timing depends on the job and workload; bigger jobs such as evening or wedding dresses need an earlier start. We tell you honestly at the beginning whether it will be ready in time.' },
        { h: 'Pick-up and delivery', p: 'We offer hotel pick-up and delivery in the hotel areas we cover, and home pick-up and delivery too. Details are confirmed on WhatsApp.' },
      ],
      faq: [
        ['How much does an evening dress alteration cost?', 'The price of evening dress and wedding dress alterations depends on the work and is confirmed from a photo.'],
        ['My event is in a few days. Is that enough time?', 'Alterations are ready the same day and urgent jobs in 1–2 hours; for made-to-measure pieces the timing depends on the design and quantity. Tell us the date and we will say up front.'],
        ['Can you collect the outfit from my hotel?', 'Yes, we offer hotel pick-up and delivery.'],
        ['Can I have an evening dress made from scratch?', 'Yes, we make dresses to measure; the price is set by photo and the model you want, and timing depends on the design and quantity. We do not sew wedding dresses (alterations only).'],
      ],
      cta: 'Send a photo on WhatsApp', wa: 'Hello, I need an outfit altered for an event. I am sending a photo and the date.', crumb: 'Evening dress & suit alteration',
    },
    ru: {
      t: 'Подгонка вечернего платья и костюма в Анталье | Terzi Can',
      d: 'Подгонка наряда для свадьбы, гала или ужина: вечернее платье, костюм. Пришлите фото и дату.',
      h1: 'Подгонка наряда для события в отпуске в Анталье: платье, костюм',
      badge: 'Terzi Can · Коньяалты, Анталья',
      lead: 'Наряд для свадьбы, гала или особого вечера сидит не так? Пришлите фото для ушивания, укорачивания или замены молнии и напишите дату события, мы спланируем работу.',
      secs: [
        { h: 'Что мы делаем?', ul: ['Подгонка вечерних платьев', 'Подгонка свадебных платьев', 'Подгонка костюмов и пиджаков', 'Ушивание, укорачивание, замена молнии', 'Пошив вечернего наряда по меркам (пошив платья по меркам)'] },
        { h: 'Сразу напишите дату', p: 'Напишите в WhatsApp дату события и район вашего отеля. Срок зависит от работы и загрузки; для сложных работ, например вечерних и свадебных платьев, писать нужно заранее. Мы честно скажем в начале, успеем ли.' },
        { h: 'Забор и доставка', p: 'Забор из отеля и доставка доступен во всех отельных районах, где мы работаем; на дом — тоже. Детали уточняются в WhatsApp.' },
      ],
      faq: [
        ['Сколько стоит подгонка вечернего платья?', 'Точная цена подгонки вечерних и свадебных платьев зависит от работы и уточняется по фото.'],
        ['Событие через несколько дней. Успеете?', 'Подгонка готова в тот же день, срочные работы — за 1–2 часа; срок пошива зависит от модели и количества. Напишите дату, и мы сразу скажем.'],
        ['Вы заберёте наряд из отеля?', 'Да, забор из отеля и доставка доступен.'],
        ['Можно сшить вечернее платье с нуля?', 'Да, шьём платья по меркам; цена определяется по фото и желаемой модели, срок зависит от модели и количества. Свадебные платья не шьём — только подгонка.'],
      ],
      cta: 'Отправить фото в WhatsApp', wa: 'Здравствуйте, нужна подгонка наряда для события. Отправляю фото и дату.', crumb: 'Подгонка платья и костюма',
    },
    de: {
      t: 'Abendkleid & Anzug ändern in Antalya | Terzi Can',
      d: 'Änderungen für Hochzeit, Gala oder Dinner: Abendkleid, Festkleid, Anzug. Abendkleid ändern. Foto und Termin senden.',
      h1: 'Festkleidung im Urlaub in Antalya ändern: Abendkleid, Festkleid, Anzug',
      badge: 'Terzi Can · Konyaaltı, Antalya',
      lead: 'Passt Ihr Outfit für Hochzeit, Gala oder einen besonderen Abend nicht richtig? Senden Sie ein Foto für Enger-Machen, Kürzen oder Reißverschlusswechsel und nennen Sie uns Ihren Termin, dann planen wir danach.',
      secs: [
        { h: 'Was machen wir?', ul: ['Abend- und Festkleid ändern', 'Brautkleid ändern', 'Anzug und Sakko ändern', 'Enger machen, Kürzen, Reißverschluss wechseln', 'Abendmode nach Maß (Kleid nähen)'] },
        { h: 'Nennen Sie uns zuerst den Termin', p: 'Schreiben Sie uns per WhatsApp Ihr Veranstaltungsdatum und Ihre Hotelgegend. Die Dauer hängt von Arbeit und Auslastung ab; bei größeren Arbeiten wie Abend- oder Brautkleidern sollten Sie früh schreiben. Wir sagen Ihnen gleich ehrlich, ob es rechtzeitig klappt.' },
        { h: 'Abholung und Lieferung', p: 'Abholung im Hotel und Lieferung sind in allen von uns bedienten Hotelgebieten möglich; auch zu Hause ist es möglich.' },
      ],
      faq: [
        ['Was kostet es, ein Abendkleid zu ändern?', 'Der Preis für Abend- und Brautkleid-Änderungen hängt von der Arbeit ab und wird anhand eines Fotos genannt.'],
        ['Mein Termin ist in wenigen Tagen. Reicht die Zeit?', 'Änderungen sind am selben Tag fertig, dringende in 1–2 Stunden; bei Maßanfertigung je nach Modell und Stückzahl. Nennen Sie den Termin, wir sagen es sofort.'],
        ['Holen Sie das Outfit im Hotel ab?', 'Ja, Abholung im Hotel und Lieferung sind möglich.'],
        ['Kann ich ein Abendkleid ganz neu anfertigen lassen?', 'Ja, wir nähen Kleider nach Maß; der Preis richtet sich nach Foto und gewünschtem Modell, die Dauer nach Modell und Stückzahl. Brautkleider nähen wir nicht (nur Änderungen).'],
      ],
      cta: 'Foto per WhatsApp senden', wa: 'Guten Tag, ich brauche eine Änderung für ein Outfit zu einem Anlass. Ich sende Foto und Datum.', crumb: 'Abendkleid & Anzug ändern',
    },
  },
};
