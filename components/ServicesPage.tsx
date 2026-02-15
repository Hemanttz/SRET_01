
import React from 'react';
// Fixed: Removed 'Tool' which does not exist in lucide-react and was unused
import { Settings, Users, Shield, Cpu, Zap } from 'lucide-react';

const ServicesPage: React.FC = () => {
  const services = [
    { icon: <Settings />, title: "Custom Engineering", desc: "Tailored mill configurations to meet specific factory layouts and material requirements." },
    { icon: <Cpu />, title: "Automation Upgrades", desc: "Modernizing existing production lines with state-of-the-art CNC and PLC control systems." },
    { icon: <Users />, title: "Technical Training", desc: "Comprehensive on-site operator training to ensure peak efficiency and safety." },
    { icon: <Zap />, title: "Installation & Commissioning", desc: "Expert SRET engineers oversee the entire setup process, from foundation to final testing." },
    { icon: <Shield />, title: "Quality Verification", desc: "Rigorous testing protocols for every component before it leaves our manufacturing center." }
  ];

  return (
    <div className="bg-white">
      <div className="relative h-[45vh] bg-[#00084d] flex items-center justify-center overflow-hidden">
        <img 
          src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172729/fl32n_l0vlrb.jpg" 
          alt="SRET Services" 
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Technical Services</h1>
          <p className="text-white/80 text-xl">Beyond machinery: Partnership for industrial excellence.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Comprehensive Support Lifecycle</h2>
          <p className="text-gray-600 text-center text-lg leading-relaxed">
            At SRET, we understand that industrial machinery is a generational investment. Our services are designed to maximize uptime, optimize output quality, and extend the functional life of your tube mill lines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="p-10 border border-gray-100 rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-blue-50 rounded-lg flex items-center justify-center text-[#00084d] mb-6 group-hover:bg-[#00084d] group-hover:text-white transition-colors">
                {/* Fixed: Use any to allow size prop on cloned element */}
                {React.cloneElement(service.icon as React.ReactElement<any>, { size: 32 })}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
