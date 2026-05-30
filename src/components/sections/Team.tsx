import React, { useRef, useState } from 'react';
import { useCursor } from '../../context/CursorContext';
import { content } from '../../data/content';

export const Team: React.FC = () => {
  const { setCursorType } = useCursor();
  const sliderRef = useRef<HTMLDivElement>(null);
  
  // Dragging state
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [dragMoved, setDragMoved] = useState(false);

  // Active bio details
  const [activeBioIdx, setActiveBioIdx] = useState<number | null>(null);
  const [activeAdvisorIdx, setActiveAdvisorIdx] = useState<number | null>(null);

  // Dragging handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
    setDragMoved(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Scroll speed multiplier
    sliderRef.current.scrollLeft = scrollLeft - walk;
    
    if (Math.abs(walk) > 5) {
      setDragMoved(true);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setCursorType('default');
  };

  const toggleBio = (idx: number, e: React.MouseEvent) => {
    // If we dragged, don't trigger click action
    if (dragMoved) return;
    e.stopPropagation();
    setActiveBioIdx(activeBioIdx === idx ? null : idx);
  };

  const toggleAdvisor = (idx: number) => {
    setActiveAdvisorIdx(activeAdvisorIdx === idx ? null : idx);
  };

  return (
    <section 
      id="team-section"
      className="relative w-full py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto z-10"
      onMouseEnter={() => setCursorType('default')}
    >
      {/* Title block */}
      <div className="grid grid-cols-1 lg:grid-cols-8 gap-8 w-full border-b border-secondary/10 pb-12 mb-16">
        <div className="lg:col-span-5">
          <h2 className="text-clamp-heading font-normal leading-[1.02] tracking-tighter text-primary select-none">
            {content.team.title}
          </h2>
        </div>
        <div className="lg:col-span-3 lg:col-start-6 flex items-end">
          <p className="text-clamp-body text-secondary leading-relaxed font-sans max-w-[400px]">
            {content.team.text}
          </p>
        </div>
      </div>

      {/* Draggable Slider Container */}
      <div 
        ref={sliderRef}
        className="flex gap-8 overflow-x-auto scrollbar-none select-none cursor-grab active:cursor-grabbing py-8 -mx-6 px-6 md:-mx-12 md:px-12"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setCursorType('drag')}
      >
        {content.team.members.map((member, idx) => {
          const isBioOpen = activeBioIdx === idx;
          return (
            <div 
              key={idx}
              className="w-[280px] md:w-[350px] shrink-0 group relative flex flex-col pointer-events-auto"
              onMouseEnter={() => setCursorType('view')}
              onMouseLeave={() => setCursorType('drag')}
              onClick={(e) => toggleBio(idx, e)}
            >
              {/* Photo & Flare Container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-secondary/5 border border-secondary/15 transition-colors duration-500 group-hover:border-primary/25">
                
                {/* Glow/Flare Effect behind photo */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-30 blur-[60px] transition-all duration-700 pointer-events-none scale-90 group-hover:scale-110"
                  style={{
                    background: `radial-gradient(circle, ${member.flareColor} 0%, transparent 70%)`
                  }}
                />

                {/* Portrait Image */}
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out select-none pointer-events-none transform group-hover:scale-[1.03]"
                />

                {/* Card Title Label (Overlaid at bottom) */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background/60 to-transparent pt-12">
                  <span className="text-[1.3rem] uppercase font-poppins font-bold tracking-wider text-[#6F879C]/80 block mb-1">
                    {member.role}
                  </span>
                  <h3 className="text-[2.2rem] font-medium text-primary tracking-tight leading-none">
                    {member.name}
                  </h3>
                </div>
              </div>

              {/* Bio accordion dropdown details */}
              <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  isBioOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-[1.4rem] md:text-[1.5rem] text-secondary leading-relaxed font-sans pr-2 font-normal">
                  {member.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Advisory section */}
      <div className="mt-28 border-t border-secondary/10 pt-16">
        <h3 className="text-[2.2rem] md:text-[2.8rem] font-poppins font-bold uppercase tracking-wider text-[#6F879C]/40 mb-10 select-none">
          {content.advisors.title}
        </h3>

        <div className="divide-y divide-[#6F879C]/10">
          {content.advisors.list.map((advisor, idx) => {
            const isOpen = activeAdvisorIdx === idx;
            return (
              <div 
                key={idx}
                className="py-6 transition-all duration-300 hover:bg-white/[0.01] px-4 -mx-4 rounded-md"
                onMouseEnter={() => setCursorType(isOpen ? 'close' : 'view')}
                onMouseLeave={() => setCursorType('default')}
                onClick={() => toggleAdvisor(idx)}
              >
                <button 
                  className="flex items-center justify-between w-full text-left"
                  aria-expanded={isOpen}
                >
                  <h4 className="text-[1.8rem] md:text-[2.2rem] font-medium text-primary tracking-tight">
                    {advisor.name}
                  </h4>
                  <span className="text-secondary text-[2rem] font-light">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                <div 
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[300px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-[1.4rem] md:text-[1.6rem] text-[#6F879C] leading-relaxed max-w-[900px] font-sans">
                    {advisor.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
