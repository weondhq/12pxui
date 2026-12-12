import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableRow,
} from '@ui/components/table';
import { DocHeader } from '../components/DocHeader';
import {
  COMPONENTS,
  NEW_COMPONENTS,
  type ComponentMeta,
} from '../data/components';

function chunk<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    rows.push(items.slice(index, index + size));
  }
  return rows;
}

function CatalogLink({ component }: { component: ComponentMeta }) {
  const planned = component.status === 'planned';

  return (
    <a
      className={`catalog-link${planned ? ' is-planned' : ''}`}
      href={`#/components/${component.slug}`}
      title={planned ? `${component.name} — yakında` : component.name}
    >
      <span>{component.name}</span>
      {component.isNew && (
        <>
          <span className="new-dot" aria-hidden="true" />
          <span className="sr-only">Yeni</span>
        </>
      )}
    </a>
  );
}

function CatalogTable({
  components,
  caption,
}: {
  components: ComponentMeta[];
  caption: string;
}) {
  const rows = chunk(components, 3);

  return (
    <Table className="catalog-table" containerClassName="catalog-table-container">
      <TableCaption className="sr-only">{caption}</TableCaption>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.map((item) => item.slug).join('-')}>
            {row.map((component) => (
              <TableCell key={component.slug} className="catalog-cell">
                <CatalogLink component={component} />
              </TableCell>
            ))}
            {Array.from({ length: 3 - row.length }).map((_, index) => (
              <TableCell key={`empty-${index}`} className="catalog-cell is-empty" aria-hidden="true" />
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

const copyText = [
  '# Components',
  '',
  '12pxui kütüphanesindeki tüm bileşenleri burada bulabilirsiniz. Kütüphaneye yeni bileşenler eklemeye devam ediyoruz.',
  '',
  '## New Components',
  ...NEW_COMPONENTS.map((component) => `- ${component.name}`),
  '',
  '## All Components',
  ...COMPONENTS.map((component) => `- ${component.name}`),
].join('\n');

export function ComponentsPage() {
  return (
    <div className="doc-page">
      <DocHeader
        title="Components"
        description="12pxui kütüphanesindeki tüm bileşenleri burada bulabilirsiniz. Kütüphaneye yeni bileşenler eklemeye devam ediyoruz."
        copyText={copyText}
      />

      <section className="doc-section">
        <h2 className="doc-section-title">New Components</h2>
        <div className="doc-section-body">
          <CatalogTable components={NEW_COMPONENTS} caption="Yeni bileşenler" />
        </div>
      </section>

      <section className="doc-section">
        <h2 className="doc-section-title">All Components</h2>
        <div className="doc-section-body">
          <CatalogTable components={COMPONENTS} caption="Tüm 12pxui bileşenleri" />
        </div>
        <p className="catalog-legend">
          <span className="new-dot" aria-hidden="true" />
          Yeni yayınlandı
          <span className="catalog-legend-separator" aria-hidden="true" />
          Soluk bağlantılar henüz geliştirme aşamasında.
        </p>
      </section>
    </div>
  );
}
