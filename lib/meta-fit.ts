// description alanını arama sonuçlarında kesilmemesi için en çok `max` karakterde tutar.
// Önce sondaki "☎ telefon" kısmı atılır; hâlâ uzunsa son tam cümleye (yoksa kelimeye) kadar kısaltılır.
/** "Terziye sor" çağrısı: açıklamanın başında numaradan önce yazılır (dile göre). */
export const ASK: Record<string, string> = {
  tr: 'Terziye sor', en: 'Ask the tailor', de: 'Schneider fragen', ru: 'Спросите в ателье', es: 'Pregunte al sastre',
  fr: 'Demandez au tailleur', pl: 'Zapytaj krawca', uk: 'Запитайте кравця', nl: 'Vraag de kleermaker', ar: 'اسأل الخياط',
};
const ASK_ALT = Object.values(ASK).join('|');
const PHONE_RE = new RegExp(`(?:(?:${ASK_ALT})\\s*:\\s*)?(?:☎\\s*)?(?:\\+90|0)\\s?531\\s?898\\s?64\\s?18`, 'g');
/** Açıklamadan telefon numarasını ve "Terziye sor:" çağrısını çıkarır (numara sayfada ve işletme şemasında var). */
export function stripPhone(s: string): string {
  return s
    .replace(PHONE_RE, ' ')
    .replace(/☎/g, ' ')
    .replace(/(?:\s*·\s*){2,}/g, ' · ')
    .replace(/^\s*[·:,–-]\s*/, '')
    .replace(/\s*[·:,–-]\s*$/, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/ ([,.;])/g, '$1')
    .trim();
}

/** Eski adı korunur: numara artık açıklamaya yazılmaz. */
export function phoneFirst(s: string, _lang?: string): string {
  return stripPhone(s);
}

/** Eski adı korunur: açıklamaya numara eklenmez, varsa çıkarılır. */
export function withAsk(desc: string, _lang?: string, _phone?: string): string {
  return stripPhone(desc);
}

// ── Ortak açıklama kısaltma çekirdeği (iki sitede birebir aynı; denetim 29 Kasım 2026) ──
// Kurallar: kelime ortasında kesmez; kısaltmaları (z. B., ca., Mah., т. е.) cümle sonu saymaz;
// sonda "&", "·", ";" ya da tek başına kalmış 1–2 harfli kelime bırakmaz; fotoğraf/fiyat cümlesi asla kesilmez.
const clen = (s: string) => Array.from(s).length;
const cslice = (s: string, n: number) => Array.from(s).slice(0, n).join('');
const ABBR = /(?:^|[\s(])(?:z|B|d|h|ca|bzw|inkl|ggf|evtl|usw|Std|Tel|Mo|So|Jh|Mah|Sk|Cd|No|Nr|Str|np|vb|vs|örn|yak|Dr|St|т|е|г|ул|д|см|мин|т\.е|e\.g|i\.e|etc|approx|min|max|incl)\.$/i;
const END = '.!?؟…';
/** Metni cümlelere böler (kısaltma ve sayı içindeki noktayı cümle sonu saymaz). */
export function sentences(t: string): string[] {
  const out: string[] = []; let cur = '';
  const ch = Array.from(t);
  for (let i = 0; i < ch.length; i++) {
    cur += ch[i];
    if (END.indexOf(ch[i]) >= 0 && (i + 1 >= ch.length || /\s/.test(ch[i + 1]))) {
      const tail = cur.trimEnd();
      if (ch[i] === '.' && ABBR.test(tail)) continue;
      out.push(cur.trim()); cur = '';
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
/** Kesilmiş metnin sonunu temizler: bağlaç/işaret ve tek başına kalmış kısa kelimeler atılır, nokta konur. */
function tidyEnd(s: string): string {
  let t = s.replace(/[\s,;:·&+–—\-/(،؛]+$/, '');
  for (let k = 0; k < 3; k++) {
    const m = t.match(/\s(\S{1,2})$/);
    if (m && !/\d/.test(m[1])) t = t.slice(0, t.length - m[0].length).replace(/[\s,;:·&+–—\-/(،؛]+$/, ''); else break;
  }
  return END.indexOf(t.slice(-1)) >= 0 ? t : t + '.';
}
/** En çok `max` karaktere sığdırır: önce sondan cümle atar; kalan çok kısaysa kelime sınırında keser. */
export function fitCore(t: string, max: number): string {
  if (clen(t) <= max) return t;
  const parts = sentences(t);
  while (parts.length > 1 && clen(parts.join(' ')) > max) parts.pop();
  const joined = parts.join(' ');
  if (clen(joined) <= max && clen(joined) >= Math.min(max * 0.55, clen(t))) return joined;
  const cut = cslice(t, max - 1);
  // tercihen son virgül/noktalı virgülde (metnin son %30'unda ise), yoksa son kelime sınırında kes
  const pun = Math.max(cut.lastIndexOf(', '), cut.lastIndexOf('; '), cut.lastIndexOf('، '), cut.lastIndexOf('؛ '));
  const i = pun > cut.length * 0.7 ? pun : cut.lastIndexOf(' ');
  return tidyEnd(cut.slice(0, i > 40 ? i : cut.length));
}
/** Fotoğraf/fiyat cümlesini (add) hiç kesmeden ekler: kısa ilk cümleden sonra, yoksa sona. */
export function withSentence(t: string, add: string, max: number): string {
  const budget = max - clen(add) - 1;
  const base = fitCore(t, budget);
  const ps = sentences(base);
  if (ps.length > 1 && clen(ps[0]) <= 95 && clen(ps[0]) >= 10) return `${ps[0]} ${add} ${ps.slice(1).join(' ')}`;
  return `${base} ${add}`.trim();
}

export function fitDesc(s: string, max = 155, _lang?: string): string {
  let t = stripPhone(s);
  if (Array.from(t).length <= max) return t;
  t = t.replace(/\s*☎.*$/, '').trim(); // sondaki telefon eki (telefon sayfada ve şemada zaten var)
  return fitCore(t, max);
}

/** Arama sonucunda görünsün diye (sahip isteği, 26 Kasım 2026): açıklamada fotoğraf/resim bilgisi yoksa
 *  ilk cümleden sonra o dilde "Fotoğraf gönderin, fiyat alın" eklenir; sığmazsa sondaki cümleler kısalır. 10 dil. */
export const RESIM_FIYAT = 'Resim gönder, fiyat al.';
export const PHOTO_PRICE: Record<string, string> = {
  tr: RESIM_FIYAT, en: 'Send a photo, get a price.', ru: 'Пришлите фото — назовём цену.', de: 'Foto senden, Preis erhalten.',
  es: 'Envíe una foto y le damos el precio.', fr: 'Envoyez une photo, recevez un prix.', pl: 'Wyślij zdjęcie, poznaj cenę.',
  uk: 'Надішліть фото — назвемо ціну.', nl: 'Stuur een foto, krijg een prijs.', ar: 'أرسل صورة واحصل على السعر.',
};
const PHOTO_RE: Record<string, RegExp> = {
  tr: /fotoğraf|resim/i, en: /photo/i, ru: /фото/i, de: /foto/i, es: /foto/i, fr: /photo/i, pl: /zdję/i, uk: /фото/i, nl: /foto/i, ar: /صور/,
};
export function photoPrice(s: string, lang: string = 'tr', max?: number): string {
  const add = PHOTO_PRICE[lang]; const re = PHOTO_RE[lang];
  const t = stripPhone(s).replace(/\s*☎.*$/, '').trim();
  const lim = max ?? 155;
  const fitted = fitCore(t, lim);
  if (!add || !re || re.test(fitted)) return fitted; // kısaltılmış hâlde de görünüyorsa dokunma
  return withSentence(t, add, lim); // fotoğraf cümlesi hiç kesilmez
}
/** Eski ad: yalnızca Türkçe. */
export function resimFiyat(s: string, max?: number): string {
  return photoPrice(s, 'tr', max);
}

/** Kısa kalan açıklamalara (<128 karakter) somut hizmet cümlesi ekler: fotoğraf cümlesinin önüne, 155'e sığıyorsa. */
const RICH_EXT: Record<string, string[]> = {
  tr: ["Paça ₺200'den, fermuar ₺300'den (KDV dahil).", 'Paça, fermuar, bel daraltma.'],
  en: ['Hemming, zippers, waist taking-in.', 'Hems, zippers.'],
  ru: ['Подшив, молнии, ушивание в талии.', 'Подшив, молнии.'],
  de: ['Kürzen, Reißverschluss, Taille enger.', 'Kürzen, Reißverschluss.'],
};
const RICH_SKIP: Record<string, RegExp> = {
  tr: /paça|fermuar/iu, en: /hem|zip/i, ru: /подшив|молни/iu, de: /kürz|reißverschluss/i,
};
export function richPhotoPrice(s: string, lang: string = 'tr'): string {
  const p = photoPrice(s, lang);
  const add = PHOTO_PRICE[lang]; const ext = RICH_EXT[lang];
  if (!ext || !add || p.length >= 128 || RICH_SKIP[lang].test(p)) return p;
  if (p.endsWith(add)) {
    const head = p.slice(0, p.length - add.length).trim();
    const pick = ext.find((e) => Array.from(`${head} ${e} ${add}`).length <= 155);
    return pick ? `${head} ${pick} ${add}` : p;
  }
  const tail = ext.find((e) => Array.from(`${p} ${e}`).length <= 155); // fotoğraf cümlesi başka kalıpta: sona ekle
  return tail ? `${p} ${tail}` : p;
}
