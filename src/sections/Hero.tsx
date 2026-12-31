import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="py-24 bg-gray-50 text-center">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Placeholder for Profile Picture */}
        <div className="mx-auto w-32 h-32 bg-gray-300 rounded-full mb-6 border-4 border-indigo-500"></div >

        <h2 className="text-5xl font-extrabold text-gray-900 mb-4">Hi, I'm Justin Chrysler.</h2>
        <p className="text-3xl text-indigo-600 mb-6">Software Engineer | Scalable Cloud Architect</p>

        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          I build scalable, high-performance web applications by transforming complex data models into elegant, user-facing experiences. I specialize in full-stack development using React and leveraging AWS cloud infrastructure.
        </p>

        <div className="flex justify-center space-x-4">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 cursor-pointer">
            View Experience
          </button>
          <button className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-full transition duration-300 shadow-md cursor-pointer">
            Contact Me
          </button>
        </div >
      </div >
    </section>
  );
};

export default Hero;