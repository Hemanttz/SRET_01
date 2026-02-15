
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <div className="relative h-[40vh] bg-gray-900 flex items-center justify-center overflow-hidden">
        <img 
          src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172720/Slideshow-2_Treated-scaled-1_tzft2x.jpg" 
          alt="About SRET" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">About Us</h1>
          <div className="h-1 w-24 bg-green-500 mx-auto rounded-full"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-[#00084d] mb-8 border-l-4 border-green-600 pl-6">Our Legacy</h2>
            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
              <p>
                Founded in 1989 in Shenyang, Liaoning province, China, SRET began with a visionary mindset from 5 university senior professors. Their goal was to establish an industrial pioneer in China's tube mill machinery manufacturing.
              </p>
              <p>
                Over more than three decades, SRET has evolved from a local manufacturer into a global leader. Our journey has been defined by continuous innovation, rigorous quality standards, and a deep understanding of metallurgical engineering.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-[#00084d] mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To provide the global steel industry with high-precision, reliable, and cost-effective tube mill solutions that empower our customers to build the infrastructure of tomorrow.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-[#00084d] mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To remain at the forefront of pipe-making technology through relentless R&D, ensuring SRET equipment remains synonymous with excellence in over 40 countries worldwide.
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-[#00084d] mb-8 border-l-4 border-green-600 pl-6">Global Footprint</h2>
            <p className="text-gray-700 leading-relaxed text-lg mb-8">
              Today, SRET's reach extends to over 500 customers across 40 countries. We have successfully delivered and installed more than 1,000 sets of tube mill machinery, each tailored to meet specific local and industrial requirements.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold text-green-600 mb-2">35+</p>
                <p className="text-sm text-gray-500 uppercase font-bold">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-green-600 mb-2">40+</p>
                <p className="text-sm text-gray-500 uppercase font-bold">Countries</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-green-600 mb-2">1000+</p>
                <p className="text-sm text-gray-500 uppercase font-bold">Units Sold</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-green-600 mb-2">500+</p>
                <p className="text-sm text-gray-500 uppercase font-bold">Global Clients</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow-2xl">
            <img 
              src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172731/XFJ350F_abfkif.jpg" 
              alt="SRET Innovation" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
