const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white p-12 mt-0 border-t border-indigo-800">
      <div className="container mx-auto text-center max-w-4xl">
        <div className="flex justify-center space-x-8 mb-6 text-sm text-gray-400">
            <a href="#experience" className='hover:text-indigo-400'>Experience</a>
            <a href="#education" className='hover:text-indigo-400'>Education</a>
            <a href="#tools" className='hover:text-indigo-400'>Tools</a>
            <a href="#contact" className='hover:text-indigo-400'>Contact</a>
        </div>
        <p className="text-lg mb-2">Built with React and designed for clarity.</p>
        <p className="text-sm text-gray-500">© {new Date().getFullYear()} Justin Chrysler. All rights reserved.</p>
      </div >
    </footer>
  );
};

export default Footer;