
import React from 'react';
import { View } from '../App';
import { ChevronLeft, Calendar, User, Tag, ArrowRight, CheckCircle2, Phone, Globe } from 'lucide-react';

const PostDetailGuide: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Hero Header Area */}
      <div className="relative h-[45vh] flex items-center justify-center overflow-hidden bg-gray-900">
        <img 
          src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172720/Slideshow-2_Treated-scaled-1_tzft2x.jpg" 
          alt="Manufacturing Guide" 
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
        
        <div className="relative z-10 container mx-auto px-4 max-w-7xl">
          <button 
            onClick={() => setView('home')}
            className="inline-flex items-center text-sm font-bold text-white/70 hover:text-green-400 transition-colors mb-6 uppercase tracking-widest"
          >
            <ChevronLeft size={18} className="mr-1" /> Back to Home
          </button>
          <div className="max-w-4xl">
            <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md mb-4 border border-green-500/30">Industry Handbook</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              The Complete Guide To High-Efficiency Steel Tube Manufacturing
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="container mx-auto px-4 -mt-12 relative z-20 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Article Column */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8 md:p-12 border border-gray-100">
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 mb-10 pb-8 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-green-600" />
                  <span>Feb 5, 2024</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={16} className="text-green-600" />
                  <span>Engineering Team</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag size={16} className="text-green-600" />
                  <span>Guide, Manufacturing</span>
                </div>
              </div>

              <article className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                <p className="text-xl text-gray-800 font-medium mb-10 leading-relaxed italic border-l-4 border-green-500 pl-6 py-2 bg-gray-50 rounded-r-xl">
                  Understanding the lifecycle of a steel tube from raw coil to finished structural component is essential for any plant manager or procurement specialist.
                </p>
                
                <h3 className="text-2xl font-bold text-[#00084d] mb-6">The 5 Pillars of Manufacturing Excellence</h3>
                
                <div className="space-y-6 mb-12">
                  {[
                    { title: "01. Entry Section", desc: "Uncoiling and leveling the raw strip to ensure it's perfectly flat before forming." },
                    { title: "02. Forming Section", desc: "Cold-rolling the strip through a sequence of calibrated roll stands to create the circular profile." },
                    { title: "03. Welding Section", desc: "Using high-frequency induction to create a seamless, high-strength bond." },
                    { title: "04. Sizing Section", desc: "Perfectly calibrating the outer diameter (OD) and wall thickness." },
                    { title: "05. Cut-off & Finishing", desc: "Precisely cutting to length and performing high-pressure quality tests." }
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4 p-6 bg-gray-50 rounded-xl border border-gray-100">
                      <CheckCircle2 className="text-green-600 mt-1 flex-shrink-0" size={20} />
                      <div>
                        <h4 className="font-bold text-[#00084d] mb-1">{step.title}</h4>
                        <p className="text-sm">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p>
                  SRET's 35+ years of experience ensures that our equipment doesn't just work—it excels in the most demanding industrial environments. We support our customers from foundation design to final operator training.
                </p>
              </article>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <h3 className="text-xl font-bold text-[#00084d] mb-6 flex items-center gap-2">
                <Globe className="text-blue-600" size={20} /> Global Success
              </h3>
              <div className="space-y-6">
                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-extrabold text-green-600 mb-1">1000+</p>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Units Installed</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-extrabold text-green-600 mb-1">40+</p>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Countries Reach</p>
                </div>
              </div>
            </div>

            <div className="bg-[#00084d] rounded-2xl shadow-lg p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Request Specs</h3>
              <p className="text-blue-200 text-sm mb-6">Download our latest technical brochures and specification sheets for the 2024 mill lines.</p>
              <button 
                onClick={() => setView('contact')}
                className="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold transition-all shadow-lg shadow-green-900/40 flex items-center justify-center gap-2"
              >
                Download Catalog <ArrowRight size={18} />
              </button>
              <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-3">
                <Phone size={18} className="text-green-400" />
                <span className="text-sm font-medium">8618704084761</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PostDetailGuide;
