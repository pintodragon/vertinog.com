import React from 'react';
import { toolsItems } from '../data/toolsData';

const Tools = () => {
  return (
    <section id="tools" className="py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">Tools & Skills</h2>

        {/* Optional: Group tools by category for better UX */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {toolsItems.map((tool, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300 border-t-4 border-indigo-500">
              <h4 className="text-2xl font-semibold text-gray-900 mb-2">{tool.name}</h4>
              <p className="text-sm font-medium text-indigo-600 mb-3">{tool.category}</p>
              <p className="text-gray-600 mb-4">{tool.description}</p>
              <a
                href={tool.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-800 font-medium text-sm transition duration-150"
              >
                Learn More &rarr;
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;