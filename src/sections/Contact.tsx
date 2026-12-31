const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-3">Get In Touch</h2>
        <p className="text-xl text-indigo-600 mb-12">Ready to build the next scalable solution? Let's connect.</p>

        {/* Contact Card Structure */}
        <div className="bg-white p-10 rounded-xl shadow-2xl shadow-indigo-100 border border-gray-100 max-w-lg mx-auto">
            <div className="space-y-8">
                {/* Email */}
                <div className="flex items-center justify-center text-lg text-gray-700">
                    <svg className="w-8 h-8 text-indigo-500 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8ree" /><path d="M3 8l7-7m3 11v1a1 1 0 01-1 1H9a1 1 0 01-1-1v-1m-3-3v-1a1 1 0 011-1h4a1 1 0 011 1v1" /></svg>
                    <a href="mailto:justin.chrysler@gmail.com" className="hover:text-indigo-800 transition duration-150">
                        justin.chrysler@gmail.com
                    </a>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center justify-center text-lg text-gray-700">
                    <svg className="w-8 h-8 text-indigo-500 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3c-.551 0-1-.449-1-1v-9c0-.501.449-1 1-1h3c.551 0 1 .449 1 1v9c0 .501-.449 1-1 1z"></path></svg>
                    <a href="https://linkedin.com/in/justinchrysler" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-800 transition duration-150">
                        /in/justinchrysler
                    </a>
                </div>

                {/* GitHub */}
                <div className="flex items-center justify-center text-lg text-gray-700">
                    <svg className="w-8 h-8 text-indigo-500 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M12 2c-5.514 0-10 4.486-10 10s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 1.5a8.5 8.5 0 00-8.5 8.5h17c0-4.418-3.582-8-8.5-8z" clipRule="evenodd"></path></svg>
                    <a href="https://github.com/pintodragon" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-800 transition duration-150">
                        /pintodragon
                    </a>
                </div>
            </div>
        </div>

        <div className="mt-12 max-w-xl mx-auto text-center">
            <p className="text-xl text-gray-600 mb-6">Interested in a collaboration or project? Feel free to reach out!</p>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg shadow-xl transition duration-300 transform hover:scale-105">
                Start a Conversation
            </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;