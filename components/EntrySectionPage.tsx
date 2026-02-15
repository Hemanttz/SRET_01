
import React from 'react';
import { View } from '../App';
import { ChevronLeft, Layers, Zap, Clock } from 'lucide-react';

const EntrySectionPage: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
  return (
    <div className="bg-white pt-24 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <button 
          onClick={() => setView('products')}
          className="flex items-center text-sm font-bold text-gray-500 hover:text-[#00084d] transition-colors mb-8"
        >
          <ChevronLeft size={20} /> Back to Products
        </button>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h1 className="text-5xl font-bold text-[#00084d] mb-6">Entry Section</h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-10">
              The foundation of every high-performance tube mill. SRET's entry section ensures seamless, continuous operation by preparing and feeding the raw steel strip into the production line with maximum precision.
            </p>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex-shrink-0 flex items-center justify-center text-blue-600">
                  <Layers size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Dual-Mandrel Uncoiler</h3>
                  <p className="text-gray-600">Heavy-duty hydraulic expansion and rotation allows for quick coil changes, minimizing downtime.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex-shrink-0 flex items-center justify-center text-blue-600">
                  <Zap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Shear & End Welder</h3>
                  <p className="text-gray-600">Precise hydraulic shearing followed by automated TIG/MAG welding to join coil ends for endless strip feeding.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex-shrink-0 flex items-center justify-center text-blue-600">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Horizontal Accumulator</h3>
                  <p className="text-gray-600">Buffer storage system allowing the mill to run at full speed while coil joining occurs at the entry station.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="sticky top-32 space-y-8">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172720/Slideshow-2_Treated-scaled-1_tzft2x.jpg" alt="Entry Section" className="w-full h-auto" />
              </div>
              <div className="bg-[#00084d] p-8 rounded-2xl text-white">
                <h4 className="text-lg font-bold mb-4 uppercase tracking-widest text-blue-300">Specifications</h4>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between border-b border-white/10 pb-2"><span>Strip Width</span> <span>50mm - 2000mm</span></li>
                  <li className="flex justify-between border-b border-white/10 pb-2"><span>Coil Weight</span> <span>Up to 30 Tons</span></li>
                  <li className="flex justify-between border-b border-white/10 pb-2"><span>Speed</span> <span>Matched to Mill Line</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntrySectionPage;
