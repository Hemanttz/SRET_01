
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl">
              <img 
                src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771177696/49102af1-7a38-4165-a9e1-c698937ddab6.png" 
                alt="SRET Factory" 
                className="w-full h-auto object-cover" 
              />
            </div>
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 border-l-4 border-green-600 pl-6">About Us</h2>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                With an original mindset of being an industrial pioneer of China's tube mill machine manufacturing, SRET was founded in Shenyang, Liaoning province, China, in the year of 1989, by 5 university senior professors.
              </p>
              <p>
                For the past 30 years, SRET has remained the industrial leadership with continuous innovation and quality improvement. Today, SRET designs, engineers, manufactures and supplies a total solution for entire mill line that satisfies your variety of application needs.
              </p>
            </div>
            <button className="mt-10 px-8 py-3 border-2 border-green-600 text-green-600 font-bold rounded hover:bg-green-600 hover:text-white transition-all">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
