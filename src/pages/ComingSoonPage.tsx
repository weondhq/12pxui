import { Button } from '@ui/components/button';
import { DocHeader } from '../components/DocHeader';
import { ArrowRightIcon } from '../components/icons';

interface ComingSoonPageProps {
  name: string;
}

export function ComingSoonPage({ name }: ComingSoonPageProps) {
  return (
    <div className="doc-page">
      <DocHeader
        title={name}
        description="Bu bileşen 12pxui yol haritasında. Tasarım ve API çalışmaları devam ediyor."
        copyText={`# ${name}\n\n${name} bileşeni yakında 12pxui kütüphanesine eklenecek.`}
        badge={<span className="doc-badge-soon">Yakında</span>}
      />

      <div className="coming-soon">
        <div className="coming-soon-mark" aria-hidden="true">
          12
        </div>
        <div className="coming-soon-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            In progress
          </span>
          <h2>{name} hazırlanıyor.</h2>
          <p>
            Şimdilik mevcut bileşenlerle devam edebilirsiniz. Yeni bileşenler yayınlandıkça
            Changelog ve Components sayfalarında görünecek.
          </p>
        </div>
        <div className="coming-soon-actions">
          <Button onClick={() => (window.location.hash = '#/components')}>
            Bileşenlere dön
            <ArrowRightIcon width={15} height={15} />
          </Button>
          <Button
            variant="secondary"
            onClick={() => (window.location.hash = '#/components/table')}
          >
            Table'ı incele
          </Button>
        </div>
      </div>
    </div>
  );
}
