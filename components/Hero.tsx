
import React, { useState, useEffect } from 'react';

const slides = [
  {
    image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172699/fl31_vxyw1a.jpg",
    title: "Service",
    subtitle: "Full range of service for complete customer satisfaction"
  },
  {
    image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172729/fl32n_l0vlrb.jpg",
    title: "Innovation",
    subtitle: "Leading the industrial pioneer of tube mill machinery manufacturing"
  },
  {
    image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172720/Slideshow-2_Treated-scaled-1_tzft2x.jpg",
    title: "Quality",
    subtitle: "High precision engineering for global pipe making needs"
  },
  {
    image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172731/XFJ350F_abfkif.jpg",
    title: "Reliability",
    subtitle: "Over 35 years of excellence in industrial manufacturing"
  }
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85vh] w-full overflow-hidden bg-gray-900">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Dark Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
          
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          
          {/* Content Overlays */}
          <div className="absolute bottom-20 left-10 md:left-20 z-20 text-white max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg tracking-tight">
              {slide.title}
            </h1>
            <p className="text-lg md:text-xl font-medium opacity-90 drop-shadow-md">
              {slide.subtitle}
            </p>
          </div>
        </div>
      ))}

      {/* Navigation Dots (Bottom Right) */}
      <div className="absolute bottom-10 right-10 md:right-20 z-30 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current 
                ? 'bg-white scale-125 w-8' 
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
