import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Certifications from './components/Certifications';
import Blogs from './components/Blogs';
import Footer from './components/Footer';

// Placeholder import for future integration
// import LinkedInPosts from './components/LinkedInPosts';

function App() {
  return (
    <BrowserRouter>
      {/* Design System UI Utilities */}
      <Cursor />
      <ScrollProgress />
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
    </BrowserRouter>
  );
}

export default App;
