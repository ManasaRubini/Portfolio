import { motion } from 'motion/react';
import { BadgeCheck, ExternalLink, FileBadge2 } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

export default function CertificationCard({ cert, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <SpotlightCard as="article" className="group flex h-full flex-col rounded-3xl p-6 hover:-translate-y-1">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-glow)] text-[var(--accent-secondary)] transition-transform duration-300 group-hover:scale-105">
            <FileBadge2 className="h-5 w-5" aria-hidden="true" />
          </div>

          {cert.recognition && (
            <span
              className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em]"
              style={{
                backgroundColor: 'var(--gold-bg)',
                borderColor: 'var(--gold-border)',
                color: 'var(--gold-text)',
              }}
            >
              <BadgeCheck className="h-3 w-3 text-[var(--accent-secondary)]" aria-hidden="true" />
              {cert.recognition}
            </span>
          )}
        </div>

        <h3 className="font-display-serif mt-5 text-[1.45rem] font-bold leading-snug text-[var(--text-primary)]">
          {cert.title}
        </h3>

        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
          {cert.issuer}
        </p>

        {cert.certificateImage && (
          <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)]">
            <img
              src={cert.certificateImage}
              alt={`${cert.title} certificate from ${cert.issuer}`}
              loading="lazy"
              className="w-full object-cover"
            />
          </div>
        )}

        {cert.credentialUrl && (
          <div className="mt-auto pt-5">
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <span>Verify credential</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </SpotlightCard>
    </motion.div>
  );
}
