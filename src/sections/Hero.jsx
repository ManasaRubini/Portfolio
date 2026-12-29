import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Trophy,
  MapPin,
  GraduationCap,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import ResumeButton from '../components/ResumeButton';

const HeroScene3D = lazy(() => import('../components/HeroScene3D'));

const rotatingRoles = [
  'AI & Data Science Undergraduate',
  'Machine Learning & Deep Learning',
  'Computer Vision & Accessibility',
  'Backend & REST API Development',
];

function useShouldRender3D() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wideEnough = window.innerWidth >= 768;
    setEnabled(!reduced && wideEnough);
  }, []);

  return enabled;
}

export default function Hero({ theme }) {
  const sectionRef = useRef(null);
  const shouldRender3D = useShouldRender3D();
  const [roleIndex, setRoleIndex] = useState(0);

  // Subtle parallax tied to scroll position
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const horizonY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  // Subtle interactive cursor tilt on portrait card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);

  // Lightweight deterministic CSS twinkling stars
  const stars = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        top: `${(i * 37) % 94}%`,
        left: `${(i * 53 + 7) % 96}%`,
        size: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5,
        dur: `${3.2 + (i % 4) * 1.1}s`,
        delay: `${(i % 6) * 0.6}s`,
      })),
    []
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAchievements = (e) => {
    e.preventDefault();
    document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Introduction"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Twinkling atmospheric stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {stars.map((s) => (
          <span
            key={s.id}
            className="star-twinkle absolute rounded-full bg-[#FCDDDD]"
            style={{
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              '--twinkle-dur': s.dur,
              '--twinkle-delay': s.delay,
              opacity: theme === 'dark' ? 0.65 : 0.32,
              boxShadow: theme === 'dark' ? '0 0 9px rgba(252,221,221,0.85)' : 'none',
            }}
          />
        ))}
      </div>

      {/* Glowing Planetary Horizon Arc inspired by uploaded theme image */}
      <motion.div
        aria-hidden="true"
        style={{ y: horizonY }}
        className="horizon-arc -top-[22%] -right-[30%] h-[780px] w-[780px] lg:-top-[28%] lg:-right-[22%] lg:h-[980px] lg:w-[980px]"
      />

      {/* Ambient oceanic mist glow on bottom-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[460px] w-[620px] rounded-full blur-[120px]"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(151,120,148,0.42) 0%, transparent 72%)'
              : 'radial-gradient(circle, rgba(252,221,221,0.68) 0%, transparent 72%)',
        }}
      />

      {/* Interactive 3D orbital field */}
      {shouldRender3D && (
        <Suspense fallback={null}>
          <HeroScene3D theme={theme} />
        </Suspense>
      )}

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Expressive Editorial Typography */}
          <div className="lg:col-span-7">
            {/* Achievement Badge */}
            <motion.a
              href={personalInfo.heroBadge.href}
              onClick={scrollToAchievements}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group mb-7 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_var(--accent-glow-strong)] sm:text-[13px]"
              style={{
                backgroundColor: 'var(--gold-bg)',
                borderColor: 'var(--gold-border)',
                color: 'var(--gold-text)',
              }}
            >
              <Trophy className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
              <span>{personalInfo.heroBadge.label}</span>
              <ArrowRight
                className="h-3 w-3 opacity-80 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.a>

            {/* Animated rotating focus label */}
            <div className="relative h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-secondary)] sm:text-xs"
                >
                  {rotatingRoles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Expressive Display Heading — Strictly 2 clean lines */}
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3"
            >
              <span className="font-display-serif text-celestial-shimmer block whitespace-nowrap text-[clamp(2.9rem,6.8vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.015em]">
                {personalInfo.firstName}
              </span>
              <span className="font-cinzel-display text-accent-name mt-2 block whitespace-nowrap text-[clamp(1.65rem,3.4vw,2.65rem)] font-semibold tracking-[0.24em]">
                {personalInfo.lastName}
              </span>
            </motion.h1>

            {/* Sculpted italic tagline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="font-display-serif mt-6 text-[1.65rem] italic leading-snug text-[var(--text-primary)]/95 sm:text-[2.05rem]"
            >
              “{personalInfo.tagline}”
            </motion.p>

            {/* Supporting text */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-[var(--text-secondary)] sm:text-[15.5px]"
            >
              {personalInfo.heroSupportingText}
            </motion.p>

            {/* Animated CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-start gap-3.5"
            >
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="btn-primary group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <ResumeButton variant="secondary" label="Download Resume" />
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-6"
            >
              <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
                Connect
              </span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email Manasa Rubini"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right column: Unobstructed portrait inside animated rotating horizon rim */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: portraitY, rotateX, rotateY, transformPerspective: 1000 }}
            className="mx-auto w-full max-w-[355px] lg:col-span-5 lg:max-w-[390px]"
          >
            <div className="portrait-orbit-glow">
              <figure className="relative z-10 overflow-hidden rounded-[calc(2rem-2px)] bg-[var(--bg-secondary)] p-3 backdrop-blur-xl">
                {personalInfo.portrait ? (
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.45rem] bg-[#FFFFFF]">
                    <img
                      src={personalInfo.portrait}
                      alt={personalInfo.portraitAlt}
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-[1.45rem] bg-[var(--bg-elevated)] p-8 text-center">
                    <span className="font-cinzel-display text-5xl font-bold tracking-[0.16em] text-[var(--accent-secondary)]">
                      {personalInfo.monogram}
                    </span>
                  </div>
                )}

                {/* Clean metadata strip BELOW portrait — never overlapping photo */}
                <figcaption className="mt-3 flex items-center justify-between gap-3 px-2 pb-1">
                  <div className="min-w-0">
                    <p className="truncate font-heading text-xs font-semibold tracking-wide text-[var(--text-primary)] sm:text-[13px]">
                      B.Tech AI &amp; Data Science
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                      <MapPin className="h-3 w-3 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                      <span className="truncate">{personalInfo.locationShort}</span>
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-accent)] bg-[var(--accent-glow)] px-3 py-1 font-mono text-[10px] font-medium text-[var(--accent-secondary)]">
                    <GraduationCap className="h-3 w-3" aria-hidden="true" />
                    <span>8.9 CGPA</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-12 hidden justify-center lg:flex"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 text-[var(--text-muted)] transition-colors hover:text-[var(--accent-secondary)]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.28em]">Scroll</span>
            <span className="relative h-10 w-px overflow-hidden bg-[var(--border-strong)]">
              <span className="animate-scroll-line absolute inset-x-0 top-0 h-4 bg-[var(--accent-secondary)]" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
