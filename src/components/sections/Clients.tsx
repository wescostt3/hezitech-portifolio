import React from 'react';
import { content } from '../../data/content';
import { useCursor } from '../../context/CursorContext';

export const Clients: React.FC = () => {
  const { setCursorType } = useCursor();

  const pressLogos = [
    { name: "The New York Times", src: "/assets/images/NYT.png" },
    { name: "Forbes", src: "/assets/images/Forbes.png" },
    { name: "Wall Street Journal", src: "/assets/images/Wall_Street_Journal.png" },
    { name: "Business Insider", src: "/assets/images/Business_Insider.png" },
    { name: "Ad Age", src: "/assets/images/Ad_Age.png" },
    { name: "Campaign", src: "/assets/images/Campaign.png" },
    { name: "Digiday", src: "/assets/images/Digiday.png" },
    { name: "Crain's", src: "/assets/images/Crains.png" },
    { name: "Entrepreneur", src: "/assets/images/Entrepreneur.png" },
  ];

  const clientLogos = [
    { name: "Amobee", src: "/assets/images/Amobee.png" },
    { name: "AlphaSense", src: "/assets/images/Alpha_Sense.png" },
    { name: "Caden", src: "/assets/images/Caden.png" },
    { name: "Magnite", src: "/assets/images/Magnite.png" },
    { name: "Contract Book", src: "/assets/images/Contract_Book.png" },
    { name: "Known", src: "/assets/images/Known.png" },
    { name: "Dentsu", src: "/assets/images/Dentsu.png" },
    { name: "HyperScience", src: "/assets/images/HyperScience.png" },
    { name: "Relativity", src: "/assets/images/Relativity.png" },
    { name: "Quantum Delta", src: "/assets/images/Quantum_Delta.png" },
    { name: "S4 Capital", src: "/assets/images/S4S.png" },
    { name: "Nehemiah", src: "/assets/images/Nehemiah.png" },
    { name: "Netherlands", src: "/assets/images/Netherlands.png" },
    { name: "Thingtesting", src: "/assets/images/Thing_Testing.png" },
    { name: "WaitWhat", src: "/assets/images/Wait_What.png" },
  ];

  // Double the lists to make scrolling seamless
  const duplicatedPress = [...pressLogos, ...pressLogos, ...pressLogos];
  const duplicatedClients = [...clientLogos, ...clientLogos, ...clientLogos];

  return (
    <section 
      id="work"
      className="relative w-full py-24 md:py-32 overflow-hidden z-10 bg-transparent"
      onMouseEnter={() => setCursorType('default')}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <h2 className="text-[2.2rem] md:text-[2.8rem] font-poppins font-bold uppercase tracking-wider text-[#6F879C]/40 mb-4 select-none">
          {content.clients.title}
        </h2>
        <div className="w-16 h-[1px] bg-secondary/20"></div>
      </div>

      {/* Ticker 1: Clients (Scroll Left) */}
      <div className="relative w-full overflow-hidden flex py-6 border-y border-[#6F879C]/10 select-none">
        <div className="flex gap-16 md:gap-24 animate-[scrollLeft_45s_linear_infinite] whitespace-nowrap min-w-full">
          {duplicatedClients.map((logo, idx) => (
            <div 
              key={`client-${idx}`} 
              className="flex items-center justify-center h-12 w-36 shrink-0 transition-all duration-300 filter grayscale brightness-50 opacity-60 hover:grayscale-0 hover:brightness-100 hover:opacity-100"
            >
              <img 
                src={logo.src} 
                alt={logo.name} 
                className="max-h-full max-w-full object-contain"
                onError={(e) => {
                  // Fallback if image doesn't load
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Featured In Title */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-24 mb-16">
        <h2 className="text-[2.2rem] md:text-[2.8rem] font-poppins font-bold uppercase tracking-wider text-[#6F879C]/40 mb-4 select-none">
          {content.clients.featuredIn}
        </h2>
        <div className="w-16 h-[1px] bg-secondary/20"></div>
      </div>

      {/* Ticker 2: Press (Scroll Right) */}
      <div className="relative w-full overflow-hidden flex py-6 border-y border-[#6F879C]/10 select-none">
        <div className="flex gap-16 md:gap-24 animate-[scrollRight_35s_linear_infinite] whitespace-nowrap min-w-full">
          {duplicatedPress.map((logo, idx) => (
            <div 
              key={`press-${idx}`} 
              className="flex items-center justify-center h-10 w-36 shrink-0 transition-all duration-300 filter grayscale brightness-50 opacity-60 hover:grayscale-0 hover:brightness-100 hover:opacity-100"
            >
              <img 
                src={logo.src} 
                alt={logo.name} 
                className="max-h-full max-w-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Inline styles for scrolling animation to keep it self-contained */}
      <style>{`
        @keyframes scrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33333%); }
        }
        @keyframes scrollRight {
          0% { transform: translateX(-33.33333%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};
