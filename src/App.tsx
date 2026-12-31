import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Tools from './sections/Tools';
import Contact from './sections/Contact';

// Define type for page keys (for TypeScript safety)
type PageKey = 'home' | 'experience' | 'education' | 'tools' | 'contact';

const App: React.FC = () => {
  // Initialize state to 'home' (Hero section)
  const [currentPage, setCurrentPage] = useState<PageKey>('home');

  // Function to handle page changes, updating the state and potentially the URL
  const setPage = (page: PageKey) => {
    setCurrentPage(page);
    // Update browser URL history without triggering a hard page reload
    window.history.pushState(null, '', `#${page}`);
  };

  const renderPage = () => {
    // Based on the current page state, render only the corresponding component
    switch (currentPage) {
      case 'home':
        return <Hero />;
      case 'experience':
        return <Experience />;
      case 'education':
        return <Education />;
      case 'tools':
        return <Tools />;
      case 'contact':
        return <Contact />;
      default:
        // Fallback to Home/Hero if the state is somehow invalid
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen font-sans antialiased bg-white scroll-smooth">
      {/* 1. Global Navigation: Pass the state handler down */}
      <Header setPage={setPage} />

      <main>
        {/* Render the active section */}
        {renderPage()}
      </main>

      {/* 4. Global Footer */}
      <Footer />
    </div >
  );
};

export default App;