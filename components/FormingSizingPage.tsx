
import React from 'react';
import { View } from '../App';
import { ChevronLeft, Target, Cpu, ShieldCheck } from 'lucide-react';

const FormingSizingPage: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
  return (
    <div className="bg-white pt-24 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <button onClick={() => setView('products')} className="flex items-center text-sm font-bold text-gray-500 hover:text-[#00084d] mb-8">
          <ChevronLeft size={20} /> Back to Products
        </button>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h1 className="text-5xl font-bold text-[#00084d] mb-6">Forming & Sizing</h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-10">
              Where engineering meets precision. Our forming sections use sophisticated CAD-designed rolls to transform flat strip into perfectly calibrated tubular profiles.
            </p>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex-shrink-0 flex items-center justify-center text-green-600">
                  <Target size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">W-Style Breakdown</h3>
                  <p className="text-gray-600">Advanced roll stand configuration for heavy-wall tube production and high-tensile materials.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex-shrink-0 flex items-center justify-center text-green-600">
                  <Cpu size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Automated Sizing Control</h3>
                  <p className="text-gray-600">Laser-guided measurement systems ensure external diameter tolerances within industry-leading margins.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex-shrink-0 flex items-center justify-center text-green-600">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Turks Head Straighteners</h3>
                  <p className="text-gray-600">Multi-axis straightening stands to eliminate bow and twist in square and rectangular profiles.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="sticky top-32 space-y-8">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172962/Forming-and-sizing-section-rc98mvk8kp72bz1fa7q4041ri4g8c2jdn2tgb8756o_cjm7nh.jpg" alt="Forming Sizing" className="w-full h-auto" />
              </div>
              <div className="bg-gray-900 p-8 rounded-2xl text-white border-l-8 border-green-500">
                <h4 className="text-lg font-bold mb-4 uppercase tracking-widest text-green-300">Technical Highlights</h4>
                <p className="text-sm text-gray-400 leading-relaxed">SRET uses Cr12MoV or D2 tool steel for all precision rolls, vacuum heat-treated to HRC 60-62 for exceptional wear resistance and longevity.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormingSizingPage;
