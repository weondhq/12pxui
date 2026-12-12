import { useEffect, useRef, useState } from 'react';
import { CheckIcon, CopyIcon } from './icons';
import { copyToClipboard } from '../lib/clipboard';

interface CodeBlockProps {
  code: string;
  label?: string;
}

export function CodeBlock({ code, label = 'tsx' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timeout.current);
  }, []);

  const handleCopy = async () => {
    try {
      await copyToClipboard(code);
      setCopied(true);
      window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-block">
      <div className="code-block-head">
        <span className="code-block-label">{label}</span>
        <button
          type="button"
          className="code-copy-button"
          onClick={handleCopy}
          aria-label={copied ? 'Kod kopyalandı' : 'Kodu kopyala'}
          title="Kodu kopyala"
        >
          {copied ? <CheckIcon width={14} height={14} /> : <CopyIcon width={14} height={14} />}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
