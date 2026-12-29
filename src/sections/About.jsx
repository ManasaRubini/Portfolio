import { motion } from 'motion/react';
import { BrainCircuit, Layers, ScanEye, Server, GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ResumeButton from '../components/ResumeButton';
import { personalInfo } from '../data/personalInfo';

const iconMap = {
  BrainCircuit,
  Layers,
  ScanEye,
  Server,
};

export default function About() {
  const { about } = personalInfo;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Intro narrative */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Me"
              title={about.sectionTitle}
              id="about-heading"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]"
            >
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Philosophy callout */}
            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-8 rounded-2xl border-l-2 border-[var(--accent-secondary)] bg-[var(--accent-glow)] px-6 py-4 font-display-serif text-xl italic font-medium text-[var(--text-primary)] sm:text-2xl"
            >
              “{about.philosophy}”
            </motion.blockquote>

            {/* Academic snapshot chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-7 flex flex-wrap gap-3 text-xs text-[var(--text-secondary)]"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2">
                <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>Karpagam College of Engineering (2024 – Pursuing)</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>{personalInfo.locationShort}</span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-8"
            >
              <ResumeButton variant="primary" label="Download Resume" />
            </motion.div>
          </div>

          {/* Right column: Highlight Cards */}
          <div className="grid content-center gap-4 sm:grid-cols-2 lg:col-span-6">
            {about.highlights.map((item, index) => {
              const Icon = iconMap[item.icon] || BrainCircuit;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group portfolio-card rounded-3xl p-6 hover:-translate-y-1"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-glow)] text-[var(--accent-soft)] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display-serif mt-5 text-[1.45rem] font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
