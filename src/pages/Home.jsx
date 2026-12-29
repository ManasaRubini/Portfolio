import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Achievements from '../sections/Achievements';
import Projects from '../sections/Projects';
import Skills from '../sections/Skills';
import Education from '../sections/Education';
import Certifications from '../sections/Certifications';
import Contact from '../sections/Contact';

export default function Home({ theme }) {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <main id="main-content">
      <Hero theme={theme} />
      <About />
      <Achievements />
      <Projects />
      <Skills />
      <Education />
      <Certifications />
      <Contact />
    </main>
  );
}
