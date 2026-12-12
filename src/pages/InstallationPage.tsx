import { DocHeader } from '../components/DocHeader';
import { CodeBlock } from '../components/CodeBlock';

const importCode = `import { Button } from '@ui/components/button';
import { Table, TableBody, TableCell, TableRow } from '@ui/components/table';`;

const tokenCode = `/* Uygulamanın giriş noktasında */
import '@ui/styles/tokens.css';`;

const radiusCode = `<div data-ui-radius="12">
  <Button>Kaydet</Button>
  <Button radius="8" variant="secondary">Vazgeç</Button>
</div>`;

export function InstallationPage() {
  return (
    <div className="doc-page">
      <DocHeader
        title="Installation"
        description="12pxui bileşenlerini projeye eklemek üç adımdan oluşur. Çalışma zamanı bağımlılığı yalnızca React'tir."
        copyText={
          "# Installation\n\nimport { Button } from '@ui/components/button';\nimport '@ui/styles/tokens.css';"
        }
      />

      <section className="doc-section">
        <div className="install-step">
          <span className="step-index">01</span>
          <h2 className="doc-section-title">Bileşeni içe aktarın</h2>
          <p className="doc-section-sub">
            Bileşenler <code className="inline-code">ui/</code> klasöründe yaşar.{' '}
            <code className="inline-code">@ui</code> alias'ı Vite ve TypeScript yapılandırmasında
            hazır gelir.
          </p>
          <CodeBlock code={importCode} />
        </div>

        <div className="install-step">
          <span className="step-index">02</span>
          <h2 className="doc-section-title">Tokenları yükleyin</h2>
          <p className="doc-section-sub">
            Renk, yarıçap ve geçiş değerleri CSS değişkenleri olarak tanımlıdır. Token dosyasını
            uygulamanın giriş noktasında bir kez yükleyin.
          </p>
          <CodeBlock code={tokenCode} label="css" />
        </div>

        <div className="install-step">
          <span className="step-index">03</span>
          <h2 className="doc-section-title">Yarıçapı özelleştirin</h2>
          <p className="doc-section-sub">
            Global yarıçapı bir kapsayıcıdan değiştirebilir veya tek bir bileşende{' '}
            <code className="inline-code">radius</code> prop'u ile geçersiz kılabilirsiniz.
          </p>
          <CodeBlock code={radiusCode} />
        </div>
      </section>

      <section className="doc-section">
        <div className="callout callout--stacked">
          <div>
            <span className="callout-label">Gereksinimler</span>
            <p>React 19 veya üzeri, TypeScript 5.7+ ve modern bir tarayıcı.</p>
          </div>
          <div className="requirement-list">
            <span className="requirement-pill">React 19</span>
            <span className="requirement-pill">TypeScript</span>
            <span className="requirement-pill">CSS Variables</span>
          </div>
        </div>
      </section>
    </div>
  );
}
