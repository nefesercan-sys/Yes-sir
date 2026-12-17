import type { Metadata } from 'next';
import { OG_IMAGES, OG_IMAGE_URL } from '@/lib/business';
import KonuSayfasi, { type KonuData } from '@/components/terzi/KonuSayfasi';

import { resimFiyat } from '@/lib/meta-fit';
const BASE_URL = 'https://swaphubs.com';
const PATH = '/terzi/kot-ceket-mont-tadilati-antalya';

const DATA: KonuData = {
  path: PATH,
  name: 'Kot Ceket ve Kot Mont Tadilatı',
  h1: 'Kot Ceket ve Mont Tamiri Konyaaltı, Antalya',
  kisa: 'Terzi Can, Antalya Konyaaltı\'nda kot ceket ve kot mont kol/boy kısaltma ve daraltmayı 400 TL\'den başlayan fiyatlarla yapar; orijinal dikiş görünümü korunur. Normal işler aynı gün, acil işler 1–2 saatte teslim edilir.',
  waIlk: 'Merhaba, kot ceket/mont tadilatı için fiyat almak istiyorum. Fotoğrafı gönderiyorum.',
  facts: [
    ['Başlangıç fiyatı', '400 TL\'den'],
    ['Teslim süresi', 'Normal iş aynı gün · acilde 1–2 saat'],
    ['Çalışma saatleri', 'Her gün 08:00–23:00'],
    ['Servis', 'Eve ve otele alım-teslim'],
  ],
  turlerBaslik: 'Kot ceket ve montta neler yapıyoruz?',
  turler: [
    { ic: '🧥', baslik: 'Kol kısaltma', aciklama: 'Kol boyu ceket üzerinizdeyken işaretlenir ve kısaltılır.' },
    { ic: '📏', baslik: 'Boy kısaltma', aciklama: 'Ceket ve mont boyu ölçünüze göre ayarlanır.' },
    { ic: '📐', baslik: 'Daraltma', aciklama: 'Beden ve kol daraltma; orijinal dikiş görünümü korunacak şekilde.' },
    { ic: '🔥', baslik: 'Yırtık, sökük, yanık, delik', aciklama: 'Kot ceket ve kot montta yırtık, sökük, yanık ve delik onarımı; yapılabilirlik fotoğraftan değerlendirilir.' },
  ],
  fiyatBaslik: 'Kot ceket ve mont fiyatı',
  fiyatlar: [
    ['Kol kısaltma', '400 TL\'den'],
    ['Boy kısaltma', '400 TL\'den'],
    ['Beden / kol daraltma', '400 TL\'den'],
    ['Yırtık / sökük / yanık / delik onarımı', 'Fotoğrafa göre fiyat'],
  ],
  fiyatNot: 'Fiyatlar başlangıç fiyatıdır; kumaş kalınlığına ve işin kapsamına göre değişebilir. Net fiyat için fotoğrafı WhatsApp\'tan gönderin.',
  lowPrice: '400',
  adimlar: [
    { baslik: 'Fotoğraf gönderin', aciklama: 'Kot ceketin veya montun fotoğrafını WhatsApp\'tan yollayın.' },
    { baslik: 'Fiyat netleşir', aciklama: 'Yapılacak işe göre net fiyatı size bildiririz.' },
    { baslik: 'Getirin ya da alalım', aciklama: 'Atölyeye bırakın ya da eve/otele alım-teslim isteyin.' },
    { baslik: 'Teslim', aciklama: 'Normal işler aynı gün, acil işler 1–2 saatte teslim edilir.' },
  ],
  faq: [
    { q: 'Kot ceket kısaltma ve daraltma ne kadar?', a: 'Kot ceket ve kot mont kol/boy kısaltma ve daraltma 400 TL\'den başlar; net fiyat fotoğrafla söylenir.' },
    { q: 'Kot ceketin kolu kısaltılır mı?', a: 'Evet. Kol boyu ceket üzerinizdeyken işaretlenir; kısaltma 400 TL\'den başlar.' },
    { q: 'Kot ceket veya mont daraltılır mı?', a: 'Evet, beden ve kol daraltma yapıyoruz. Kumaş payına göre yapılabilecek işlem fotoğraftan değerlendirilir.' },
    { q: 'Orijinal dikiş görünümü korunur mu?', a: 'Orijinal dikiş görünümünü koruyacak şekilde çalışıyoruz; fotoğraf gönderirseniz yapılabilecek işlemi söyleriz.' },
    { q: 'Yırtık, sökük veya yanık kot ceket tamir edilir mi?', a: 'Evet. Yırtık ve sökükler dikilir; küçük yanık ve delikler çoğu zaman onarılabilir. Yapılıp yapılamayacağı kumaşa ve hasarın boyutuna göre fotoğraftan değerlendirilir.' },
    { q: 'Kot mont tadilatı ne kadar sürer?', a: 'Normal işler aynı gün, acil işler 1–2 saatte teslim edilir.' },
    { q: 'Eve veya otele gelip alıyor musunuz?', a: 'Evet. Eve ve otele alım-teslim yapıyoruz; adresinizi ve saat tercihinizi WhatsApp\'tan yazmanız yeterli.' },
  ],
  diger: [
    { href: '/terzi/kot-pantolon-paca-kisaltma-antalya', ad: 'Kot pantolon paça kısaltma' },
    { href: '/terzi/kot-pantolon-daraltma-antalya', ad: 'Kot pantolon daraltma' },
    { href: '/terzi/kot-etek-kisaltma-daraltma-antalya', ad: 'Kot etek kısaltma ve daraltma' },
    { href: '/terzi/mont-tamiri-tadilati-antalya', ad: 'Mont tamiri ve tadilatı' },
    { href: '/terzi/deri-ceket-tadilati-antalya', ad: 'Deri ceket tadilatı' },
  ],
  ctaBaslik: 'Kot ceketiniz mi büyük?',
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { absolute: 'Kot Ceket ve Mont Tadilatı Antalya · Aynı Gün | Terzi Can' },
  description: resimFiyat('Kot ceket ve kot mont kol kısaltma, boy kısaltma, daraltma ve orijinal görünümde dikiş 400 TL\'den. Normal iş aynı gün.'),
  keywords: [
    'kot ceket kısaltma',
    'kot ceket daraltma',
    'kot mont kısaltma',
    'kot mont daraltma',
    'kot ceket kol kısaltma',
    'kot ceket tadilatı fiyat',
    'kot mont tadilatı antalya',
  ],
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: { images: OG_IMAGES,  title: 'Kot Ceket ve Mont Tadilatı Antalya | Terzi Can', description: 'Kot ceket ve mont kısaltma, daraltma, orijinal dikiş. Aynı gün; Konyaaltı / Antalya.', url: `${BASE_URL}${PATH}`, siteName: 'Terzi Can Antalya', locale: 'tr_TR', type: 'website' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function Page() {
  return <KonuSayfasi d={DATA} kargoKisa />;
}
