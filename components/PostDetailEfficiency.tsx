
import React from 'react';
import { View } from '../App';
import { ChevronLeft, Calendar, User, Tag, ArrowRight, Zap, Target, Mail, Phone } from 'lucide-react';

const PostDetailEfficiency: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Hero Header Area */}
      <div className="relative h-[45vh] flex items-center justify-center overflow-hidden bg-gray-900">
        <img 
          src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172962/Forming-and-sizing-section-rc98mvk8kp72bz1fa7q4041ri4g8c2jdn2tgb8756o_cjm7nh.jpg" 
          alt="Efficiency" 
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
            <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md mb-4 border border-blue-500/30">Operational Excellence</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Unlocking Efficiency: Machines Driving Modern Pipe Production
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
                  <span>Feb 9, 2024</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={16} className="text-green-600" />
                  <span>Tech Dept</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag size={16} className="text-green-600" />
                  <span>Production, ROI</span>
                </div>
              </div>

              <article className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                <p className="text-xl text-gray-800 font-medium mb-8 leading-relaxed italic border-l-4 border-blue-500 pl-6 py-2">
                  Efficiency isn't just a goal—it's the primary engine of profitability in the high-volume world of steel fabrication.
                </p>
                
                <h3 className="text-2xl font-bold text-[#00084d] mb-4">Continuous Production Flow</h3>
                <p className="mb-6">
                  ERW tube mill lines represent the pinnacle of high-throughput production. By converting flat-rolled steel into finished tubes in a single continuous process, manufacturers can drastically reduce handling time and material waste.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10">
                  <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                    <Zap className="text-blue-600 mb-3" size={24} />
                    <h4 className="font-bold text-[#00084d] mb-2">Accumulator Buffers</h4>
                    <p className="text-xs">Ensures the mill never stops during coil changes, maintaining 100% runtime during loading phases.</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                    <Target className="text-blue-600 mb-3" size={24} />
                    <h4 className="font-bold text-[#00084d] mb-2">Precision Tooling</h4>
                    <p className="text-xs">calibrated roll profiles reduce vibrational wear and energy loss by up to 15%.</p>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-[#00084d] mb-4">The "One-and-Done" Approach</h3>
                <p className="mb-6">
                  The introduction of CNC cold-milling cut-off units has revolutionized efficiency by providing a burr-free end that requires no secondary finishing. This saves thousands of man-hours per year on large-scale production runs.
                </p>

                <div className="my-10 rounded-xl overflow-hidden shadow-lg border border-gray-100">
                  <img 
                    src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172964/Cut-off-section-1-rc98zm9h7umzpoj4vq01swape5ncod4e256ei9b0u8_islduo.jpg" 
                    alt="Process Illustration" 
                    className="w-full h-auto"
                  />
                  <p className="text-center text-xs text-gray-400 py-3 bg-gray-50">Automated cut-off section maintaining mill momentum.</p>
                </div>

                <p>
                  Choosing a partner like SRET means investing in equipment that is balanced from end-to-end. A mill is only as fast as its slowest component, and our engineering ensures every section is synchronized for maximum output.
                </p>
              </article>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <h3 className="text-xl font-bold text-[#00084d] mb-6">Industrial Insights</h3>
              <div className="space-y-6">
                {[
                  { title: "ERW Technology Guide", view: 'news-erw-tech' },
                  { title: "The 5 Pillars of Manufacturing", view: 'news-guide' }
                ].map((post, i) => (
                  <button 
                    key={i} 
                    onClick={() => setView(post.view as View)}
                    className="group flex flex-col items-start text-left"
                  >
                    <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1">Related Article</span>
                    <span className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors leading-tight">{post.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#00084d] rounded-2xl shadow-lg p-8 text-white relative overflow-hidden">
              <div className="absolute bottom-0 left-0 p-4 opacity-5">
                <Target size={120} />
              </div>
              <h3 className="text-xl font-bold mb-4 relative z-10">Free Audit</h3>
              <p className="text-blue-200 text-sm mb-6 relative z-10">Our engineers can analyze your current production line for efficiency bottlenecks.</p>
              <button 
                onClick={() => setView('contact')}
                className="w-full py-4 bg-white text-[#00084d] rounded-xl font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
              >
                Schedule Analysis <ArrowRight size={18} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PostDetailEfficiency;
