import { motion } from 'motion/react';
import {
  Code2,
  Brain,
  Sparkles,
  Boxes,
  Cpu,
  Database,
  Wrench,
  BarChart3,
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const iconMap = {
  Code2,
  Brain,
  Sparkles,
  Boxes,
  Cpu,
  Database,
  Wrench,
  BarChart3,
};

export default function SkillCard({ category, index = 0 }) {
  const Icon = iconMap[category.icon] || Code2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <SpotlightCard className="group flex h-full flex-col rounded-3xl p-6 hover:-translate-y-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-glow)] text-[var(--accent-secondary)] transition-transform duration-300 group-hover:scale-110">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {String(category.skills.length).padStart(2, '0')}
          </span>
        </div>

        <h3 className="font-display-serif mt-5 text-[1.4rem] font-bold leading-snug text-[var(--text-primary)]">
          {category.title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          {category.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--text-primary)]/90 transition-all duration-200 hover:border-[var(--border-accent)] hover:bg-[var(--accent-glow)]"
            >
              {skill}
            </span>
          ))}
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
