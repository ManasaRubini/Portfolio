import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projectFilterCategories, projects } from '../data/projects';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.filterTags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-[var(--border-subtle)] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected Work"
            subtitle="A collection of projects focused on intelligent applications and practical problem-solving."
            id="projects-heading"
          />

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-2 lg:mb-16 lg:justify-end"
          >
            {projectFilterCategories.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[var(--btn-primary-text)] font-semibold'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{ background: 'var(--btn-primary-bg)' }}
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="portfolio-card mt-6 rounded-3xl p-10 text-center text-sm text-[var(--text-secondary)]">
            No projects match the “{activeFilter}” filter yet.{' '}
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="font-medium text-[var(--accent-secondary)] underline underline-offset-4 cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
