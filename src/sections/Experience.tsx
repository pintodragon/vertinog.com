import { experienceItems } from '../data/experienceData';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-5xl font-bold text-gray-900 mb-3 text-center">Work Experience</h2>
        <p className="text-xl text-indigo-600 mb-16 text-center">Scaling Solutions from Startups to Enterprise Cloud Architectures.</p>

        <div className="space-y-16">
          {experienceItems.map((item, index) => (
            <div key={index} className="border-l-4 border-indigo-500 pl-8 relative py-4 group">
              {/* Timeline Marker */}
              <div className="absolute left-0 top-0 w-6 h-6 bg-indigo-500 rounded-full border-4 border-white flex items-center justify-center -translate-x-1">
                <span className="text-sm font-bold text-white">{index + 1}</span>
              </div>

              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">{item.title}</h3>
                  <p className="text-xl font-medium text-indigo-700">{item.company}</p>
                </div>
                <span className="text-base font-semibold text-gray-500">{item.duration}</span>
              </div >

              <p className="text-lg text-gray-700 mb-6 border-b pb-4">{item.description}</p>

              <div className="mt-4">
                <h4 className="text-md font-bold text-gray-800 mb-3 uppercase tracking-wider border-b border-gray-200 pb-1">Key Contributions:</h4>
                <ul className="space-y-3">
                  {item.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 text-indigo-500 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div >
      </div >
    </section>
  );
};

export default Experience;