import type { Metadata } from 'next';
import { OG_IMAGES } from '@/lib/business';
import KonuSayfasi, { type KonuData } from '@/components/terzi/KonuSayfasi';

const BASE_URL = 'https://swaphubs.com';
const PATH = '/terzi/fiyatlar';

const DATA: KonuData = {
  "name": "Terzi Fiyat Listesi",
  "path": "/terzi/fiyatlar",
  "h1": "Terzi Fiyat Listesi 2026 · Antalya Kıyafet Kısaltma, Daraltma, Fermuar",
  "kisa": "Antalya'da pantolon, kot, etek, gömlek, şort, tişört ve yelek kısaltma ve daraltma 200 TL'den, ceket, mont, kaban ve kot ceket 400 TL'den, fermuar değişimi 300 TL'den, abiye tadilatı 600 TL'den başlar (KDV dahil). Mont yanık tamiri 400 TL'den başlar. Yırtık, sökük ve delik onarımı fotoğrafa göre fiyatlanır. Fotoğrafı WhatsApp'tan gönderin, net fiyatı hemen söyleyelim.",
  "waIlk": "Merhaba, tadilat yaptırmak istediğim kıyafetin fotoğrafını gönderiyorum, fiyat alabilir miyim?",
  "facts": [
    [
      "Başlangıç fiyatı",
      "Kısaltma, daraltma 200 TL'den · fermuar 300 TL'den"
    ],
    [
      "Ceket, mont, kaban",
      "400 TL'den"
    ],
    [
      "Teslim süresi",
      "Normal iş aynı gün · acilde 1–2 saat"
    ],
    [
      "Servis",
      "Eve ve otele alım-teslim; ücret bölgeye göre"
    ]
  ],
  "turlerBaslik": "Hangi İş İçin Fiyat Arıyorsunuz?",
  "turler": [
    {
      "ic": "👖",
      "baslik": "Kısaltma ve daraltma",
      "aciklama": "Pantolon, kot, etek, gömlek, şort, tişört ve yelekte kısaltma, daraltma ve beden ayarı 200 TL'den başlar."
    },
    {
      "ic": "🧥",
      "baslik": "Ceket, mont, kaban",
      "aciklama": "Kol ve boy kısaltma, daraltma, beden ayarı 400 TL'den başlar. Mont yanık tamiri 400 TL'den başlar."
    },
    {
      "ic": "🔧",
      "baslik": "Fermuar değişimi",
      "aciklama": "Pantolon, etek, şort, mont ve ceket fermuarı 300 TL'den başlar."
    },
    {
      "ic": "🪡",
      "baslik": "Yırtık, sökük, yanık",
      "aciklama": "Yırtık, sökük ve delik onarımı fotoğrafa göre fiyatlanır; yapılabilirliği fotoğraftan söyleriz."
    }
  ],
  "fiyatBaslik": "Kıyafet ve İşleme Göre Başlangıç Fiyatları",
  "fiyatlar": [
    [
      "Pantolon, kot paça kısaltma",
      "200 TL'den"
    ],
    [
      "Pantolon ve kot daraltma, bel daraltma",
      "200 TL'den"
    ],
    [
      "Etek kısaltma ve daraltma",
      "200 TL'den"
    ],
    [
      "Gömlek kol, boy kısaltma ve daraltma",
      "200 TL'den"
    ],
    [
      "Şort ve tişört kısaltma, daraltma",
      "200 TL'den"
    ],
    [
      "Yelek daraltma, boy ve omuz ayarı",
      "200 TL'den"
    ],
    [
      "Ceket kol ve boy kısaltma, daraltma",
      "400 TL'den"
    ],
    [
      "Mont kısaltma, daraltma, beden ayarı",
      "400 TL'den"
    ],
    [
      "Mont yanık tamiri",
      "400 TL'den"
    ],
    [
      "Kaban ve palto kısaltma, daraltma",
      "400 TL'den"
    ],
    [
      "Kot ceket ve mont kısaltma, daraltma",
      "400 TL'den"
    ],
    [
      "Deri ceket tadilatı (onarım ve tadilat)",
      "400 TL'den"
    ],
    [
      "Fermuar değişimi (pantolon, etek, şort, mont, ceket)",
      "300 TL'den"
    ],
    [
      "Abiye elbise tadilatı ve fermuar",
      "600 TL'den"
    ],
    [
      "Yırtık, sökük, delik onarımı",
      "Fotoğrafa göre"
    ]
  ],
  "fiyatNot": "Başlangıç fiyatlarıdır (KDV dahil). Net fiyat kumaşa, astara ve işin kapsamına göre fotoğraftan söylenir. Deri ve kotta onarım ve tadilat yapılır, yeni dikim yapılmaz.",
  "lowPrice": "200",
  "adimlar": [
    {
      "baslik": "Fotoğraf gönderin",
      "aciklama": "Kıyafetin ve değişecek yerin fotoğrafını WhatsApp'tan gönderin."
    },
    {
      "baslik": "Fiyatı alın",
      "aciklama": "Fotoğrafa bakıp net fiyatı söyleriz."
    },
    {
      "baslik": "Getirin veya alım isteyin",
      "aciklama": "Atölyeye getirebilir ya da evden veya otelden alım isteyebilirsiniz."
    },
    {
      "baslik": "Teslim alın",
      "aciklama": "Normal işler aynı gün, acil işler 1–2 saatte teslim edilir."
    }
  ],
  "faq": [
    {
      "q": "Pantolon paça kısaltma ne kadar?",
      "a": "Pantolon ve kot paça kısaltma 200 TL'den başlar (KDV dahil). Net fiyat için fotoğraf yeterli."
    },
    {
      "q": "Mont ve ceket tadilatı ne kadar?",
      "a": "Ceket, mont, kaban ve kot ceket kısaltma ve daraltma 400 TL'den başlar. Mont yanık tamiri 400 TL'den başlar."
    },
    {
      "q": "Fermuar değişimi ne kadar?",
      "a": "Pantolon, etek, şort, mont ve ceket fermuar değişimi 300 TL'den başlar."
    },
    {
      "q": "Yırtık, sökük veya yanık tamir edilir mi?",
      "a": "Evet. Yırtık, sökük ve delik onarımı fotoğrafa göre fiyatlanır; mont yanık tamiri 400 TL'den başlar. Yapılabilirliği fotoğraftan söyleriz."
    },
    {
      "q": "Atölyeye gelemiyorum, nasıl ulaştırırım?",
      "a": "Antalya'da evden ve otelden alım-teslim yapıyoruz. Ücret bölgeye ve mesafeye göre değişir; ayrıntıyı WhatsApp'tan netleştiririz."
    }
  ],
  "diger": [
    {
      "href": "/terzi/paca-kisaltma-antalya",
      "ad": "Paça kısaltma"
    },
    {
      "href": "/terzi/hizmet/bel-daraltma",
      "ad": "Bel daraltma"
    },
    {
      "href": "/terzi/mont-tamiri-tadilati-antalya",
      "ad": "Mont tamiri ve tadilatı"
    },
    {
      "href": "/terzi/fermuar-degisimi",
      "ad": "Fermuar değişimi"
    },
    {
      "href": "/terzi/yelek-tamiri-tadilati-antalya",
      "ad": "Yelek tamiri"
    },
    {
      "href": "/terzi/kaban-palto-tadilati-antalya",
      "ad": "Kaban ve palto"
    },
    {
      "href": "/terzi",
      "ad": "Tüm terzi hizmetleri"
    }
  ],
  "ctaBaslik": "Kıyafetinizin Fotoğrafını Gönderin, Fiyatı Söyleyelim"
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { absolute: "Terzi Fiyat Listesi Antalya · Kısaltma, Daraltma, Fermuar" },
  description: "Antalya terzi fiyatları: kısaltma ve daraltma 200 TL'den, ceket ve mont 400 TL'den, fermuar 300 TL'den (KDV dahil). Fotoğraf gönderin, fiyat alın.",
  keywords: ["terzi fiyat listesi", "terzi fiyatları antalya", "paça kısaltma fiyatı", "mont tamiri fiyatı", "fermuar değişimi fiyatı", "bel daraltma fiyatı", "ceket daraltma fiyatı"],
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: { images: OG_IMAGES, title: "Terzi Fiyat Listesi Antalya | Terzi Can", description: "Kıyafet kısaltma, daraltma, fermuar ve tamir fiyatları. Fotoğraf gönderin, fiyat alın." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function Page() {
  return <KonuSayfasi d={DATA} kargoKisa />;
}
