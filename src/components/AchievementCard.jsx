import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trophy, Award, ArrowUpRight } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

export default function AchievementCard({ achievement, index = 0 }) {
  const isFeatured = achievement.featured;
  const Icon = isFeatured ? Trophy : Award;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <SpotlightCard
        as="article"
        className="group h-full rounded-3xl p-7 hover:-translate-y-1 sm:p-8"
        style={
          isFeatured
            ? {
                borderColor: 'var(--gold-border)',
                background: 'var(--featured-bg)',
              }
            : undefined
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-glow)] text-[var(--accent-secondary)] transition-transform duration-300 group-hover:scale-105">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="font-cinzel-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-secondary)]">
              {achievement.organization}
            </span>
          </div>

          <span
            className="rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em]"
            style={{
              backgroundColor: 'var(--gold-bg)',
              borderColor: 'var(--gold-border)',
              color: 'var(--gold-text)',
            }}
          >
            {achievement.badge}
          </span>
        </div>

        <h3 className="font-display-serif mt-6 text-2xl font-bold leading-snug text-[var(--text-primary)] sm:text-[1.85rem]">
          {achievement.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
          {achievement.description}
        </p>

        {achievement.image && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)]">
            <img
              src={achievement.image}
              alt={achievement.imageAlt || achievement.title}
              loading="lazy"
              className="w-full object-cover"
            />
          </div>
        )}

        {achievement.projectLink && (
          <div className="mt-6">
            <Link
              to={achievement.projectLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-glow)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-all hover:bg-[var(--accent-primary)] hover:text-[#2A1F33]"
            >
              <span>{achievement.projectLinkLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </SpotlightCard>
    </motion.div>
  );
}
