import React from 'react';
import { useTheme } from './hooks/useTheme';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Blogs from './components/Blogs';
import Education from './components/Education';
import Highlights from './components/Highlights';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';

function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Navigation isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Highlights />
        <Experience />
        <Projects />
        <Resume />
        <Blogs />
        <Education />
        <Contact />
      </main>
      <Chatbot />
    </div>
  );
}

export default App;