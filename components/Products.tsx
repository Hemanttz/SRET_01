
import React from 'react';
import { View } from '../App';

interface ProductItemProps {
  image: string;
  title: string;
  description: string;
  onClick: () => void;
}

const ProductItem: React.FC<ProductItemProps> = ({ image, title, description, onClick }) => (
  <div className="group cursor-pointer" onClick={onClick}>
    <div className="overflow-hidden mb-4 rounded-sm border border-gray-100 shadow-sm transition-all hover:shadow-xl">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105" 
      />
    </div>
    <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">{title}</h4>
    <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
      {description}
    </p>
    <button className="mt-4 text-xs font-bold text-[#00084d] uppercase tracking-widest group-hover:text-green-600">
      View Details →
    </button>
  </div>
);

interface ProductsProps {
  setView: (view: View) => void;
}

const Products: React.FC<ProductsProps> = ({ setView }) => {
  const products: { title: string; image: string; description: string; view: View }[] = [
    {
      title: "Entry Section",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172720/Slideshow-2_Treated-scaled-1_tzft2x.jpg",
      description: "SRET can provide all equipment for the entry section, including uncoiler, flattener, shear end welder and horizontal spiral accumulator.",
      view: 'entry-section'
    },
    {
      title: "Forming & Sizing Section",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172962/Forming-and-sizing-section-rc98mvk8kp72bz1fa7q4041ri4g8c2jdn2tgb8756o_cjm7nh.jpg",
      description: "Uses a series of precision rolls to gradually bend the steel strip into a specified cross-sectional shape (e.g., round, square, rectangular).",
      view: 'forming-sizing'
    },
    {
      title: "Welding Section",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172963/Welding-section-rc98r8jaa15y6upetlkt2ifqpgyj1iujwnrjgfqebk_mreivr.jpg",
      description: "High Frequency (H.F.) welding is a technique used to longitudinally weld the seam, where the edges are being squeezed together.",
      view: 'welding'
    },
    {
      title: "Cut Off Section",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172964/Cut-off-section-1-rc98zm9h7umzpoj4vq01swape5ncod4e256ei9b0u8_islduo.jpg",
      description: "CNC cut off is a new-generation high-tech equipment on ERW tube mill line. It's able to cut on line in form of milling the medium and large tube.",
      view: 'cut-off'
    },
    {
      title: "Finishing Section",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771176524/04a0921b-a9af-4612-bf11-c138bd076b25.png",
      description: "In order to meet the needs of customers, SRET provides Straightener, End Facing Machine, Hydrostatic Tester and Automatic Stacking.",
      view: 'finishing'
    },
    {
      title: "Strip Processing Line",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172963/Strip-processing-line-rc995b6alqfi0o9hn6kpwgl6w5ldadpvibe94kv75s_qeya6i.jpg",
      description: "Strip Processing Line include slitting line and cut-to-length line, slitting line is designed and manufactured to cut an entry raw coil.",
      view: 'strip-processing'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Browse Our Products</h2>
          <p className="text-sm text-gray-500 leading-relaxed uppercase tracking-wider mb-4">
            What Does ERW Tube Mill Line Mean?
          </p>
          <p className="text-gray-600 leading-relaxed">
            ERW (Electric Resistance Welded) tube mill line is a continuous production system that manufactures welded steel pipes/tubes by forming and longitudinally welding coiled steel strips through high-frequency electric resistance welding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((p, idx) => (
            <ProductItem key={idx} {...p} onClick={() => setView(p.view)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
