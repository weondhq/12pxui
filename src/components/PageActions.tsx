import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from './icons';
import { copyToClipboard } from '../lib/clipboard';

interface PageActionsProps {
  text: string;
}

export function PageActions({ text }: PageActionsProps) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timeout.current);
  }, []);

  const handleCopy = async () => {
    try {
      await copyToClipboard(text);
      setCopied(true);
      window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const openInNewTab = () => {
    window.open(window.location.href, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="page-actions">
      <button
        type="button"
        className="copy-button"
        onClick={handleCopy}
        aria-live="polite"
      >
        {copied ? <CheckIcon className="copy-button-icon" /> : <CopyIcon className="copy-button-icon" />}
        <span>{copied ? 'Kopyalandı' : 'Sayfayı kopyala'}</span>
      </button>
      <button
        type="button"
        className="action-icon-button"
        onClick={openInNewTab}
        aria-label="Sayfayı yeni sekmede aç"
        title="Yeni sekmede aç"
      >
        <ArrowUpRightIcon />
      </button>
    </div>
  );
}
