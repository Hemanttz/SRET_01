
import React from 'react';
import { View } from '../App';
import { ChevronLeft, Calendar, User, Tag, ArrowRight, Phone, Mail, Package } from 'lucide-react';

const PostDetailERW: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Hero Header Area */}
      <div className="relative h-[45vh] flex items-center justify-center overflow-hidden bg-gray-900">
        <img 
          src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172963/Welding-section-rc98r8jaa15y6upetlkt2ifqpgyj1iujwnrjgfqebk_mreivr.jpg" 
          alt="ERW Technology" 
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
            <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md mb-4 border border-green-500/30">Innovation & Tech</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Understanding ERW Tube Mill Technology For Modern Manufacturing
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
                  <span>Feb 12, 2024</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={16} className="text-green-600" />
                  <span>SRET Editorial</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag size={16} className="text-green-600" />
                  <span>Tube Mill, ERW</span>
                </div>
              </div>

              <article className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                <p className="text-xl text-gray-800 font-medium mb-8 leading-relaxed italic border-l-4 border-green-500 pl-6 py-2">
                  The ERW (Electric Resistance Welded) tube mill is the cornerstone of the steel pipe industry. In an era of rapid industrialization, understanding this technology is vital for competitive manufacturing.
                </p>
                
                <h3 className="text-2xl font-bold text-[#00084d] mb-4">Industrial Evolution</h3>
                <p className="mb-6">
                  Traditional manufacturing methods often struggled with consistency and speed. ERW technology changed the landscape by allowing for continuous production of high-quality longitudinal seams. In modern manufacturing, the integration of automation and precision roll-forming ensures that every millimeter of the tube meets stringent industrial standards.
                </p>

                <h3 className="text-2xl font-bold text-[#00084d] mb-4">The Mechanics of High Frequency</h3>
                <p className="mb-6">
                  At its core, ERW technology relies on high-frequency electric currents to generate localized heat at the edges of a formed strip. As these edges reach forge temperatures, they are squeezed together by precision-engineered pressure rolls. This results in a solid-state weld that is as strong as the parent material itself.
                </p>

                <div className="my-10 rounded-xl overflow-hidden shadow-lg">
                  <img 
                    src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172962/Forming-and-sizing-section-rc98mvk8kp72bz1fa7q4041ri4g8c2jdn2tgb8756o_cjm7nh.jpg" 
                    alt="Process Illustration" 
                    className="w-full h-auto"
                  />
                  <p className="text-center text-xs text-gray-400 py-3 bg-gray-50">Calibrated roll stands ensuring precision forming.</p>
                </div>

                <p className="mb-6">
                  Modern SRET mills utilize solid-state HF welders that offer 90%+ energy efficiency compared to older vacuum tube technologies. This not only reduces operating costs but provides a significantly more stable weld seam.
                </p>
                
                <div className="bg-blue-50 p-8 rounded-xl border border-blue-100 mb-8">
                  <h4 className="font-bold text-[#00084d] mb-3">Technical Impact</h4>
                  <p className="text-sm">CNC-integrated mill lines have improved output consistency by over 40% in the last decade, allowing for tighter tolerances required by automotive and aerospace sectors.</p>
                </div>

                <p>
                  As we move further into the era of Industry 4.0, ERW mills are becoming "smarter." Real-time sensor data allows operators to monitor weld heat, mill speed, and dimensional accuracy instantly.
                </p>
              </article>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-1 space-y-8">
            {/* Related Products Widget */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <h3 className="text-xl font-bold text-[#00084d] mb-6 flex items-center gap-2">
                <Package className="text-green-600" size={20} /> Related Equipment
              </h3>
              <div className="space-y-4">
                {[
                  { name: "Entry Section", view: 'entry-section' },
                  { name: "Welding Section", view: 'welding' },
                  { name: "Sizing Section", view: 'forming-sizing' }
                ].map((item, i) => (
                  <button 
                    key={i} 
                    onClick={() => setView(item.view as View)}
                    className="w-full text-left p-4 rounded-xl bg-gray-50 hover:bg-green-50 hover:text-green-700 transition-all border border-transparent hover:border-green-100 group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">{item.name}</span>
                      <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Contact Widget */}
            <div className="bg-[#00084d] rounded-2xl shadow-lg p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Phone size={80} />
              </div>
              <h3 className="text-xl font-bold mb-4 relative z-10">Quick Inquiry</h3>
              <p className="text-blue-200 text-sm mb-6 relative z-10">Need technical specifications? Contact our engineering team directly.</p>
              <div className="space-y-4 relative z-10">
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-green-400" />
                  <span className="text-sm font-medium">+86 187 0408 4761</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-green-400" />
                  <span className="text-sm font-medium">tech@sret.com</span>
                </div>
              </div>
              <button 
                onClick={() => setView('contact')}
                className="w-full mt-8 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold transition-all shadow-lg shadow-green-900/40"
              >
                Request a Quote
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PostDetailERW;
