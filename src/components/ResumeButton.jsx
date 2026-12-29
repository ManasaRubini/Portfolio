import { useState } from 'react';
import { Download, Loader2, Info, Check } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export default function ResumeButton({
  variant = 'secondary',
  className = '',
  label = 'Download Resume',
}) {
  const [status, setStatus] = useState('idle'); // idle | checking | downloaded | missing

  const handleDownload = async () => {
    if (status === 'checking') return;
    setStatus('checking');

    try {
      const response = await fetch(personalInfo.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || contentType.includes('text/html')) {
        setStatus('missing');
        return;
      }

      const link = document.createElement('a');
      link.href = personalInfo.resumeUrl;
      link.download = personalInfo.resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setStatus('downloaded');
      window.setTimeout(() => setStatus('idle'), 3000);
    } catch {
      setStatus('missing');
    }
  };

  const baseStyles =
    variant === 'primary'
      ? 'btn-primary border border-transparent'
      : 'bg-[var(--bg-subtle)] backdrop-blur-md text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] border border-[var(--border-strong)] hover:border-[var(--border-accent)]';

  return (
    <div className="inline-flex flex-col items-start">
      <button
        type="button"
        onClick={handleDownload}
        disabled={status === 'checking'}
        className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 cursor-pointer disabled:opacity-70 ${baseStyles} ${className}`}
      >
        {status === 'checking' ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : status === 'downloaded' ? (
          <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
        ) : (
          <Download className="h-4 w-4" aria-hidden="true" />
        )}
        <span>
          {status === 'checking'
            ? 'Checking resume…'
            : status === 'downloaded'
            ? 'Download started'
            : label}
        </span>
      </button>

      {status === 'missing' && (
        <div
          role="status"
          aria-live="polite"
          className="mt-2.5 flex max-w-xs items-start gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)] shadow-md"
        >
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
          <span>
            Resume PDF is not uploaded yet. Add{' '}
            <code className="font-mono text-[var(--text-primary)]">Manasa_Rubini_Resume.pdf</code>{' '}
            to <code className="font-mono text-[var(--text-primary)]">public/resume/</code> to enable download.
          </span>
        </div>
      )}
    </div>
  );
}
