import { useEffect, useRef, useState } from 'react';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/components/table';
import { Button } from '@ui/components/button';
import { DocHeader } from '../components/DocHeader';
import { CodeBlock } from '../components/CodeBlock';
import { TrashIcon } from '../components/icons';

type Tone = 'success' | 'warning' | 'danger' | 'neutral' | 'info';

interface Invoice {
  id: string;
  customer: string;
  status: string;
  tone: Tone;
  method: string;
  amount: string;
}

const invoices: Invoice[] = [
  {
    id: 'INV-1042',
    customer: 'Acme Studio',
    status: 'Ödendi',
    tone: 'success',
    method: 'Kredi kartı',
    amount: '₺12.480,00',
  },
  {
    id: 'INV-1041',
    customer: 'Mono Labs',
    status: 'Bekliyor',
    tone: 'warning',
    method: 'Havale',
    amount: '₺8.250,00',
  },
  {
    id: 'INV-1040',
    customer: 'Pixel Forge',
    status: 'Ödendi',
    tone: 'success',
    method: 'Kredi kartı',
    amount: '₺4.900,00',
  },
  {
    id: 'INV-1039',
    customer: 'Studio North',
    status: 'İptal',
    tone: 'danger',
    method: 'Havale',
    amount: '₺15.750,00',
  },
  {
    id: 'INV-1038',
    customer: 'Kara & Co',
    status: 'Ödendi',
    tone: 'success',
    method: 'Kredi kartı',
    amount: '₺2.320,00',
  },
];

interface TeamMember {
  id: string;
  initials: string;
  name: string;
  email: string;
  role: string;
  access: string;
  status: string;
  tone: Tone;
}

const team: TeamMember[] = [
  {
    id: 'ada',
    initials: 'AY',
    name: 'Ada Yılmaz',
    email: 'ada@12pxui.dev',
    role: 'Tasarım',
    access: 'Düzenleyebilir',
    status: 'Aktif',
    tone: 'success',
  },
  {
    id: 'mert',
    initials: 'MK',
    name: 'Mert Kaya',
    email: 'mert@12pxui.dev',
    role: 'Frontend',
    access: 'Düzenleyebilir',
    status: 'Aktif',
    tone: 'success',
  },
  {
    id: 'zeynep',
    initials: 'ZD',
    name: 'Zeynep Demir',
    email: 'zeynep@12pxui.dev',
    role: 'Ürün',
    access: 'Görüntüleyebilir',
    status: 'Davetli',
    tone: 'warning',
  },
  {
    id: 'can',
    initials: 'CO',
    name: 'Can Öztürk',
    email: 'can@12pxui.dev',
    role: 'Backend',
    access: 'Kısıtlı',
    status: 'Pasif',
    tone: 'neutral',
  },
];

interface ReleaseRow {
  component: string;
  status: string;
  tone: Tone;
  version: string;
  date: string;
}

const releases: ReleaseRow[] = [
  { component: 'Button', status: 'Yayında', tone: 'success', version: 'v0.1.0', date: '8 Ara 2026' },
  { component: 'Table', status: 'Yeni', tone: 'info', version: 'v0.2.0', date: '12 Ara 2026' },
  { component: 'Tabs', status: 'Yakında', tone: 'neutral', version: '—', date: '—' },
];

const usageCode = `import {
  Table, TableHeader, TableBody, TableRow,
  TableHead, TableCell, TableCaption,
} from '@ui/components/table';

<Table>
  <TableCaption>Son faturalar.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Fatura</TableHead>
      <TableHead>Durum</TableHead>
      <TableHead data-align="right">Tutar</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV-1042</TableCell>
      <TableCell>Ödendi</TableCell>
      <TableCell data-align="right">₺12.480,00</TableCell>
    </TableRow>
  </TableBody>
</Table>`;

const apiRows = [
  ['Table', 'Yatay kaydırma kapsayıcısı ve tablo kökü.'],
  ['TableHeader', 'Sütun başlığı satırlarını gruplar.'],
  ['TableBody', 'Veri satırlarını gruplar.'],
  ['TableRow', 'Tek bir tablo satırı oluşturur.'],
  ['TableHead', 'Sütun başlığı hücresi.'],
  ['TableCell', 'Veri hücresi.'],
  ['TableFooter', 'Alt bilgi satırlarını gruplar.'],
  ['TableCaption', 'Tablonun erişilebilir açıklaması.'],
];

function StatusPill({ tone, children }: { tone: Tone; children: string }) {
  return (
    <span className="pill" data-tone={tone}>
      {children}
    </span>
  );
}

export function TablePage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const allCheckbox = useRef<HTMLInputElement>(null);

  const allSelected = selected.size === team.length;
  const someSelected = selected.size > 0 && !allSelected;

  useEffect(() => {
    if (allCheckbox.current) {
      allCheckbox.current.indeterminate = someSelected;
    }
  }, [someSelected]);

  const toggleAll = () => {
    setSelected(allSelected ? new Set() : new Set(team.map((member) => member.id)));
  };

  const toggleMember = (id: string) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const clearSelection = () => setSelected(new Set());

  return (
    <div className="doc-page">
      <DocHeader
        title="Table"
        description="Yapılandırılmış verileri satır ve sütunlarla görüntülemek için erişilebilir tablo bileşenleri. Başlık, gövde, alt bilgi ve açıklama destekler."
        copyText={
          '# Table\n\nYatay kaydırma, seçim durumu ve alt bilgi desteği sunan erişilebilir tablo bileşenleri.'
        }
        badge={<span className="doc-badge-new">Yeni</span>}
      />

      <section className="doc-section">
        <h2 className="doc-section-title">Temel kullanım</h2>
        <p className="doc-section-sub">
          Başlık, gövde ve alt bilgi bölümleriyle tam bir veri tablosu.
        </p>
        <div className="demo-block">
          <div className="demo-toolbar">
            <div className="demo-toolbar-heading">
              <span className="demo-toolbar-title">Faturalar</span>
              <span className="demo-toolbar-meta">Son 5 kayıt</span>
            </div>
            <Button size="sm" variant="ghost">
              Tümünü gör
            </Button>
          </div>
          <div className="demo-table-body">
            <Table className="demo-table">
              <TableCaption>
                Son beş fatura kaydı. Tutarlar Türk lirası cinsindendir.
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Fatura</TableHead>
                  <TableHead>Müşteri</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Yöntem</TableHead>
                  <TableHead data-align="right">Tutar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>
                      <span className="invoice-id">{invoice.id}</span>
                    </TableCell>
                    <TableCell>{invoice.customer}</TableCell>
                    <TableCell>
                      <StatusPill tone={invoice.tone}>{invoice.status}</StatusPill>
                    </TableCell>
                    <TableCell className="muted-cell">{invoice.method}</TableCell>
                    <TableCell data-align="right">
                      <span className="amount-cell">{invoice.amount}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={3}>Toplam</TableCell>
                  <TableCell className="muted-cell">5 fatura</TableCell>
                  <TableCell data-align="right">₺43.700,00</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </div>
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">Satır seçimi</h2>
        <p className="doc-section-sub">
          Seçili satırlar <code className="inline-code">data-state="selected"</code> ile
          işaretlenir. Seçim yapıldığında alt bilgi aksiyonları görünür.
        </p>
        <div className="demo-block">
          <div className="demo-toolbar">
            <div className="demo-toolbar-heading">
              <span className="demo-toolbar-title">Ekip</span>
              <span className="demo-toolbar-meta">{team.length} üye</span>
            </div>
          </div>
          <div className="demo-table-body">
            <Table className="demo-table">
              <TableCaption>Ekip üyelerini seçerek toplu aksiyonları deneyin.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="checkbox-cell">
                    <input
                      ref={allCheckbox}
                      type="checkbox"
                      className="ui-checkbox"
                      checked={allSelected}
                      onChange={toggleAll}
                      aria-label="Tüm satırları seç"
                    />
                  </TableHead>
                  <TableHead>Üye</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead>Erişim</TableHead>
                  <TableHead>Durum</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {team.map((member) => (
                  <TableRow
                    key={member.id}
                    data-state={selected.has(member.id) ? 'selected' : undefined}
                  >
                    <TableCell className="checkbox-cell">
                      <input
                        type="checkbox"
                        className="ui-checkbox"
                        checked={selected.has(member.id)}
                        onChange={() => toggleMember(member.id)}
                        aria-label={`${member.name} satırını seç`}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="member-cell">
                        <span className="avatar" aria-hidden="true">
                          {member.initials}
                        </span>
                        <div className="member-copy">
                          <span className="member-name">{member.name}</span>
                          <span className="member-email">{member.email}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="muted-cell">{member.role}</TableCell>
                    <TableCell className="muted-cell">{member.access}</TableCell>
                    <TableCell>
                      <StatusPill tone={member.tone}>{member.status}</StatusPill>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              {selected.size > 0 && (
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={5}>
                      <div className="selection-footer">
                        <span>{selected.size} satır seçildi</span>
                        <div className="selection-actions">
                          <Button size="sm" variant="ghost" onClick={clearSelection}>
                            Seçimi temizle
                          </Button>
                          <Button size="sm" variant="danger" onClick={clearSelection}>
                            <TrashIcon />
                            Kaldır
                          </Button>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                </TableFooter>
              )}
            </Table>
          </div>
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">Kompakt görünüm</h2>
        <p className="doc-section-sub">
          Daha yoğun listeler için hücre boşluklarını azaltın.
        </p>
        <div className="demo-block">
          <div className="demo-table-body">
            <Table className="demo-table table-compact">
              <TableCaption>Bileşenlerin yayın durumu ve sürümleri.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Bileşen</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Sürüm</TableHead>
                  <TableHead>Güncelleme</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {releases.map((release) => (
                  <TableRow key={release.component}>
                    <TableCell>{release.component}</TableCell>
                    <TableCell>
                      <StatusPill tone={release.tone}>{release.status}</StatusPill>
                    </TableCell>
                    <TableCell className="muted-cell">{release.version}</TableCell>
                    <TableCell className="muted-cell">{release.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">Kullanım</h2>
        <p className="doc-section-sub">
          Parçalı yapı sayesinde yalnızca ihtiyacınız olan bölümleri bir araya getirin.
        </p>
        <CodeBlock code={usageCode} />
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">API Reference</h2>
        <p className="doc-section-sub">
          Her parça kendi HTML öğesini temsil eder ve tüm yerel özellikleri destekler.
        </p>
        <div className="api-table-wrap">
          <Table className="api-table">
            <TableHeader>
              <TableRow>
                <TableHead>Bileşen</TableHead>
                <TableHead>Görev</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {apiRows.map(([component, task]) => (
                <TableRow key={component}>
                  <TableCell>
                    <code className="inline-code">{component}</code>
                  </TableCell>
                  <TableCell>{task}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  );
}
