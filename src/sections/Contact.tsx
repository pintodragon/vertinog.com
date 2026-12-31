import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <h2 className="text-5xl font-bold text-gray-800 mb-4">Get In Touch</h2>
        <p className="text-2xl text-gray-600 mb-12">
          I build scalable, high-performance web applications by transforming complex data models into elegant, user-facing experiences. I specialize in full-stack development using React and leveraging AWS cloud infrastructure.
        </p>

        {/* Contact Details - Now purely static display */}
        <div className="space-y-8 text-left max-w-xl mx-auto">

          {/* Email */}
          <div className="flex items-center text-xl text-gray-700 p-4 bg-white rounded-lg shadow-lg border-l-4 border-indigo-500 transition duration-150">
            <svg className="w-7 h-7 text-indigo-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8ree-3l.5-2.5L21 8m-17 4h18m-2-4h-16a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-16z"></path></svg>
            <div className="flex flex-col">
              <p className="font-semibold text-gray-800">Email</p>
              <a href="mailto:justin.chrysler@gmail.com" className="text-indigo-600 hover:text-indigo-800">justin.chrysler@gmail.com</a>
            </div >
          </div >

          {/* LinkedIn */}
          <div className="flex items-center text-xl text-gray-700 p-4 bg-white rounded-lg shadow-lg border-l-4 border-indigo-500 transition duration-150">
            <svg className="w-7 h-7 text-indigo-500 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a3 3 0 0 1 3-3h-1v-1a2 2 0 0 0-2-2h-5l-2-2-2 2h-3a3 3 0 0 1-3-3V6a6 6 0 0 1 6-6z"></path></svg>
            <div className="flex flex-col">
              <p className="font-semibold text-gray-800">LinkedIn</p>
              <a href="https://linkedin.com/in/justinchrysler" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800">/in/justinchrysler</a>
            </div >
          </div >

          {/* GitHub */}
          <div className="flex items-center text-xl text-gray-700 p-4 bg-white rounded-lg shadow-lg border-l-4 border-indigo-500 transition duration-150">
            <svg className="w-7 h-7 text-indigo-500 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387l-1.7-1.7c-2.11-.1-4.33-.6-6-1.7l1.7-1.7c2.378-.8 4.79-.3 6-1.7l1.7 1.7c.8 1.32.9 2.77 1.1 4.2l1.2 1.2c.4.4.8.8 1.3 1.2l4.7-4.7c.5-.5 1.1-1.1 1.8-1.8l.2.1c.7.7 1.5 1.4 2.3 2.1l.2-.1c.8-.7 1.6-1.3 2.3-2.1l-1.2-1.2c-.4-.4-.8-.8-1.3-1.2l-4.7 4.7-1.7 1.7z"></path></svg>
            <div className="flex flex-col">
              <p className="font-semibold text-gray-800">GitHub</p>
              <a href="https://github.com/pintodragon" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800">/pintodragon</a>
            </div >
          </div >
        </div >
      </div >
    </section>
  );
};

export default Contact;