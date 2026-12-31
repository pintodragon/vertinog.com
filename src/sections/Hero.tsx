const Hero = () => {
  return (
    <section id="hero" className="py-32 bg-white text-center border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Placeholder for Profile Picture - Making it more integrated */}
        <div className="mx-auto w-32 h-32 bg-indigo-200 rounded-full mb-8 border-8 border-indigo-100 flex items-center justify-center">
            <span className="text-indigo-800 text-5xl">JC</span> {/* Initials placeholder */}
        </div >

        <h2 className="text-6xl font-extrabold text-gray-900 mb-3 tracking-tight">Hi, I'm Justin Chrysler.</h2>
        <p className="text-4xl font-medium text-indigo-700 mb-10 tracking-tighter">Software Engineer | Scalable Cloud Architect</p>

        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          I build scalable, high-performance web applications by transforming complex data models into elegant, user-facing experiences. I specialize in full-stack development using React and leveraging AWS cloud infrastructure.
        </p>

        <div className="flex justify-center space-x-6">
          <button className="bg-indigo-700 hover:bg-indigo-800 text-white font-bold py-3 px-10 rounded-lg shadow-lg shadow-indigo-500/50 transition duration-300 text-lg cursor-pointer transform hover:scale-[1.02]">
            View Experience
          </button>
          <button className="bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-bold py-3 px-10 rounded-lg transition duration-300 text-lg cursor-pointer shadow-md">
            Contact Me
          </button>
        </div >
      </div >
    </section>
  );
};

export default Hero;