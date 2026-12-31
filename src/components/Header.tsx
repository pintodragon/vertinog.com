import React from 'react';

// Define props interface to ensure the function signature matches App.tsx
interface HeaderProps {
  setPage: (page: 'home' | 'experience' | 'education' | 'tools' | 'contact') => void;
}

const Header: React.FC<HeaderProps> = ({ setPage }) => {
  return (
    <header className='sticky top-0 z-20 bg-white shadow-lg/10 backdrop-blur-sm'>
      <div className='container mx-auto py-4 px-4 flex justify-between items-center'>
        {/* Logo/Name */}
        <h1 className='text-2xl font-extrabold text-gray-900 cursor-pointer'>
          Justin Chrysler
        </h1>

        {/* Navigation: Use the setPage prop to switch views */}
        <nav className='flex space-x-8 text-sm'>
          <button
            onClick={() => setPage('home')}
            className='text-gray-700 hover:text-indigo-600 transition duration-150 cursor-pointer'
          >
            Home
          </button>
          <button
            onClick={() => setPage('experience')}
            className='text-gray-700 hover:text-indigo-600 transition duration-150 cursor-pointer'
          >
            Experience
          </button>
          <button
            onClick={() => setPage('education')}
            className='text-gray-700 hover:text-indigo-600 transition duration-150 cursor-pointer'
          >
            Education
          </button>
          <button
            onClick={() => setPage('tools')}
            className='text-gray-700 hover:text-indigo-600 transition duration-150 cursor-pointer'
          >
            Tools
          </button>
          <button
            onClick={() => setPage('contact')}
            className='text-gray-700 hover:text-indigo-600 transition duration-150 cursor-pointer'
          >
            Contact
          </button>
        </nav>
      </div >
    </header>
  );
};

export default Header;