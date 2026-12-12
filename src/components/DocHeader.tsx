import type { ReactNode } from 'react';
import { PageActions } from './PageActions';

interface DocHeaderProps {
  title: string;
  description: ReactNode;
  copyText: string;
  badge?: ReactNode;
}

export function DocHeader({ title, description, copyText, badge }: DocHeaderProps) {
  return (
    <header className="doc-header">
      <div className="doc-header-main">
        <div className="doc-title-row">
          <h1 className="doc-title">{title}</h1>
          {badge}
        </div>
        <div className="doc-description">{description}</div>
      </div>
      <PageActions text={copyText} />
    </header>
  );
}
