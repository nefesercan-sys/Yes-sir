import type { Metadata } from 'next';
import { OG_IMAGES, OG_IMAGE_URL } from '@/lib/business';
import KonuSayfasi, { type KonuData } from '@/components/terzi/KonuSayfasi';

import { resimFiyat } from '@/lib/meta-fit';
const BASE_URL = 'https://swaphubs.com';
const PATH = '/terzi/mont-tamiri-tadilati-antalya';

const DATA: KonuData = {
  path: PATH,
  name: 'Mont Tamiri ve Tadilatı',
  h1: 'Mont Tamiri ve Tadilatı Konyaaltı, Antalya',
  kisa: 'Terzi Can, Antalya Konyaaltı\'nda mont boy ve kol kısaltma ile daraltmayı 400 TL\'den, mont fermuarı değişimini 300 TL\'den başlayan fiyatlarla yapar. Normal işler aynı gün, acil işler 1–2 saatte teslim edilir. Çift taraflı, kaz tüyü, şişme, yağmurluk ve deri mont dahil her mont çeşidinde yırtık, sökük, yanık ve delik onarımı, kısaltma, daraltma ve beden ayarı yapılır.',
  waIlk: 'Merhaba, mont tamiri/tadilatı için fiyat almak istiyorum. Fotoğrafı gönderiyorum.',
  facts: [
    ['Başlangıç fiyatı', 'Tadilat 400 TL\'den · fermuar 300 TL\'den'],
    ['Teslim süresi', 'Normal iş aynı gün · acilde 1–2 saat'],
    ['Çalışma saatleri', 'Her gün 08:00–23:00'],
    ['Servis', 'Eve ve otele alım-teslim'],
  ],
  turlerBaslik: 'Montta hangi işleri yapıyoruz?',
  turler: [
    { ic: '📏', baslik: 'Boy ve kol kısaltma', aciklama: 'Mont boyu ve kol boyu, mont üzerinizdeyken işaretlenip kısaltılır.' },
    { ic: '📐', baslik: 'Daraltma', aciklama: 'Beden ve kol daraltma; yapılabilecek işlem fotoğraftan değerlendirilir.' },
    { ic: '🔧', baslik: 'Mont tamiri', aciklama: 'Söküklerin dikilmesi ve yırtık onarımı.' },
    { ic: '🧷', baslik: 'Fermuar değişimi', aciklama: 'Mont, kaban ve ceket fermuarı değişimi.' },
    { ic: '🔥', baslik: 'Yırtık, sökük, yanık, delik', aciklama: 'Yırtık, sökük, yanık ve delik onarımı; yapılabilirlik kumaşa ve hasara göre fotoğraftan değerlendirilir.' },
    { ic: '🪶', baslik: 'Her mont çeşidi', aciklama: 'Çift taraflı, kaz tüyü, şişme, yağmurluk ve deri montlarda kısaltma, daraltma, beden ayarı ve onarım.' },
  ],
  fiyatBaslik: 'Mont tamir ve tadilat fiyatı',
  fiyatlar: [
    ['Mont boy / kol kısaltma', '400 TL\'den'],
    ['Mont daraltma', '400 TL\'den'],
    ['Mont fermuarı değişimi', '300 TL\'den'],
    ['Mont beden ayarı', '400 TL\'den'],
    ['Yanık onarımı', '400 TL\'den'],
    ['Deri mont tamir / tadilat', '400 TL\'den'],
    ['Yırtık / sökük / delik onarımı', 'Fotoğrafa göre fiyat'],
    ['Kaz tüyü / şişme / çift taraflı / yağmurluk mont', 'Fotoğrafa göre fiyat'],
    ['Mont dikimi', 'Modele göre'],
  ],
  fiyatNot: 'Fiyatlar başlangıç fiyatıdır; montun kumaşına ve işin kapsamına göre değişebilir. Net fiyat için fotoğrafı WhatsApp\'tan gönderin.',
  lowPrice: '300',
  adimlar: [
    { baslik: 'Fotoğraf gönderin', aciklama: 'Montun ve yapılacak yerin fotoğrafını WhatsApp\'tan yollayın.' },
    { baslik: 'Fiyat netleşir', aciklama: 'Yapılacak işe göre net fiyatı bildiririz.' },
    { baslik: 'Getirin ya da alalım', aciklama: 'Atölyeye bırakın ya da eve/otele alım-teslim isteyin.' },
    { baslik: 'Teslim', aciklama: 'Normal işler aynı gün, acil işler 1–2 saatte teslim edilir.' },
  ],
  faq: [
    { q: 'Mont tamiri ve tadilatı ne kadar?', a: 'Mont boy/kol kısaltma ve daraltma 400 TL\'den, mont fermuarı değişimi 300 TL\'den başlar. Net fiyat fotoğrafla WhatsApp\'tan söylenir.' },
    { q: 'Mont kısaltma ve kol kısaltma yapıyor musunuz?', a: 'Evet. Boy ve kol, mont üzerinizdeyken işaretlenip kısaltılır; başlangıç fiyatı 400 TL\'dir.' },
    { q: 'Mont daraltma yapılıyor mu?', a: 'Evet, beden ve kol daraltma yapıyoruz; yapılabilecek işlem fotoğraftan değerlendirilir.' },
    { q: 'Mont fermuarı değişiyor mu?', a: 'Evet. Mont, kaban ve ceket fermuarı değişimi 300 TL\'den başlar.' },
    { q: 'Yırtık, yanık veya delik olan mont tamir edilir mi?', a: 'Evet. Yırtık ve sökükler dikilir; küçük yanık ve delikler çoğu zaman onarılabilir. Yapılıp yapılamayacağı kumaşa, astara ve hasarın boyutuna göre fotoğraftan değerlendirilir; mont yanık tamiri 400 TL\'den başlar.' },
    { q: 'Çift taraflı mont, kaz tüyü mont ve şişme mont tamir edilir mi?', a: 'Evet. Çift taraflı, kaz tüyü ve şişme montlarda yırtık, yanık ve delik onarımı, boy ve kol kısaltma, daraltma ve fermuar değişimi yapılır. Yapılabilecek işlem kumaşa, dolguya ve astara göre fotoğraftan değerlendirilir.' },
    { q: 'Yağmurluk mont tamir edilir mi?', a: 'Evet. Yağmurluk montlarda kısaltma, daraltma, fermuar değişimi ve yırtık/delik onarımı yapılır. Su geçirmez kumaşlarda dikiş deliği oluşabileceği için yapılabilecek işlem fotoğraftan değerlendirilir.' },
    { q: 'Deri mont tamir ve tadilatı yapılıyor mu?', a: 'Evet. Deri mont tamir ve tadilatı 400 TL\'den başlar: kısaltma, daraltma, yırtık ve yanık onarımı, fermuar değişimi. Deri montun yeni dikimi yapılmaz; onarım ve tadilat yapılır.' },
    { q: 'Mont beden ayarı ve mont dikimi yapılıyor mu?', a: 'Evet. Mont beden, kol ve boy ayarı 400 TL\'den başlar. Ölçüye göre mont dikimi de yapılır; fiyat model ve kumaşa göre fotoğrafla söylenir.' },
    { q: 'Mont tadilatı ne kadar sürer?', a: 'Normal işler aynı gün, acil işler 1–2 saatte teslim edilir. Kapsamlı işlerde süreyi fotoğrafı görünce söyleriz.' },
    { q: 'Eve veya otele gelip alıyor musunuz?', a: 'Evet. Eve ve otele alım-teslim yapıyoruz; adresinizi ve saat tercihinizi WhatsApp\'tan yazmanız yeterli.' },
  ],
  diger: [
    { href: '/terzi/kaban-palto-tadilati-antalya', ad: 'Kaban ve palto tadilatı' },
    { href: '/terzi/yelek-tamiri-tadilati-antalya', ad: 'Yelek tamiri ve tadilatı' },
    { href: '/terzi/fermuar-degisimi', ad: 'Fermuar değişimi' },
    { href: '/terzi/deri-ceket-tadilati-antalya', ad: 'Deri ceket tadilatı' },
    { href: '/terzi/kot-ceket-mont-tadilati-antalya', ad: 'Kot ceket ve mont' },
    { href: '/terzi/paca-kisaltma-antalya', ad: 'Paça kısaltma' },
    { href: '/terzi', ad: 'Tüm terzi hizmetleri' },
  ],
  ctaBaslik: 'Montunuzu mu yaptıracaksınız?',
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { absolute: "Mont Tamiri ve Tadilatı Antalya · ₺400'den" },
  description: resimFiyat('Mont boy ve kol kısaltma, daraltma 400 TL\'den; mont fermuarı değişimi 300 TL\'den. Normal iş aynı gün, acil 1–2 saat. Her gün 08–23.'),
  keywords: ['mont tamiri','mont tadilatı','mont kısaltma','mont daraltma','mont kol kısaltma','mont tamiri antalya','mont tadilatı fiyat','kaban tadilatı','kaz tüyü mont tamiri','şişme mont tamiri','çift taraflı mont tamiri','yağmurluk mont tamiri','deri mont tamiri','mont yanık tamiri','mont yırtık tamiri'],
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: { images: OG_IMAGES,  title: 'Mont Tamiri ve Tadilatı Antalya | Terzi Can', description: 'Mont kısaltma, daraltma, tamir ve fermuar değişimi. Aynı gün; Konyaaltı / Antalya.', url: `${BASE_URL}${PATH}`, siteName: 'Terzi Can Antalya', locale: 'tr_TR', type: 'website' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function Page() {
  return <KonuSayfasi d={DATA} kargoFermuar />;
}
