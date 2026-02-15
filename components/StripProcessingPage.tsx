
import React from 'react';
import { View } from '../App';
import { ChevronLeft, Grid, Maximize2, MoveVertical } from 'lucide-react';

const StripProcessingPage: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
  return (
    <div className="bg-white pt-24 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <button onClick={() => setView('products')} className="flex items-center text-sm font-bold text-gray-500 hover:text-[#00084d] mb-8">
          <ChevronLeft size={20} /> Back to Products
        </button>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h1 className="text-5xl font-bold text-[#00084d] mb-6">Strip Processing</h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-10">
              Beyond tube mills, SRET provides high-capacity coil processing solutions including slitting lines and cut-to-length systems for diverse industrial needs.
            </p>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex-shrink-0 flex items-center justify-center text-blue-600">
                  <Grid size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">High-Precision Slitting</h3>
                  <p className="text-gray-600">Designed for precise longitudinal cutting of steel coils with minimal burr and high width accuracy.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex-shrink-0 flex items-center justify-center text-blue-600">
                  <Maximize2 size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Cut-to-Length Lines</h3>
                  <p className="text-gray-600">High-speed leveling and shearing systems that transform coils into perfectly flat sheets.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex-shrink-0 flex items-center justify-center text-blue-600">
                  <MoveVertical size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Leveling & Tensioning</h3>
                  <p className="text-gray-600">Advanced 4-high or 6-high leveling machines to ensure strip flatness for automotive-grade applications.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="sticky top-32 space-y-8">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172963/Strip-processing-line-rc995b6alqfi0o9hn6kpwgl6w5ldadpvibe94kv75s_qeya6i.jpg" alt="Strip Processing" className="w-full h-auto" />
              </div>
              <div className="bg-gray-800 p-8 rounded-2xl text-white border-t-4 border-blue-500">
                <h4 className="text-lg font-bold mb-4 uppercase tracking-widest text-blue-300">Material Capability</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>• Cold Rolled Steel (CR)</li>
                  <li>• Hot Rolled Steel (HR)</li>
                  <li>• Galvanized Steel (GI)</li>
                  <li>• Stainless Steel (SS)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StripProcessingPage;
