
import React from 'react';
import { View } from '../App';
import { ChevronLeft, Zap, Thermometer, Activity } from 'lucide-react';

const WeldingPage: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
  return (
    <div className="bg-white pt-24 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <button onClick={() => setView('products')} className="flex items-center text-sm font-bold text-gray-500 hover:text-[#00084d] mb-8">
          <ChevronLeft size={20} /> Back to Products
        </button>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h1 className="text-5xl font-bold text-[#00084d] mb-6">Welding Section</h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-10">
              The heart of the ERW process. SRET integrates the latest Solid-State High Frequency (HF) induction welding technology to ensure absolute seam integrity and structural strength.
            </p>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-orange-50 rounded-lg flex-shrink-0 flex items-center justify-center text-orange-600">
                  <Zap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">HF Induction Heating</h3>
                  <p className="text-gray-600">Focused energy delivery at the tube edges ensures a narrow heat-affected zone (HAZ) and superior weld quality.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-orange-50 rounded-lg flex-shrink-0 flex items-center justify-center text-orange-600">
                  <Thermometer size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Automated Scarfing</h3>
                  <p className="text-gray-600">Precision ID and OD bead removers ensure a smooth finish both inside and outside the welded pipe.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-orange-50 rounded-lg flex-shrink-0 flex items-center justify-center text-orange-600">
                  <Activity size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Seam Annealing</h3>
                  <p className="text-gray-600">Post-weld heat treatment stations to restore the metallurgical properties of the weld area.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="sticky top-32 space-y-8">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172963/Welding-section-rc98r8jaa15y6upetlkt2ifqpgyj1iujwnrjgfqebk_mreivr.jpg" alt="Welding Section" className="w-full h-auto" />
              </div>
              <div className="bg-orange-600 p-8 rounded-2xl text-white shadow-xl">
                <h4 className="text-lg font-bold mb-4 uppercase tracking-widest text-white/80">HF Welding Capacity</h4>
                <p className="text-3xl font-bold mb-2">200kW - 1200kW</p>
                <p className="text-sm opacity-80">Variable power configurations tailored to material thickness and mill speed requirements.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeldingPage;
