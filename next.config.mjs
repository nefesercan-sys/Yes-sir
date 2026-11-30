/** @type {import('next').NextConfig} */
const CSP_REPORT_ONLY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://vercel.live https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://res.cloudinary.com https://images.unsplash.com https://ui-avatars.com https://maps.gstatic.com https://maps.googleapis.com https://*.googleusercontent.com https://www.google-analytics.com",
  "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://api.cloudinary.com https://www.google-analytics.com",
  "frame-src 'self' https://www.google.com https://maps.google.com https://www.youtube.com",
  "media-src 'self' https://res.cloudinary.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ')

const CSP_ENFORCED = ["frame-ancestors 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'"].join('; ')

const nextConfig = {
  poweredByHeader: false,

  compiler: {
    removeConsole: process.env.NODE_ENV === 'production'
      ? { exclude: ['error', 'warn'] }
      : false,
  },

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'www.swaphubs.com' },
      { protocol: 'https', hostname: 'swaphubs.com' },
      { protocol: 'https', hostname: 'maps.googleapis.com' },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
  },

  async rewrites() {
    return []
  },

  async redirects() {
    return [
      // Görseller anahtar kelimeli adlarla yeniden adlandırıldı (23 Kasım 2026): eski adresler 301
      ...Object.entries({"/images/elbise-dikimi/atelier-dress.jpg": "/images/elbise-dikimi/antalya-terzi-elbise-dikimi-atolye.jpg", "/images/elbise-dikimi/jumpsuit-harbor.jpg": "/images/elbise-dikimi/antalya-terzi-tulum-ozel-dikim.jpg", "/images/elbise-dikimi/sea-dress.jpg": "/images/elbise-dikimi/antalya-terzi-yazlik-elbise-dikimi.jpg", "/images/elbise-dikimi/wrap-dress-stone.jpg": "/images/elbise-dikimi/antalya-terzi-kruvaze-elbise-dikimi.jpg", "/images/elbise-dikimi/hero-couple.jpg": "/images/elbise-dikimi/antalya-terzi-elbise-takim-ozel-dikim.jpg", "/images/terzi/card-tadilat.jpg": "/images/terzi/antalya-terzi-tamir-tadilat.jpg", "/images/terzi/card-bay-terzi.jpg": "/images/terzi/antalya-bay-terzi-takim-elbise.jpg", "/images/terzi/card-gelinlik.jpg": "/images/terzi/antalya-terzi-gelinlik-abiye-tadilati.jpg", "/images/terzi/card-atolye.jpg": "/images/terzi/antalya-terzi-dikis-atolyesi.jpg", "/og/terzi-can.jpg": "/og/antalya-terzi-can-dikim-tamir-tadilat.jpg", "/og/logo.png": "/og/terzi-can-antalya-terzi-logo.png", "/logo.png": "/terzi-can-antalya-terzi-logo.png"}).map(([eski, yeni]) => ({ source: eski, destination: yeni, permanent: true })),
      // Görseller anahtar kelimeli adlarla yeniden adlandırıldı (23 Kasım 2026): eski adresler 301
      ...Object.entries({"keten-kadin-evde": "antalya-terzi-keten-gomlek-pantolon-ozel-dikim", "keten-blazer-atolye": "antalya-terzi-kadin-keten-takim-dikim", "keten-erkek-gomlek": "antalya-terzi-erkek-keten-gomlek-dikim", "keten-pantolon-katli": "antalya-terzi-keten-pantolon-paca-kisaltma", "erkek-gomlek-atolye": "antalya-terzi-erkek-gomlek-pantolon-tadilat", "kadin-trenckot-atolye": "antalya-terzi-kadin-trenckot-tadilat", "erkek-palto-atolye": "antalya-terzi-erkek-palto-tadilati", "sef-mutfak-uniforma": "antalya-terzi-asci-uniformasi-dikim", "atolye-kesim-masasi": "antalya-terzi-dikis-atolyesi-kalip-kesim", "abiye-elbise-atolye": "antalya-terzi-abiye-elbise-dikim-tadilat", "abiye-askida": "antalya-terzi-abiye-tamiri-tadilati", "erkek-takim-olcu": "antalya-terzi-takim-elbise-olcu-prova", "manken-palto-takim": "antalya-terzi-palto-ceket-ozel-dikim", "manken-bej-ceket": "antalya-terzi-kadin-ceket-dikimi", "pilili-etek": "antalya-terzi-pliseli-etek-kisaltma", "beyaz-gomlek-katli": "antalya-terzi-gomlek-daraltma-kisaltma", "sweatshirt-katli": "antalya-terzi-sweatshirt-tamir-tadilat", "yun-pantolon-metre": "antalya-terzi-kumas-pantolon-tadilat", "palto-yaka-detay": "antalya-terzi-palto-ceket-tamiri", "polar-yelek": "antalya-terzi-yelek-tamiri-fermuar", "eve-gelen-terzi": "antalya-eve-otele-gelen-terzi", "paca-kisaltma": "antalya-terzi-paca-kisaltma", "dikis-makinesi": "antalya-terzi-dikim-tamir-elbise-tadilati", "antalya-terzi-dikim-tamir-dikis-makinesi": "antalya-terzi-dikim-tamir-elbise-tadilati", "antalya-terzi-dikim-tamir-dikis-makinesi-640": "antalya-terzi-dikim-tamir-elbise-tadilati-640", "gelinlik-abiye": "antalya-terzi-gelinlik-tadilati", "hazir-giyim-atolye": "antalya-tekstil-tisort-seri-uretim", "kalip-ve-makas": "antalya-terzi-ozel-dikim-kalip-makas", "bel-daraltma-manken": "antalya-terzi-elbise-bel-daraltma", "uniforma": "antalya-uniforma-dikim-uretim", "bez-canta-atolye": "antalya-baskili-bez-canta-uretim", "fermuar-degisimi": "antalya-terzi-fermuar-degisimi-tamiri"}).map(([eski, yeni]) => ({ source: `/gorseller/${eski}.webp`, destination: `/gorseller/${yeni}.webp`, permanent: true })),
      // www → www'siz yönlendirme
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.swaphubs.com' }],
        destination: 'https://swaphubs.com/:path*',
        permanent: true,
      },
      // İlan/pazar, bal ve üyelik sistemi kaldırıldı; site yalnızca terzi sitesidir (kalıcı 301). /giris yalnızca yönetici girişidir.
      ...['ilan', 'ilanlar', 'ilan-ver', 'ilan-detay', 'ilan-duzenle', 'kesfet', 'bal', 'kayit', 'uye-ol', 'panel', 'terzi-panel', 'terzi-admin', 'mesajlar', 'otel-profil', 'sifremi-unuttum', 'sifre-sifirla'].flatMap((slug) => [
        { source: `/${slug}`, destination: '/terzi', permanent: true },
        { source: `/${slug}/:path*`, destination: '/terzi', permanent: true },
      ]),
      { source: '/terzi-talep', destination: '/terzi/iletisim', permanent: true },
      // Kopya sayfa (30 Kasım 2026): metni %75 aynıydı, 28 günde 0 gösterim; adı verilmeyen hizmetleri (ütü/kuru temizleme) içeriyordu → Konyaaltı adrese gelen terzi sayfasına
      { source: '/antalya-terzi-dikim-utu-kuru-temizleme-tekstil-imalat', destination: '/konyaalti-terzi-adrese-gelen-servis', permanent: true },
      // Denetim (29 Kasım 2026): eski pazaryerinin dil önekli adresleri (/tr/ilanlar, /en/kesfet…) 200 'Bulunamadı' dönüyordu → /terzi
      ...['ilan', 'ilanlar', 'kesfet', 'kayit', 'uye-ol', 'panel', 'mesajlar'].map((slug) => ({ source: `/:locale(tr|en|ru|de|es|fr|pl|uk|nl|ar)/${slug}/:path*`, destination: '/terzi', permanent: true })),
      // Eski ilçe/mahalle kök adresleri (içeriksiz 200 dönüyordu) → asıl sayfalar
      { source: '/terzi/konyaalti', destination: '/antalya-konyaalti-terzi-elbise-dikim-tadilat-utu-hizmeti', permanent: true },
      { source: '/terzi/muratpasa', destination: '/terzi/antalya/muratpasa', permanent: true },
      { source: '/terzi-konyaalti/:mahalle', destination: '/terzi/konyaalti/:mahalle', permanent: true },
      // Meltem, Şirinyalı, Fener, Güzeloba Muratpaşa mahallesi: /terzi/konyaalti/<slug> kopyası 301 ile asıl sayfaya (canonical zaten oradaydı)
      ...['meltem', 'sirinyali', 'fener', 'guzeloba'].map((slug) => ({ source: `/terzi/konyaalti/${slug}`, destination: `/terzi/muratpasa/${slug}`, permanent: true })),
      // Kopya sayfa: canonical'ı zaten Konyaaltı tadilat sayfasıydı; 301 ile birleştirildi (genel tarama, 23 Kasım)
      { source: '/antalya-konyaalti-terzi-elbise-dikim-tamir-tadilat', destination: '/antalya-konyaalti-terzi-elbise-dikim-tadilat-utu-hizmeti', permanent: true },
      // Search Console yönlendirme hatası (23 Kasım): eski şehir sayfaları ve eski ölçü rehberi adresi
      { source: '/terzi/bursa', destination: '/online-terzi-hizmeti', permanent: true },
      { source: '/terzi/adana', destination: '/online-terzi-hizmeti', permanent: true },
      { source: '/online-terzi-hizmeti/olcu-rehberi', destination: '/terzi/olcu-alma-rehberi', permanent: true },
      // Kuru temizleme/ütü hizmeti şimdilik verilmiyor (geçici 307; geri açmak için bu kaydı silin ve sitemap-terzi.xml/route.ts + link listelerine ekleyin).
      // Kuru temizleme adresi taşınan sayfa (adreste kuru temizleme geçiyordu, hizmet verilmiyor)
      // /antalya-terzi-dikim-utu-kuru-temizleme-tekstil-imalat: sahibin kararıyla geri açıldı (23 Kasım 2026), yönlendirme kaldırıldı.
      // Sayfası olmayan eski ilçe adresleri (Google'da dizinde kalmış olabilir) → terzi ana sayfası.
      // Manavgat, Kemer, Kepez ve Döşemealtı'nın /terzi/antalya/<slug> sayfaları vardır (yönlendirme yok).
      ...['elmali', 'korkuteli', 'kas', 'kalkan', 'finike', 'kumluca', 'alanya', 'gazipasa'].map((slug) => ({
        source: `/terzi/antalya/${slug}`, destination: '/terzi', permanent: true,
      })),
      // Eski /terzi/bolge/manavgat adresi (bölge sayfası yok) ilçe sayfasına gider
      { source: '/terzi/bolge/manavgat', destination: '/terzi/antalya/manavgat', permanent: true },
      // Kendi sayfası olan bölgelerin /terzi/bolge/<slug> adresi üretilmiyor (404); Google'da kalan eski adresler kendi sayfasına gider.
      { source: '/terzi/bolge/konyaalti', destination: '/antalya-konyaalti-terzi-elbise-dikim-tadilat-utu-hizmeti', permanent: true },
      ...['hurma', 'liman', 'gursu', 'uncali', 'sarisu'].map((slug) => ({ source: `/terzi/bolge/${slug}`, destination: `/terzi/konyaalti/${slug}`, permanent: true })),
      ...['meltem', 'fener', 'sirinyali', 'guzeloba'].map((slug) => ({ source: `/terzi/bolge/${slug}`, destination: `/terzi/muratpasa/${slug}`, permanent: true })),
      ...['muratpasa', 'lara', 'kundu', 'kepez', 'aksu', 'dosemealti', 'belek', 'side', 'serik', 'kemer', 'beldibi'].map((slug) => ({ source: `/terzi/bolge/${slug}`, destination: `/terzi/antalya/${slug}`, permanent: true })),
      // Kendi sayfası olan hizmetlerin /terzi/hizmet/<slug> adresi üretilmiyor (404) → kendi sayfası
      { source: '/terzi/hizmet/pantolon-paca-kisaltma', destination: '/terzi/paca-kisaltma-antalya', permanent: true },
      { source: '/terzi/hizmet/fermuar-degisimi-tamiri', destination: '/terzi/fermuar-degisimi', permanent: true },
      { source: '/terzi/hizmet/elbise-dikimi', destination: '/antalya-terzi-elbise-dikimi', permanent: true },
      // Meltem, Şirinyalı, Fener, Güzeloba: /terzi/konyaalti/<slug> da 200 verir (canonical Muratpaşa); yalnız yazım hatalı /terzi-konyalti/ yönlenir
      ...['meltem', 'sirinyali', 'fener', 'guzeloba'].flatMap((slug) => [
        { source: `/terzi-konyalti/${slug}`, destination: `/terzi/muratpasa/${slug}`, permanent: true },
      ]),
      // Search Console 404: Türkçe karakterli eski mahalle adresleri ve kesik adres → gerçek sayfa
      ...[['çakırlar', 'cakirlar'], ['uncalı', 'uncali'], ['gürsu', 'gursu'], ['sarısu', 'sarisu']].map(([eski, yeni]) => ({
        source: `/terzi/konyaalti/${eski}`, destination: `/terzi/konyaalti/${yeni}`, permanent: true,
      })),
      { source: '/online-terzi-hizme', destination: '/online-terzi-hizmeti', permanent: true },
      // Kısa yorum linki: swaphubs.com/yorum -> Google yorum yazma sayfası
      { source: '/yorum', destination: 'https://g.page/r/CaC4HSUlclRZEAE/review', permanent: false },
      // Fiziksel olarak olmayan/yanlış yazılan sayfaların yönlendirmeleri korundu
      // Gelinlik: gerçek sayfa app/terzi/hizmet/[hizmet] (gelinlik-abiye-tadilati). Eski/yazım hatalı adresler ona yönlenir.
      { source: '/terzi/gelinlik-tadilati', destination: '/terzi/hizmet/gelinlik-abiye-tadilati', permanent: true },
      { source: '/terzi/gekinlik-tadilati', destination: '/terzi/hizmet/gelinlik-abiye-tadilati', permanent: true },
      { source: '/terzi/gelinlik-tadilati-antalya', destination: '/terzi/hizmet/gelinlik-abiye-tadilati', permanent: true },
      { source: '/terzi-hizmet', destination: '/terzi/hizmet', permanent: true },
      { source: '/tailor-service', destination: '/en/tailor-services', permanent: true },
      { source: '/terzi-konyalti/:mahalle', destination: '/terzi/konyaalti/:mahalle', permanent: true },
      { source: '/dikis-atolyesi-antalya', destination: '/terzi/dikis-atolyesi-antalya', permanent: true },

      // DİKKAT: /terzi/fermuar-degisimi GitHub'da olduğu için YÖNLENDİRİLMİYOR, SERBEST BIRAKILDI.
      // Sadece sonu -antalya ile biten hatalı versiyonunu gerçek sayfasına aktarıyoruz.
      { source: '/terzi/fermuar-degisimi-antalya', destination: '/terzi/fermuar-degisimi', permanent: true },

      // Bu sayfalar swaphubs.com'da kalır (yönlendirme yok): 200 OK yanıtı verir ve sitemap'te listelenir.
    ]
  },

  async headers() {
    return [
      // Hız (30 Kasım 2026): sayfalar kök layout'taki dil başlığı yüzünden her istekte yeniden üretiliyordu (Cache-Control: private).
      // İçerik yalnız adrese bağlı (çerez/oturum yok), bu yüzden Vercel CDN'de 1 saat önbelleğe alınır; her yeni yayında Vercel önbelleği temizler.
      // Bu başlık yalnız Vercel CDN'i etkiler; tarayıcıya giden Cache-Control değişmez.
      {
        source: '/((?!api/|_next/).*)',
        headers: [
          { key: 'Vercel-CDN-Cache-Control', value: 'max-age=3600, stale-while-revalidate=86400' },
        ],
      },
      // Global güvenlik başlıkları
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Content-Security-Policy-Report-Only', value: CSP_REPORT_ONLY },
          // Zararsız yönergeler ZORUNLU: script/style kısıtı yok, bu yüzden mevcut işlevi bozmaz
          { key: 'Content-Security-Policy', value: CSP_ENFORCED },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self), payment=()' },
        ],
      },
      // API: no-index, no-cache
      {
        source: '/api/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'no-store, max-age=0' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
      // Dil başlıkları (tek değer)
      { source: '/en/(.*)', headers: [{ key: 'Content-Language', value: 'en' }] },
      { source: '/ru/(.*)', headers: [{ key: 'Content-Language', value: 'ru' }] },
      { source: '/de/(.*)', headers: [{ key: 'Content-Language', value: 'de' }] },
      { source: '/es/(.*)', headers: [{ key: 'Content-Language', value: 'es' }] },
      { source: '/fr/(.*)', headers: [{ key: 'Content-Language', value: 'fr' }] },
      { source: '/pl/(.*)', headers: [{ key: 'Content-Language', value: 'pl' }] },
      { source: '/uk/(.*)', headers: [{ key: 'Content-Language', value: 'uk' }] },
      { source: '/nl/(.*)', headers: [{ key: 'Content-Language', value: 'nl' }] },
      { source: '/ar/(.*)', headers: [{ key: 'Content-Language', value: 'ar' }] },

      // Giriş gerektiren sayfalar — noindex
      { source: '/giris',            headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/admin(.*)',        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/admin-ai(.*)',     headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/online-terzi-hizmeti/client', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },

      // Not: indexlenebilirlik sayfa metadata'sındaki robots ile belirlenir; zorla 'index' başlığı eklenmez.
    ]
  },
}

export default nextConfig
