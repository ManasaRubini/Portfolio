import { useState } from 'react';
import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import SkillCard from '../components/SkillCard';
import { skillCategories } from '../data/skills';

export default function Skills() {
  const [selectedId, setSelectedId] = useState('all');

  const visibleCategories =
    selectedId === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Expertise"
          title="My Technical Universe"
          subtitle="Languages, frameworks, AI concepts, databases, and engineering tools across my learning and project work."
          id="skills-heading"
        />

        {/* Interactive category selection */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mb-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              selectedId === 'all'
                ? 'text-[var(--btn-primary-text)] font-semibold'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
            }`}
          >
            {selectedId === 'all' && (
              <motion.span
                layoutId="activeSkillCategory"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 -z-10 rounded-full"
                style={{ background: 'var(--btn-primary-bg)' }}
              />
            )}
            All Categories
          </button>

          {skillCategories.map((cat) => {
            const isActive = selectedId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(cat.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--btn-primary-text)] font-semibold'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillCategory"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full"
                    style={{ background: 'var(--btn-primary-bg)' }}
                  />
                )}
                {cat.title}
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCategories.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
