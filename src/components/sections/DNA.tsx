import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { content } from '../../data/content';
import { useCursor } from '../../context/CursorContext';

gsap.registerPlugin(ScrollTrigger);

export const DNA: React.FC = () => {
  const { setCursorType } = useCursor();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Line split animations or simple reveal
      gsap.fromTo(headingRef.current, 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      gsap.fromTo(textRef.current, 
        { y: 30, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="dna-section"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto z-10 flex flex-col justify-center"
      onMouseEnter={() => setCursorType('default')}
    >
      <div className="grid grid-cols-1 lg:grid-cols-8 gap-8 md:gap-12 w-full items-end">
        {/* Large Heading on Left */}
        <div className="lg:col-span-5">
          <h2 
            ref={headingRef}
            className="text-clamp-heading font-normal leading-[1.02] tracking-tighter text-primary select-none flex flex-wrap items-center"
          >
            <span>{content.dna.heading}</span>
            {/* Tetris Block SVG Inline */}
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 20 20" 
              aria-hidden="true" 
              focusable="false" 
              className="inline-block w-[3.5rem] h-[3.5rem] md:w-[6rem] md:h-[6rem] text-secondary ml-4 self-center align-middle hover:rotate-90 transition-transform duration-500"
            >
              <g fill="currentColor">
                {/* Square block */}
                <rect x="3" y="15" width="2" height="2" rx="0.2"></rect>
                <rect x="3" y="17" width="2" height="2" rx="0.2"></rect>
                <rect x="5" y="15" width="2" height="2" rx="0.2"></rect>
                <rect x="5" y="17" width="2" height="2" rx="0.2"></rect>
                {/* L shape */}
                <rect x="9" y="9" width="2" height="2" rx="0.2"></rect>
                <rect x="9" y="11" width="2" height="2" rx="0.2"></rect>
                <rect x="9" y="13" width="2" height="2" rx="0.2"></rect>
                <rect x="11" y="13" width="2" height="2" rx="0.2"></rect>
                {/* Bar */}
                <rect x="15" y="3" width="2" height="2" rx="0.2"></rect>
                <rect x="15" y="5" width="2" height="2" rx="0.2"></rect>
                <rect x="15" y="7" width="2" height="2" rx="0.2"></rect>
                <rect x="15" y="9" width="2" height="2" rx="0.2"></rect>
              </g>
            </svg>
          </h2>
        </div>

        {/* Subtext on Right */}
        <div ref={textRef} className="lg:col-span-3 lg:col-start-6 mt-8 lg:mt-0">
          <p className="text-clamp-body text-secondary leading-relaxed font-sans max-w-[400px]">
            {content.dna.text}
          </p>
        </div>
      </div>
    </section>
  );
};
