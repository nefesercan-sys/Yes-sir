// Sayfaya özel ek içerik (Rusça elbise tamiri, Türkçe fermuar). Görseller temsilîdir ve öyle etiketlenir.
const DATA = {
  'ru-elbise': {
    lang: 'ru', label: 'Пример изображения',
    h: 'Что мы делаем с платьем: примеры работ по заказу',
    items: [
      ['Платье велико в талии или боках', 'Ушиваем по боковым швам или вытачкам. Размер отмечаем на примерке, чтобы платье сидело и стоя, и сидя.'],
      ['Платье слишком длинное', 'Укорачиваем под ту обувь, с которой вы будете его носить. Возьмите эту пару на примерку.'],
      ['Сползают бретели', 'Укорачиваем или переставляем бретели и подгоняем верх.'],
      ['Разошёлся шов или порвалась ткань', 'Зашиваем шов или чиним разрыв. Пришлите крупное фото повреждения: от ткани зависит, насколько заметным будет ремонт.'],
    ],
    h2: 'Если вы отдыхаете в отеле',
    p: 'Пришлите в WhatsApp фото платья, место, которое нужно исправить, и название отеля. Мы назовём цену, заберём вещь в отеле и вернём после работы. Ежедневно 08:00–23:00. Если результат не понравится, переделаем бесплатно. Пошивом свадебных платьев мы не занимаемся, но выполняем их подгонку.',
    imgs: [['keten-elbise-manken', 760, 1018, 'Льняное платье на манекене'], ['dikis-makinesinde-keten', 1264, 848, 'Работа со льном на швейной машине'], ['kiyafet-kilifi-mezura', 1264, 848, 'Чехол для одежды и сантиметровая лента']],
  },
  'tr-fermuar': {
    lang: 'tr', label: 'Örnek görsel',
    h: 'Fermuar arızasına göre ne yapılır?',
    items: [
      ['Fermuar kapanıyor ama arkadan açılıyor', 'Çoğunlukla sürgü gevşemiş ya da aşınmıştır. Dişler sağlamsa sürgü değişimi yeterli olabilir.'],
      ['Diş kopmuş veya eksik', 'Bu durumda genellikle fermuarın tamamı değiştirilir.'],
      ['Kumaş sürgüye sıkışmış', 'Zorlayıp çekmeyin; kumaş yırtılabilir. Fotoğrafını gönderin.'],
      ['Mont ve kaban fermuarı', 'Fermuarın boyu ve tipi fiyatı etkiler. Montun tamamını ve fermuarı yakından gösteren iki fotoğraf gönderin.'],
    ],
    h2: 'Fotoğraf gönderirken',
    p: 'Kıyafetin tamamını, bozuk yeri yakından ve sürgünün üzerindeki numarayı (varsa) çekin. Fiyatı WhatsApp üzerinden netleştiririz. Konyaaltı ve otel bölgelerinde alım-teslim yapılır; her gün 08:00–23:00.',
    imgs: [['mont-takim-atolye', 1264, 848, 'Atölyede mankende kaban ve takım'], ['dikis-makinesinde-keten', 1264, 848, 'Dikiş makinesinde kumaş işleme']],
  },
} as const;

export default function IcerikEk({ id }: { id: keyof typeof DATA }) {
  const d = DATA[id];
  return (
    <section lang={d.lang} style={{ background: '#FAF7F2', color: '#2E2820', padding: '2.5rem 1.5rem', lineHeight: 1.7 }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.5rem', margin: '0 0 1rem', color: '#1C1814' }}>{d.h}</h2>
        {d.items.map(([t, p]) => (
          <div key={t} style={{ marginBottom: '.9rem' }}>
            <h3 style={{ fontSize: '1.05rem', margin: 0, color: '#1C1814' }}>{t}</h3>
            <p style={{ margin: 0 }}>{p}</p>
          </div>
        ))}
        <h2 style={{ fontSize: '1.25rem', margin: '1.4rem 0 .5rem', color: '#1C1814' }}>{d.h2}</h2>
        <p style={{ margin: '0 0 1.4rem' }}>{d.p}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1rem' }}>
          {d.imgs.map(([n, w, h, alt]) => (
            <figure key={n} style={{ margin: 0 }}>
              <img src={`/images/icerik/${n}.webp`} width={w} height={h} loading="lazy" alt={`${alt} (${d.label.toLowerCase()})`} style={{ width: '100%', height: 'auto', aspectRatio: '3 / 2', objectFit: 'cover', borderRadius: 8, display: 'block' }} />
              <figcaption style={{ fontSize: '.8rem', color: '#6B5F53' }}>{alt}. {d.label}.</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
