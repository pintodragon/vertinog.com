import { educationItems } from '../data/educationData';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-5xl font-bold text-gray-900 mb-3 text-center">Education</h2>
        <p className="text-xl text-indigo-600 mb-16 text-center">Acquiring deep, foundational knowledge in scalable and robust software systems.</p>

        <div className="space-y-16">
          {educationItems.map((item, index) => (
            <div key={index} className="relative border-l-4 border-indigo-400 pl-12 pt-2 pb-2">
              {/* Timeline/Bullet point indicator */}
              <div className="absolute left-0 top-0 w-6 h-6 bg-indigo-500 rounded-full border-4 border-white flex items-center justify-center shadow-md">
                <span className="text-xs font-bold text-white">{index + 1}</span>
              </div >

              <div className="pl-6">
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{item.degree}</h3>
                <p className="text-xl font-medium text-indigo-700 mb-3">{item.institution}</p>
                <p className="text-md text-gray-500 mb-4">Completion: {item.year}</p>
                <p className="text-gray-700 border-l-4 border-gray-200 pl-4 py-1 italic">{item.details}</p>
              </div >
            </div >
          ))}
        </div >
      </div>
    </section>
  );
};

export default Education;