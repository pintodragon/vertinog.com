import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import Experience from '../sections/Experience';
import Education from '../sections/Education';
import Tools from '../sections/Tools';
import Contact from '../sections/Contact';

// Note: We assume Tailwind CSS or similar global styling is configured in a parent CSS file.
// The structural components handle the content, and the parent App.jsx handles the layout.

const App = () => {
  return (
    // Added scroll-smooth class for CSS-driven s
mooth scrolling behavior
    <div className="min-h-screen font-sans antial
iased bg-white scroll-smooth">
      {/* 1. Global Navigation */}
      <Header />

      <main>
        {/* 2. Hero/Intro Section */}
        <Hero />

        {/* 3. Main Content Sections */}
        <Experience />
        <Education />
        <Tools />
        <Contact />
      </main>

      {/* 4. Global Footer */}
      <Footer />
    </div />
  );
};

export default App;
