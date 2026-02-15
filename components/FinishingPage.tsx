
import React from 'react';
import { View } from '../App';
import { ChevronLeft, BarChart, HardDrive, Package } from 'lucide-react';

const FinishingPage: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
  return (
    <div className="bg-white pt-24 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <button onClick={() => setView('products')} className="flex items-center text-sm font-bold text-gray-500 hover:text-[#00084d] mb-8">
          <ChevronLeft size={20} /> Back to Products
        </button>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h1 className="text-5xl font-bold text-[#00084d] mb-6">Finishing Section</h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-10">
              The final steps to ensure market readiness. SRET finishing equipment performs critical quality checks and prepares the finished product for distribution.
            </p>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-purple-50 rounded-lg flex-shrink-0 flex items-center justify-center text-purple-600">
                  <BarChart size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Hydrostatic Testing</h3>
                  <p className="text-gray-600">High-pressure leak testing stations to verify structural integrity of the tube seam.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-purple-50 rounded-lg flex-shrink-0 flex items-center justify-center text-purple-600">
                  <HardDrive size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">End Facing & Chamfering</h3>
                  <p className="text-gray-600">Dual-head machines to provide precise, square-cut ends and weld-ready bevels.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-purple-50 rounded-lg flex-shrink-0 flex items-center justify-center text-purple-600">
                  <Package size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Automatic Stacking</h3>
                  <p className="text-gray-600">Magnetic or mechanical bundle stacking systems for round and rectangular pipes.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="sticky top-32 space-y-8">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771176524/04a0921b-a9af-4612-bf11-c138bd076b25.png" alt="Finishing Section" className="w-full h-auto" />
              </div>
              <div className="bg-purple-900 p-8 rounded-2xl text-white">
                <h4 className="text-lg font-bold mb-4 uppercase tracking-widest text-purple-300">Quality Compliance</h4>
                <p className="text-sm opacity-80 italic">"Our finishing equipment ensures every pipe meets API-5L, ASTM-A53, and GB/T-3091 global standards."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinishingPage;
