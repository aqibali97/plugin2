
import React from 'react';

const LOGOS = [
  { src: "https://nutritionlabelpro.com/wp-content/uploads/2024/05/magnolia-bakery.24033f65ee0248a40cd3.png", alt: "Magnolia Bakery", width: "136" },
  { src: "https://nutritionlabelpro.com/wp-content/uploads/2024/05/lesser-evil.433852832e863e51929a.png", alt: "Lesser Evil", width: "180" },
  { src: "https://nutritionlabelpro.com/wp-content/uploads/2024/05/union-kitchen.df4a0cd500289190c04b.png", alt: "Union Kitchen", width: "200" },
  { src: "https://nutritionlabelpro.com/wp-content/uploads/2024/05/harney-tea.95687e1526fcd04edcd5.png", alt: "Harney Tea", width: "150" },
  { src: "https://nutritionlabelpro.com/wp-content/uploads/2024/05/yellowbird.61d9743e89c0d28636a9.png", alt: "Yellowbird", width: "160" }
];

export const TrustedBy: React.FC = () => {
  return (
    <div className="w-full bg-white pt-16 pb-8">
      {/* Heading Container */}
      <div className="max-w-[1720px] mx-auto px-6 lg:px-12 mb-10">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-slate-800 leading-tight">
          Trusted by thousands of food businesses for over a decade
        </h2>
      </div>

      {/* Logo Grid Container */}
      <div className="max-w-[1720px] mx-auto px-6 lg:px-12">
        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 lg:gap-24 py-8">
          {LOGOS.map((logo, i) => (
            <div key={i} className="flex-shrink-0 transition-all duration-300 hover:scale-110">
              <img 
                loading="lazy" 
                src={logo.src} 
                alt={logo.alt} 
                style={{ width: `${logo.width}px` }}
                className="h-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
