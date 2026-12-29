import { motion } from 'motion/react';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  id,
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}
    >
      {eyebrow && (
        <div
          className={`font-cinzel-display mb-3 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-secondary)] ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <span
            className="h-px w-8 bg-gradient-to-r from-transparent to-[var(--accent-secondary)]"
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        id={id}
        className="font-display-serif text-4xl font-bold leading-[1.06] tracking-[-0.01em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem]"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
