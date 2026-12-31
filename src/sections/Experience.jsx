import React from 'react';
import { experienceItems } from '../data/experienceData';

const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">Work Experience</h2>

        <div className="space-y-10">
          {experienceItems.map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md border-l-4 border-indigo-500 hover:shadow-lg transition duration-300">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-xl font-medium text-indigo-600">{item.company}</p>
                </div>
                <span className="text-gray-500 text-right">{item.duration}</span>
              </div>

              <p className="mt-3 text-gray-700 mb-4">{item.description}</p>

              <div className="mt-4">
                <h4 className="text-md font-semibold text-gray-800 mb-2">Key Achievements:</h4>
                <ul className="space-y-2 text-gray-600">
                  {item.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-indigo-500 mr-2">•</span> {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;