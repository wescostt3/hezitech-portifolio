import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { content } from '../../data/content';
import { useCursor } from '../../context/CursorContext';

gsap.registerPlugin(ScrollTrigger);

export const Process: React.FC = () => {
  const { setCursorType } = useCursor();
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Reveal header
      gsap.fromTo(headerRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Cascade cards reveal
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(Array.from(cards),
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    }, container);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      num: "01",
      title: "Imersão e Alinhamento",
      desc: "Analisamos profundamente o modelo de negócios, o mercado e os objetivos para traçar caminhos claros e definir a estrela-guia do projeto."
    },
    {
      num: "02",
      title: "Construção Integrada",
      desc: "Fundimos design criativo de alto padrão, estratégia de marketing, narrativa pública e engenharia digital de ponta em uma entrega coesa."
    },
    {
      num: "03",
      title: "Investimento e Escala",
      desc: "Além de entregar serviços estratégicos e de execução, possuímos capacidade de investir capital proprietário e atuar como parceiros de equity."
    }
  ];

  return (
    <section 
      ref={containerRef}
      id="process-section"
      className="relative w-full py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto z-10"
      onMouseEnter={() => setCursorType('default')}
    >
      {/* Header section */}
      <div ref={headerRef} className="grid grid-cols-1 lg:grid-cols-8 gap-8 w-full border-b border-secondary/10 pb-12 mb-16">
        <div className="lg:col-span-5">
          <h2 className="text-clamp-heading font-normal leading-[1.02] tracking-tighter text-primary select-none">
            {content.process.heading}
          </h2>
        </div>
        <div className="lg:col-span-3 lg:col-start-6 flex items-end">
          <p className="text-clamp-body text-secondary leading-relaxed font-sans max-w-[400px]">
            {content.process.text}
          </p>
        </div>
      </div>

      {/* Process Cards */}
      <div 
        ref={cardsRef} 
        className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full mt-12"
      >
        {steps.map((step, idx) => (
          <div 
            key={idx} 
            className="group relative flex flex-col p-8 border border-secondary/15 rounded-lg bg-background/40 backdrop-blur-md hover:border-primary/30 transition-all duration-500 overflow-hidden"
          >
            {/* Background Hover Flare */}
            <div className="absolute -inset-px bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-lg" />
            
            {/* Step Number */}
            <div className="flex items-center justify-between mb-8 select-none">
              <span className="font-poppins font-light text-[3.5rem] tracking-tighter text-secondary/30 group-hover:text-primary/40 transition-colors duration-500">
                {step.num}
              </span>
              <span className="text-[1.5rem] text-secondary font-light font-poppins group-hover:rotate-45 transition-transform duration-500">
                +
              </span>
            </div>

            {/* Step Details */}
            <div className="mt-auto space-y-4">
              <h3 className="text-[1.8rem] font-medium text-primary tracking-tight">
                {step.title}
              </h3>
              <p className="text-[1.5rem] text-secondary leading-relaxed font-sans font-normal">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
