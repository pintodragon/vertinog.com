import React from 'react';
import { educationItems } from '../data/educationData';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">Education</h2>

        <div className="space-y-8">
          {educationItems.map((item, index) => (
            <div key={index} className="flex items-start space-x-6 border-l-4 border-indigo-400 pl-8 py-2">
              {/* Icon Placeholder */}
              <div className="flex-shrink-0 mt-1">
                <span className="text-3xl text-indigo-500">•</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-900">{item.degree}</h3>
                <p className="text-lg font-medium text-gray-700 mb-1">{item.institution}</p>
                <p className="text-sm text-gray-500 mb-2">{item.year}</p>
                <p className="text-gray-600">{item.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;