import { MapPin, Eye, ReceiptText, Image as ImageIcon } from 'lucide-react';

const iconByProject = {
  localpulse: MapPin,
  kaiora: Eye,
  'temple-billing-system': ReceiptText,
};

const patternByProject = {
  localpulse: (
    <svg viewBox="0 0 480 280" className="h-full w-full" aria-hidden="true">
      <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
        <path d="M40 70 H440 M40 140 H440 M40 210 H440" />
        <path d="M120 20 V260 M240 20 V260 M360 20 V260" />
        <path d="M60 230 Q180 120 240 140 T430 60" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
      </g>
      <circle cx="240" cy="140" r="56" stroke="currentColor" strokeOpacity="0.18" strokeDasharray="5 6" fill="none" />
      <circle cx="240" cy="140" r="96" stroke="currentColor" strokeOpacity="0.1" fill="none" />
      <circle cx="160" cy="158" r="4.5" fill="currentColor" fillOpacity="0.32" />
      <circle cx="322" cy="108" r="4.5" fill="currentColor" fillOpacity="0.32" />
      <circle cx="282" cy="196" r="4" fill="currentColor" fillOpacity="0.22" />
    </svg>
  ),
  kaiora: (
    <svg viewBox="0 0 480 280" className="h-full w-full" aria-hidden="true">
      <g stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" fill="none">
        <path d="M40 140 C90 95, 130 185, 180 140 C220 105, 260 175, 300 140 C350 95, 390 185, 440 140" />
        <path d="M40 140 C95 165, 135 115, 185 140 C225 160, 260 120, 300 140 C345 165, 385 115, 440 140" strokeOpacity="0.11" />
      </g>
      <g stroke="currentColor" strokeOpacity="0.16" strokeWidth="1">
        <rect x="86" y="76" width="110" height="128" rx="18" fill="none" strokeDasharray="4 6" />
        <rect x="284" y="76" width="110" height="128" rx="18" fill="none" strokeDasharray="4 6" />
        <line x1="196" y1="140" x2="284" y2="140" strokeWidth="1.5" strokeOpacity="0.24" />
      </g>
    </svg>
  ),
  'temple-billing-system': (
    <svg viewBox="0 0 480 280" className="h-full w-full" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.2">
        <rect x="148" y="44" width="184" height="192" rx="16" />
        <line x1="176" y1="86" x2="304" y2="86" strokeOpacity="0.28" />
        <line x1="176" y1="116" x2="276" y2="116" />
        <line x1="176" y1="142" x2="294" y2="142" />
        <line x1="176" y1="168" x2="262" y2="168" />
        <line x1="176" y1="198" x2="304" y2="198" strokeDasharray="4 4" strokeOpacity="0.28" />
      </g>
    </svg>
  ),
};

export default function ProjectVisualPlaceholder({ project, compact = false }) {
  const Icon = iconByProject[project.id] || ImageIcon;

  if (project.screenshot) {
    return (
      <div className={`relative w-full overflow-hidden bg-[var(--bg-secondary)] ${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'}`}>
        <img
          src={project.screenshot}
          alt={`${project.name} application preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-deep)]/60 text-[var(--accent-secondary)] ${
        compact ? 'aspect-[16/10]' : 'aspect-[16/9] rounded-2xl border'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-90">
        {patternByProject[project.id]}
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-glow)] text-[var(--accent-secondary)] backdrop-blur-md">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-display-serif text-xl font-bold tracking-wide text-[var(--text-primary)]">
          {project.name}
        </p>
        <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
          <ImageIcon className="h-3 w-3" aria-hidden="true" />
          <span>Screenshot placeholder</span>
        </p>
      </div>
    </div>
  );
}
