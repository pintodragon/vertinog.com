import React from 'react';

const Header = () => {
  return (
    <header className="sticky top-0 z-20 bg-white shadow-lg/10 backdrop-blur-sm">
      <div className="container mx-auto py-4 px-4 flex justify-between items-center">
        {/* Logo/Name */}
        <h1 className="text-2xl font-extrabold text-gray-900 cursor-pointer">Justian Chrysler</h1>

        {/* Navigation */}
        <nav className="flex space-x-8 text-sm">
          {/* Using data-scroll-target for smoother scrolling hooks */}
          <a href="#hero" className="text-gray-700 hover:text-indigo-600 transition duration-150 cursor-pointer">Home</a>
          <a href="#experience" className="text-gray-700 hover:text-indigo-600 transition duration-150 cursor-pointer">Experience</a>
          <a href="#education" className="text-gray-700 hover:text-indigo-600 transition duration-150 cursor-pointer">Education</a>
          <a href="#tools" className="text-gray-700 hover:text-indigo-600 transition duration-150 cursor-pointer">Tools</a>
          <a href="#contact" className="text-gray-700 hover:text-indigo-600 transition duration-150 cursor-pointer">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;