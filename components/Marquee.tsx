import React from 'react';

const Marquee: React.FC = () => {
  const marqueeItems = ['INNOVATION', 'CREATIVITY', 'TECHNOLOGY', 'COMMUNITY', 'ART', 'MUSIC', 'FUTURE', 'WELLNESS'];
  const repeatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div className="bg-yellow-400 text-black py-4 mb-16 border-y-4 border-black -mx-4 overflow-hidden">
      {/* First marquee: scrolls left */}
      <div className="py-2 animate-marquee whitespace-nowrap flex">
        {repeatedItems.map((item, index) => (
          <span key={index} className="text-5xl font-display mx-8">
            {item}
          </span>
        ))}
      </div>
      {/* Second marquee: scrolls right with outlined text */}
      <div className="py-2 animate-marquee-reverse whitespace-nowrap flex">
        {repeatedItems.map((item, index) => (
          <span 
            key={index} 
            className="text-5xl font-display mx-8 text-transparent" 
            style={{ WebkitTextStroke: '2px black' }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;