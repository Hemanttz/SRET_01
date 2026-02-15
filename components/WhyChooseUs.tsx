
import React from 'react';
import { ShieldCheck, Target, Globe, Settings, Users, Briefcase, Award, Zap } from 'lucide-react';

const FeatureItem: React.FC<{ icon: React.ReactNode; title: string }> = ({ icon, title }) => (
  <div className="flex flex-col items-center text-center group">
    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-green-600 group-hover:scale-110">
      <div className="text-white">{icon}</div>
    </div>
    <h4 className="text-sm font-semibold text-gray-100 max-w-[200px] leading-snug">{title}</h4>
  </div>
);

const WhyChooseUs: React.FC = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-gray-900">
      {/* Background Pattern/Overlay */}
      <div className="absolute inset-0 opacity-10">
        <img src="https://picsum.photos/id/160/1920/1080" alt="Factory Background" className="w-full h-full object-cover filter grayscale" />
      </div>

      <div className="relative container mx-auto px-4">
        <h2 className="text-3xl font-bold text-white text-center mb-20 relative inline-block left-1/2 -translate-x-1/2 after:content-[''] after:absolute after:-bottom-4 after:left-1/4 after:right-1/4 after:h-1 after:bg-green-500">
          Why Choose Us
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-16 gap-x-8">
          <FeatureItem 
            icon={<Award size={32} />} 
            title="Industrial Leader Of Tube Mill Machinery Manufacturing In China" 
          />
          <FeatureItem 
            icon={<Target size={32} />} 
            title="In-Depth Knowledges Of The Latest Tube & Pipe Making Technologies" 
          />
          <FeatureItem 
            icon={<Briefcase size={32} />} 
            title="Over 35 Years Engineering Experience In ERW Tube Mill Machinery" 
          />
          <FeatureItem 
            icon={<Settings size={32} />} 
            title="Upmost Flexibility To Tailor Our Solutions To Meet The Customer's Needs" 
          />
          <FeatureItem 
            icon={<Zap size={32} />} 
            title="Commitment To The Cost-Optimal Full Range Of Postsale Services" 
          />
          <FeatureItem 
            icon={<Globe size={32} />} 
            title="Worldwide Success References Across Over 40 Countries" 
          />
          <FeatureItem 
            icon={<Users size={32} />} 
            title="Dedicated Project Management For Customized Solutions Of Entire Tube Mill Integration" 
          />
          <FeatureItem 
            icon={<ShieldCheck size={32} />} 
            title="Always Uphold The Highest Standards Of Integrity" 
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
