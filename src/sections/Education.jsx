import { motion } from 'motion/react';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { educationList } from '../data/education';

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-t border-[var(--border-subtle)] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="The Learning Journey"
          subtitle="Academic foundations shaping my approach to artificial intelligence, data science, and software engineering."
          id="education-heading"
        />

        <div className="relative max-w-3xl">
          {/* Vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[19px] w-px bg-gradient-to-b from-[var(--accent-secondary)] via-[var(--border-strong)] to-transparent sm:left-[23px]"
          />

          <ol className="space-y-8">
            {educationList.map((item, index) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-14 sm:pl-16"
              >
                {/* Node marker */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-0 flex h-10 w-10 items-center justify-center rounded-full border sm:h-12 sm:w-12 ${
                    item.current
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-glow)] text-[var(--accent-primary)] shadow-sm'
                      : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                  }`}
                >
                  <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>

                <div className="portfolio-card rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-secondary)]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.period}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-glow)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]">
                      <Award className="h-3 w-3 text-[var(--accent-soft)]" aria-hidden="true" />
                      {item.scoreLabel}: {item.score}
                    </span>
                  </div>

                  <h3 className="font-display-serif mt-4 text-2xl font-bold text-[var(--text-primary)] sm:text-[1.7rem]">
                    {item.degree}
                  </h3>

                  {item.stream && (
                    <p className="mt-1 text-sm font-medium text-[var(--accent-secondary)]">
                      Stream: {item.stream}
                    </p>
                  )}

                  <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
                    {item.institution}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
