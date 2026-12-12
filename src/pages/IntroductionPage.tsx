import { Button } from '@ui/components/button';
import { DocHeader } from '../components/DocHeader';
import { ArrowRightIcon } from '../components/icons';

const features = [
  {
    title: 'Radius-first',
    body: '12 / 8 / 6 px ölçeği tek bir CSS değişkeniyle tüm bileşenlere yayılır.',
  },
  {
    title: 'Erişilebilir',
    body: 'Klavye odağı, ARIA etiketleri ve okunabilir kontrastlar baştan tasarlanır.',
  },
  {
    title: 'Sıfır bağımlılık',
    body: 'React dışında çalışma zamanı bağımlılığı yok. Stiller saf CSS ile gelir.',
  },
];

const radii = [
  { value: '6', label: 'Compact', note: 'Yoğun arayüzler' },
  { value: '8', label: 'Medium', note: 'Formlar ve paneller' },
  { value: '12', label: 'Default', note: '12pxui imzası' },
];

export function IntroductionPage() {
  return (
    <div className="doc-page">
      <DocHeader
        title="Introduction"
        description="12px'ten başlayan, minimal ve erişilebilir bir React bileşen kütüphanesi. Karanlık tema, düşük kontrastlı yüzeyler ve net tipografi üzerine kurulu."
        copyText={
          '# Introduction\n\n12pxui; 12px yarıçapı merkeze alan, minimal ve erişilebilir bir React bileşen kütüphanesi.'
        }
      />

      <section className="intro-hero">
        <div className="intro-hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            v0.2.0 · Table yayında
          </span>
          <h2>Bir yarıçaptan fazlası.</h2>
          <p>
            Tasarım kararlarını tek bir ölçeğe indirgeyen küçük ama tutarlı bir sistem. Her
            bileşen aynı yüzey, kontur ve hareket dilini paylaşır.
          </p>
          <div className="intro-actions">
            <Button onClick={() => (window.location.hash = '#/components')}>
              Bileşenleri keşfet
              <ArrowRightIcon width={15} height={15} />
            </Button>
            <Button
              variant="secondary"
              onClick={() => (window.location.hash = '#/components/table')}
            >
              Table'ı gör
            </Button>
          </div>
        </div>
        <div className="radius-visual" aria-hidden="true">
          <div className="radius-visual-card radius-visual-card--back">6px</div>
          <div className="radius-visual-card radius-visual-card--mid">8px</div>
          <div className="radius-visual-card radius-visual-card--front">12px</div>
          <span className="radius-visual-caption">radius</span>
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">Neden 12px?</h2>
        <div className="intro-split">
          <div className="prose">
            <p>
              Arayüzlerde tutarlılık, çoğu zaman doğru varsayılanı seçmekle başlar. 12px, modern
              ekranlarda yumuşak ama karakterli bir köşe hissi verir; kartlar, butonlar ve
              tablolar aynı dilde konuşur.
            </p>
            <p>
              Yarıçap ölçeği üç seviyeye iner: <code className="inline-code">12px</code>{' '}
              varsayılan, <code className="inline-code">8px</code> orta yoğunluk ve{' '}
              <code className="inline-code">6px</code> kompakt alanlar. Tümü aynı token
              üzerinden yönetilir.
            </p>
          </div>
          <div className="radius-samples">
            {radii.map((radius) => (
              <div className="radius-sample" key={radius.value}>
                <span
                  className="radius-sample-shape"
                  style={{ borderRadius: `${radius.value}px` }}
                  aria-hidden="true"
                />
                <div className="radius-sample-copy">
                  <span className="radius-sample-label">
                    {radius.value}px <span>{radius.label}</span>
                  </span>
                  <span className="radius-sample-note">{radius.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">Yapı taşları</h2>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="doc-section">
        <div className="callout">
          <div>
            <span className="callout-label">Başlamaya hazır mısınız?</span>
            <p>Bileşeni içe aktarın, tokenları yükleyin ve ilk ekranınızı kurun.</p>
          </div>
          <a className="text-link" href="#/installation">
            Installation
            <ArrowRightIcon width={14} height={14} />
          </a>
        </div>
      </section>
    </div>
  );
}
