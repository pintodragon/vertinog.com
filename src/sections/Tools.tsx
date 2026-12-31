import { toolsItems } from '../data/toolsData';

const Tools = () => {
  return (
    <section id="tools" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-5xl font-bold text-gray-900 mb-3 text-center">Tools & Technologies</h2>
        <p className="text-xl text-indigo-600 mb-16 text-center">A curated list of technologies and skills proficiency used across various projects.</p>

        {/* Improved grid layout with card styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {toolsItems.map((tool, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-lg border-t-4 border-indigo-500 transition duration-300 hover:shadow-xl hover:scale-[1.02] transform">
              <h4 className="text-3xl font-extrabold text-gray-900 mb-2">{tool.name}</h4>
              <p className="text-base font-semibold text-indigo-600 mb-4 uppercase tracking-wider">{tool.category}</p>
              <p className="text-gray-700 mb-6 text-lg">{tool.description}</p>
              <a
                href={tool.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-semibold text-base transition duration-150 group"
              >
                Explore {tool.link.substring(0, 15)}...
                <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7l-7 7"></path></svg>
              </a>
            </div >
          ))}
        </div >
      </div >
    </section>
  );
};

export default Tools;