
import React from 'react';
import { View } from '../App';

interface ProductsPageProps {
  setView: (view: View) => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ setView }) => {
  const productCategories = [
    {
      title: "ERW Tube Mill Line",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172731/XFJ350F_abfkif.jpg",
      items: [
        { name: "Entry Section", desc: "Includes uncoiler, flattener, and shear end welder for continuous operation.", view: 'entry-section' as View },
        { name: "Forming & Sizing Section", desc: "Precision rolls for shaping cold-rolled strips into round or square profiles.", view: 'forming-sizing' as View },
        { name: "H.F. Welding Section", desc: "Solid-state high-frequency welding for longitudinal pipe seams.", view: 'welding' as View },
        { name: "Cut-off Section", desc: "CNC milling or friction saw for high-speed online pipe cutting.", view: 'cut-off' as View },
        { name: "Finishing Section", desc: "End facing, straightening, and testing for quality assurance.", view: 'finishing' as View }
      ]
    },
    {
      title: "Strip Processing Line",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172963/Strip-processing-line-rc995b6alqfi0o9hn6kpwgl6w5ldadpvibe94kv75s_qeya6i.jpg",
      items: [
        { name: "Slitting Line", desc: "Designed for high-precision longitudinal slitting of steel coils.", view: 'strip-processing' as View },
        { name: "Cut-to-Length Line", desc: "High-speed leveling and shearing for sheet metal production.", view: 'strip-processing' as View }
      ]
    }
  ];

  return (
    <div className="bg-white">
      <div className="relative h-[45vh] bg-gray-900 flex items-center justify-center overflow-hidden">
        <img 
          src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771172731/XFJ350F_abfkif.jpg" 
          alt="SRET Products" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Our Products</h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto">World-class machinery for global tube and pipe manufacturing.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        {productCategories.map((category, idx) => (
          <div key={idx} className="mb-24 last:mb-0">
            <div className="flex flex-col lg:flex-row gap-12 items-start">
              <div className="lg:w-1/3">
                <h2 className="text-4xl font-bold text-[#00084d] mb-6">{category.title}</h2>
                <div className="w-20 h-1.5 bg-green-500 mb-8 rounded-full"></div>
                <div className="rounded-lg overflow-hidden shadow-xl border border-gray-100">
                  <img src={category.image} alt={category.title} className="w-full h-auto" />
                </div>
              </div>
              <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                {category.items.map((item, i) => (
                  <div 
                    key={i} 
                    onClick={() => setView(item.view)}
                    className="p-8 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-200 cursor-pointer group"
                  >
                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">{item.name}</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">{item.desc}</p>
                    <span className="text-xs font-bold text-[#00084d] uppercase tracking-widest">Learn More →</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
