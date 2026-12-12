import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/components/table';
import { Button } from '@ui/components/button';
import { DocHeader } from '../components/DocHeader';
import { CodeBlock } from '../components/CodeBlock';
import { PlusIcon } from '../components/icons';

const usageCode = `import { Button } from '@ui/components/button';

export function SaveButton() {
  return (
    <Button variant="secondary" size="md" radius="12">
      Kaydet
    </Button>
  );
}`;

const apiRows = [
  ['variant', '"primary" | "secondary" | "outline" | "ghost" | "danger"', '"primary"'],
  ['size', '"sm" | "md" | "lg" | "icon"', '"md"'],
  ['radius', '"6" | "8" | "12"', '12px (global)'],
  ['loading', 'boolean', 'false'],
  ['disabled', 'boolean', 'false'],
];

export function ButtonPage() {
  const [loading, setLoading] = useState(false);

  const triggerLoading = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1400);
  };

  return (
    <div className="doc-page">
      <DocHeader
        title="Button"
        description="Kullanıcı aksiyonlarını tetiklemek için kullanılan buton bileşeni. Beş varyant, dört boyut ve üç yarıçap seçeneği sunar."
        copyText={'# Button\n\nBeş varyant, dört boyut ve üç yarıçap seçeneği sunan buton bileşeni.'}
      />

      <section className="doc-section">
        <h2 className="doc-section-title">Varyantlar</h2>
        <p className="doc-section-sub">
          Yüzey, kontur, sessiz ve yıkıcı aksiyonlar için hazır görünümler.
        </p>
        <div className="demo-block demo-block--dots">
          <div className="demo-surface demo-surface--center">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">Boyutlar</h2>
        <p className="doc-section-sub">
          Yoğun arayüzlerden geniş alanlara kadar dört farklı ölçek.
        </p>
        <div className="demo-block">
          <div className="demo-surface demo-surface--center">
            <Button size="sm" variant="secondary">
              Small
            </Button>
            <Button size="md" variant="secondary">
              Medium
            </Button>
            <Button size="lg" variant="secondary">
              Large
            </Button>
            <Button size="icon" variant="outline" aria-label="Yeni kayıt ekle">
              <PlusIcon />
            </Button>
          </div>
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">Yarıçap</h2>
        <p className="doc-section-sub">
          Buton, global <code className="inline-code">--ui-radius</code> değerini takip eder.{' '}
          <code className="inline-code">radius</code> prop'u ile yerel olarak geçersiz kılınabilir.
        </p>
        <div className="demo-block">
          <div className="demo-surface demo-surface--center">
            <Button radius="12" variant="secondary">
              12px · Default
            </Button>
            <Button radius="8" variant="secondary">
              8px · Medium
            </Button>
            <Button radius="6" variant="secondary">
              6px · Compact
            </Button>
          </div>
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">Durumlar</h2>
        <p className="doc-section-sub">
          Yükleme sırasında buton kilitlenir ve spinner gösterir. Devre dışı durumda kontrast
          düşer.
        </p>
        <div className="demo-block">
          <div className="demo-surface demo-surface--center">
            <Button loading={loading} onClick={triggerLoading}>
              {loading ? 'Kaydediliyor' : 'Kaydet'}
            </Button>
            <Button variant="secondary" disabled>
              Devre dışı
            </Button>
            <Button variant="outline" loading>
              Yükleniyor
            </Button>
          </div>
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">Kullanım</h2>
        <p className="doc-section-sub">Bileşeni içe aktarın ve doğrudan kullanmaya başlayın.</p>
        <CodeBlock code={usageCode} />
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">API Reference</h2>
        <p className="doc-section-sub">
          Tüm HTML buton özellikleri desteklenir. Bileşene özel prop'lar aşağıdadır.
        </p>
        <div className="api-table-wrap">
          <Table className="api-table">
            <TableHeader>
              <TableRow>
                <TableHead>Prop</TableHead>
                <TableHead>Tip</TableHead>
                <TableHead>Varsayılan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {apiRows.map(([prop, type, fallback]) => (
                <TableRow key={prop}>
                  <TableCell>
                    <code className="inline-code">{prop}</code>
                  </TableCell>
                  <TableCell>
                    <code className="inline-code">{type}</code>
                  </TableCell>
                  <TableCell>
                    <code className="inline-code">{fallback}</code>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  );
}
