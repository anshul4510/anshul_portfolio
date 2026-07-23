import React, { lazy, Suspense, useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LayoutGroup, useReducedMotion } from 'framer-motion';
import Nav from './components/Nav';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import NoiseOverlay from './components/NoiseOverlay';
import LoadingSequence from './components/LoadingSequence';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Certifications from './components/Certifications';
import Blogs from './components/Blogs';
import Footer from './components/Footer';

// Lazy-load 3D scroll ribbon (code-split three.js)
const ScrollRibbon = lazy(() => import('./components/three/ScrollRibbon'));

// Placeholder import for future integration
// import LinkedInPosts from './components/LinkedInPosts';

function App() {
  const [loaded, setLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const show3DRibbon = !isMobile && !shouldReduceMotion;

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <BrowserRouter>
      <LayoutGroup>
        {/* Loading Sequence */}
        {!loaded && <LoadingSequence onComplete={handleLoadComplete} />}

        {/* Design System UI Utilities */}
        <NoiseOverlay />
        <Cursor />
        <ScrollProgress />

        {/* 3D Scroll Ribbon (desktop only, lazy-loaded) */}
        {show3DRibbon && (
          <Suspense fallback={null}>
            <ScrollRibbon />
          </Suspense>
        )}

        <Nav />

        {/* Portfolio Sections */}
        <main id="top">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <Blogs />
        </main>

        <Footer />

        {/* Route matching for deep-linked project details modal overlay */}
        <Routes>
          <Route path="/" element={null} />
          <Route path="/projects/:projectId" element={<ProjectModal />} />
        </Routes>
      </LayoutGroup>
    </BrowserRouter>
  );
}

export default App;
