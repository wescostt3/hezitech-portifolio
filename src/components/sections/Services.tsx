import React, { useState } from 'react';
import { useCursor } from '../../context/CursorContext';
import { content } from '../../data/content';

export const Services: React.FC = () => {
  const { setCursorType } = useCursor();
  
  // Track open states for each accordion. First item is open by default.
  const [openIndexes, setOpenIndexes] = useState<{ [key: number]: boolean }>({
    0: true,
    1: false,
    2: false
  });

  const toggleAccordion = (index: number) => {
    setOpenIndexes(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const icons = [
    // Icon 1 (Strategy)
    <svg key="icon-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11 17" aria-hidden="true" focusable="false" className="w-[11px] h-[17px] mr-4 text-primary">
      <rect width="5" height="5" rx="1" fill="currentColor"></rect>
      <rect x="6" width="5" height="5" rx="1" fill="currentColor"></rect>
      <rect x="6" y="6" width="5" height="5" rx="1" fill="currentColor"></rect>
      <rect x="6" y="12" width="5" height="5" rx="1" fill="currentColor"></rect>
    </svg>,
    // Icon 2 (Communications)
    <svg key="icon-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11 17" aria-hidden="true" focusable="false" className="w-[11px] h-[17px] mr-4 text-primary">
      <rect y="6" width="5" height="5" rx="1" fill="currentColor"></rect>
      <rect x="6" y="6" width="5" height="5" rx="1" fill="currentColor"></rect>
      <rect x="6" width="5" height="5" rx="1" fill="currentColor"></rect>
      <rect y="12" width="5" height="5" rx="1" fill="currentColor"></rect>
    </svg>,
    // Icon 3 (Creative)
    <svg key="icon-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11 11" aria-hidden="true" focusable="false" className="w-[11px] h-[11px] mr-4 text-primary">
      <rect width="5" height="5" rx="1" fill="currentColor"></rect>
      <rect x="6" width="5" height="5" rx="1" fill="currentColor"></rect>
      <rect x="6" y="6" width="5" height="5" rx="1" fill="currentColor"></rect>
      <rect y="6" width="5" height="5" rx="1" fill="currentColor"></rect>
    </svg>
  ];

  return (
    <section 
      id="services-section"
      className="relative w-full py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto z-10"
      onMouseLeave={() => setCursorType('default')}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full">
        {content.services.map((service, index) => {
          const isOpen = openIndexes[index];
          
          return (
            <div 
              key={index} 
              className="border-b border-[#6F879C]/20 pb-8 md:pb-12 md:border-b-0"
              onMouseEnter={() => setCursorType(isOpen ? 'close' : 'view')}
              onClick={() => {
                toggleAccordion(index);
                setCursorType(isOpen ? 'view' : 'close'); // update immediately
              }}
            >
              {/* Header */}
              <button 
                className="flex items-center justify-between w-full py-4 text-left border-none bg-transparent select-none focus:outline-none"
                aria-expanded={isOpen}
              >
                <div className="flex items-center text-primary">
                  {icons[index]}
                  <span className="text-[1.5rem] font-poppins font-bold uppercase tracking-wider text-[#6F879C] hover:text-primary transition-colors duration-300">
                    {service.name}
                  </span>
                </div>
                {/* Expand indicator (plus / minus sign) */}
                <div className="md:hidden text-primary text-[2rem] font-light">
                  {isOpen ? '−' : '+'}
                </div>
              </button>

              {/* Content wrapper with transition */}
              <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  isOpen ? 'max-h-[1000px] opacity-100 mt-6' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="space-y-6">
                  {/* Title */}
                  {service.title && (
                    <h3 className="text-clamp-title font-normal text-primary">
                      {service.title}
                    </h3>
                  )}

                  {/* Main text description */}
                  <p className="text-clamp-body text-secondary leading-relaxed font-sans">
                    {service.text}
                  </p>

                  {/* Sub-list */}
                  {service.additionalText && (
                    <ul className="space-y-3 pt-4 border-t border-[#6F879C]/10">
                      {service.additionalText.split('\n').map((item, key) => (
                        <li key={key} className="flex items-start text-[1.4rem] md:text-[1.6rem] text-primary">
                          <span className="text-secondary mr-3 select-none">–</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
