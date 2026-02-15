
import React from 'react';
import { View } from '../App';
import { ChevronLeft, Scissors, PlayCircle, Minimize } from 'lucide-react';

const CutOffPage: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
  return (
    <div className="bg-white pt-24 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <button onClick={() => setView('products')} className="flex items-center text-sm font-bold text-gray-500 hover:text-[#00084d] mb-8">
          <ChevronLeft size={20} /> Back to Products
        </button>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h1 className="text-5xl font-bold text-[#00084d] mb-6">Cut-off Section</h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-10">
              High-speed precision cutting without stopping the mill. SRET offers both friction saw and CNC cold-milling cut-off units to meet various surface finish requirements.
            </p>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-red-50 rounded-lg flex-shrink-0 flex items-center justify-center text-red-600">
                  <Scissors size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">CNC Cold Milling</h3>
                  <p className="text-gray-600">Provides a high-quality burr-free finish suitable for automotive and high-precision applications.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-red-50 rounded-lg flex-shrink-0 flex items-center justify-center text-red-600">
                  <PlayCircle size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Friction Fly-Saw</h3>
                  <p className="text-gray-600">Cost-effective, high-speed solution for construction and general-purpose structural pipes.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-red-50 rounded-lg flex-shrink-0 flex items-center justify-center text-red-600">
                  <Minimize size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Siemens Simotion Control</h3>
                  <p className="text-gray-600">State-of-the-art servo tracking ensures length accuracy within ±2mm at speeds up to 150m/min.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="sticky top-32 space-y-8">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172964/Cut-off-section-1-rc98zm9h7umzpoj4vq01swape5ncod4e256ei9b0u8_islduo.jpg" alt="Cut Off Section" className="w-full h-auto" />
              </div>
              <div className="bg-gray-100 p-8 rounded-2xl border border-gray-200">
                <h4 className="text-lg font-bold mb-4 text-[#00084d] uppercase tracking-widest">Accuracy & Speed</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded shadow-sm">
                    <p className="text-xs text-gray-400">Max Speed</p>
                    <p className="text-xl font-bold">180 m/min</p>
                  </div>
                  <div className="bg-white p-4 rounded shadow-sm">
                    <p className="text-xs text-gray-400">Length Tolerance</p>
                    <p className="text-xl font-bold">±1.0 mm</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CutOffPage;
