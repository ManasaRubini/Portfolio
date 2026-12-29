import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Award, Github, ExternalLink } from 'lucide-react';
import ProjectVisualPlaceholder from './ProjectVisualPlaceholder';
import SpotlightCard from './SpotlightCard';

export default function ProjectCard({ project, index = 0 }) {
  const isDeveloped = project.status === 'Developed';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <SpotlightCard
        as="article"
        className="group flex h-full flex-col rounded-3xl hover:-translate-y-1.5"
      >
        <div className="flex h-full flex-col">
          {/* Visual header */}
          <div className="relative overflow-hidden">
            <ProjectVisualPlaceholder project={project} compact />

            <div className="absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-md"
                style={{
                  backgroundColor: isDeveloped ? 'var(--status-done-bg)' : 'var(--status-dev-bg)',
                  color: isDeveloped ? 'var(--status-done-text)' : 'var(--status-dev-text)',
                  borderColor: isDeveloped ? 'var(--status-done-border)' : 'var(--status-dev-border)',
                }}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isDeveloped ? 'bg-[#DE9D9A]' : 'bg-[#D3BCCC] animate-pulse'
                  }`}
                  aria-hidden="true"
                />
                {project.status}
              </span>
            </div>

            {project.achievement && (
              <div className="absolute right-4 bottom-3 left-4 z-20">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-md"
                  style={{
                    backgroundColor: 'var(--gold-bg)',
                    borderColor: 'var(--gold-border)',
                    color: 'var(--gold-text)',
                  }}
                >
                  <Award className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <span className="truncate">{project.achievement}</span>
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col p-6">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
              {project.category}
            </p>

            <h3 className="font-display-serif mt-2 text-2xl font-bold leading-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-secondary)] sm:text-[1.7rem]">
              <Link to={`/projects/${project.slug}`} className="focus-visible:outline-none">
                {project.name}
              </Link>
            </h3>

            <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
              {project.shortDescription}
            </p>

            <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)]">
              {project.features.slice(0, 3).map((feature) => (
                <li key={feature.title} className="flex items-start gap-2">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                      feature.state === 'planned'
                        ? 'bg-[var(--text-muted)]'
                        : feature.state === 'in-progress'
                        ? 'bg-[#D3BCCC]'
                        : 'bg-[var(--accent-primary)]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {feature.title}
                    {feature.state === 'planned' && (
                      <span className="ml-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        (Planned)
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[10.5px] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--border-strong)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-6">
              <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-glow)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-all hover:bg-[var(--accent-primary)] hover:text-[#2A1F33]"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} GitHub repository`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} live demo`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
