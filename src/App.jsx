import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import Home from './pages/Home';
import { useTheme } from './hooks/useTheme';

const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));

function PageLoader() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--border-strong)] border-t-[var(--accent-primary)]" />
    </div>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>

          <ScrollProgress />
          <Navbar theme={theme} onToggleTheme={toggleTheme} />

          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home theme={theme} />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>

          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
