// Define props interface to ensure the function signature matches App.tsx
interface HeaderProps {
  setPage: (page: 'home' | 'experience' | 'education' | 'tools' | 'contact') => void;
}

const Header = ({ setPage }: HeaderProps) => {
  return (
    // Using a deep shadow and a slightly different background for a more premium, fixed header feel
    <header className='sticky top-0 z-30 bg-white shadow-xl shadow-gray-100 backdrop-blur-lg'>
      <div className='container mx-auto py-4 px-4 flex justify-between items-center max-w-6xl'>
        {/* Logo/Name - Increased prominence */}
        <h1 className='text-2xl font-extrabold text-indigo-800 cursor-pointer'>
          Justin Chrysler
        </h1>

        {/* Navigation: Use the setPage prop to switch views */}
        <nav className='flex space-x-8 text-sm'>
          {/* Changed buttons to be more clickable and visually separated */}
          <button
            onClick={() => setPage('home')}
            className='text-gray-600 hover:text-indigo-700 transition duration-200 font-medium'
          >
            Home
          </button>
          <button
            onClick={() => setPage('experience')}
            className='text-gray-600 hover:text-indigo-700 transition duration-200 font-medium'
          >
            Experience
          </button>
          <button
            onClick={() => setPage('education')}
            className='text-gray-600 hover:text-indigo-700 transition duration-200 font-medium'
          >
            Education
          </button>
          <button
            onClick={() => setPage('tools')}
            className='text-gray-600 hover:text-indigo-700 transition duration-200 font-medium'
          >
            Tools
          </button>
          <button
            onClick={() => setPage('contact')}
            className='text-gray-600 hover:text-indigo-700 transition duration-200 font-medium'
          >
            Contact
          </button>
        </nav>
      </div >
    </header>
  );
};

export default Header;