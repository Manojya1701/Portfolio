import React from 'react';
import Navbar from './components/Navbar';
import MouseGlow from './components/MouseGlow';
import Hero from './sections/Hero';
import About from './sections/About';
import Stats from './sections/Stats';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-background text-slate-200 selection:bg-primary/30 selection:text-white">
      {/* Global Mouse Follow Glow */}
      <MouseGlow />
      
      {/* Sticky Navigation */}
      <Navbar />
      
      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Stats />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
