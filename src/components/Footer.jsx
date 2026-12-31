import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white p-8 mt-20">
      <div className="container mx-auto text-center">
        <p className="text-lg mb-2">Built with React and a focus on clean design.</p>
        <p className="text-sm text-gray-400">© {new Date().getFullYear()} Your Name. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;