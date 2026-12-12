import { DocHeader } from '../components/DocHeader';

const releases = [
  {
    version: 'v0.2.0',
    date: '12 Aralık 2026',
    title: 'Table ve dokümantasyon sitesi',
    summary:
      'Erişilebilir tablo bileşenleri ve yeni dokümantasyon deneyimi eklendi. Bu sayfa artık kütüphanenin vitrini.',
    items: [
      'Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell ve TableCaption eklendi.',
      'Satır seçimi, kompakt görünüm ve alt bilgi desteği.',
      'Dokümantasyon sitesi shadcn ilhamlı yeni düzenine kavuştu.',
    ],
  },
  {
    version: 'v0.1.0',
    date: '8 Aralık 2026',
    title: 'Button ve temel token seti',
    summary:
      'İlk bileşen ve 12px merkezli tasarım tokenları yayınlandı. Karanlık tema varsayılan olarak geliyor.',
    items: [
      'Beş buton varyantı, dört boyut ve üç yarıçap seçeneği.',
      'Loading, disabled ve focus durumları.',
      'Renk, yarıçap ve hareket tokenları.',
    ],
  },
];

export function ChangelogPage() {
  return (
    <div className="doc-page">
      <DocHeader
        title="Changelog"
        description="12pxui'deki yeni bileşenler, iyileştirmeler ve kırıcı değişiklikler. Sürüm notları en yeniden eskiye doğru listelenir."
        copyText={'# Changelog\n\n12pxui sürüm notları.'}
      />

      <ol className="changelog-list">
        {releases.map((release) => (
          <li className="changelog-entry" key={release.version}>
            <div className="changelog-meta">
              <span className="changelog-version">{release.version}</span>
              <span>{release.date}</span>
            </div>
            <h2>{release.title}</h2>
            <p className="changelog-summary">{release.summary}</p>
            <ul className="changelog-items">
              {release.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
