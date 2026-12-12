import { useState } from 'react';
import { Button } from '@ui/components/button';
import { DocHeader } from '../components/DocHeader';
import { CodeBlock } from '../components/CodeBlock';

type Radius = '6' | '8' | '12';

const radiusOptions: Radius[] = ['12', '8', '6'];

const swatches = [
  { token: '--ui-bg', value: '#0a0a0a' },
  { token: '--ui-surface', value: '#141414' },
  { token: '--ui-border', value: '#262626' },
  { token: '--ui-fg', value: '#f5f5f5' },
  { token: '--ui-fg-muted', value: '#a1a1aa' },
  { token: '--ui-danger', value: '#991b1b' },
];

const themeCode = `:root {
  --ui-radius-6: 6px;
  --ui-radius-8: 8px;
  --ui-radius-12: 12px;
  --ui-radius: var(--ui-radius-12);

  --ui-bg: #0a0a0a;
  --ui-surface: #141414;
  --ui-border: #262626;
  --ui-fg: #f5f5f5;
}

[data-ui-radius="6"]  { --ui-radius: var(--ui-radius-6); }
[data-ui-radius="8"]  { --ui-radius: var(--ui-radius-8); }
[data-ui-radius="12"] { --ui-radius: var(--ui-radius-12); }`;

export function ThemingPage() {
  const [radius, setRadius] = useState<Radius>('12');

  return (
    <div className="doc-page">
      <DocHeader
        title="Theming"
        description="Renkler, yarıçaplar ve tipografi CSS değişkenleri üzerinden yönetilir. Tek bir kapsayıcı ile tüm bileşenlerin görünümünü değiştirebilirsiniz."
        copyText={
          '# Theming\n\n12pxui; renk, yarıçap ve geçiş değerlerini CSS değişkenleri üzerinden yönetir.'
        }
      />

      <section className="doc-section">
        <h2 className="doc-section-title">Radius</h2>
        <p className="doc-section-sub">
          Varsayılan 12px. Kapsayıcıya <code className="inline-code">data-ui-radius</code> ekleyerek
          altındaki tüm bileşenleri ölçeklendirin.
        </p>
        <div className="theme-demo" data-ui-radius={radius}>
          <div className="demo-block">
            <div className="demo-toolbar">
              <div className="demo-toolbar-heading">
                <span className="demo-toolbar-title">Canlı önizleme</span>
                <span className="demo-toolbar-meta">--ui-radius: {radius}px</span>
              </div>
              <div className="radius-switch" role="group" aria-label="Yarıçap seçimi">
                {radiusOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={radius === option ? 'is-active' : ''}
                    aria-pressed={radius === option}
                    onClick={() => setRadius(option)}
                  >
                    {option}px
                  </button>
                ))}
              </div>
            </div>
            <div className="theme-canvas">
              <div className="theme-preview-card">
                <span className="theme-preview-kicker">Surface</span>
                <span className="theme-preview-title">Kart önizlemesi</span>
                <p>Yarıçap değeri tüm bileşenlere anında yayılır.</p>
                <div className="theme-preview-actions">
                  <Button size="sm">Kaydet</Button>
                  <Button size="sm" variant="secondary">
                    Vazgeç
                  </Button>
                </div>
              </div>
              <div className="theme-button-stack">
                <Button size="sm">Primary</Button>
                <Button size="sm" variant="secondary">
                  Secondary
                </Button>
                <Button size="sm" variant="outline">
                  Outline
                </Button>
                <Button size="sm" variant="ghost">
                  Ghost
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">Renkler</h2>
        <p className="doc-section-sub">
          Karanlık tema için düşük kontrastlı yüzeyler ve yüksek kontrastlı metin.
        </p>
        <div className="swatch-grid">
          {swatches.map((swatch) => (
            <div className="swatch" key={swatch.token}>
              <span
                className="swatch-color"
                style={{ background: swatch.value }}
                aria-hidden="true"
              />
              <span className="swatch-meta">
                <code className="inline-code">{swatch.token}</code>
                <span>{swatch.value}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">Tipografi</h2>
        <p className="doc-section-sub">
          Arayüz için Geist, kod blokları için Geist Mono. Sistem fontlarına zarif bir geri dönüş
          vardır.
        </p>
        <div className="type-panel">
          <div className="type-row">
            <span className="type-meta">Geist · 32 / 600</span>
            <span className="type-display">Components</span>
          </div>
          <div className="type-row">
            <span className="type-meta">Geist · 15 / 400</span>
            <span className="type-body">
              12px'ten başlayan, minimal ve erişilebilir bir arayüz dili.
            </span>
          </div>
          <div className="type-row">
            <span className="type-meta">Geist Mono · 13 / 400</span>
            <code className="type-code">--ui-radius: 12px;</code>
          </div>
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">CSS Variables</h2>
        <p className="doc-section-sub">
          Tüm tema değerleri tek bir dosyada tanımlıdır ve kolayca geçersiz kılınabilir.
        </p>
        <CodeBlock code={themeCode} label="css" />
      </section>
    </div>
  );
}
