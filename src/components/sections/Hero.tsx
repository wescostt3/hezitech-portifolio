import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { content } from '../../data/content';
import { useCursor } from '../../context/CursorContext';

export const Hero: React.FC = () => {
  const { setCursorType } = useCursor();
  
  // Refs for words
  const word1Ref = useRef<HTMLSpanElement>(null);
  const word2Part1Ref = useRef<HTMLSpanElement>(null);
  const word2Part2Ref = useRef<HTMLSpanElement>(null);
  const word3Part1Ref = useRef<HTMLSpanElement>(null);
  const word3Part2Ref = useRef<HTMLSpanElement>(null);
  const word4Part1Ref = useRef<HTMLSpanElement>(null);
  const word4Part2Ref = useRef<HTMLSpanElement>(null);
  const word5Part1Ref = useRef<HTMLSpanElement>(null);
  const word5Part2Ref = useRef<HTMLSpanElement>(null);
  
  // Final word parts
  const wordFinalVividRef = useRef<HTMLSpanElement>(null);
  const wordFinalPlusRef = useRef<HTMLSpanElement>(null);
  const wordFinalCoRef = useRef<HTMLSpanElement>(null);
  const wordFinalWrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Register custom ease or use default inOut
    // OGL/Gatsby used "inOutDefault": "0.52, 0.01, 0, 1"
    const ease = "power4.inOut";
    const tl = gsap.timeline({ delay: 1 });

    // Initial resets
    gsap.set([
      word1Ref.current,
      word2Part1Ref.current, word2Part2Ref.current,
      word3Part1Ref.current, word3Part2Ref.current,
      word4Part1Ref.current, word4Part2Ref.current,
      word5Part1Ref.current, word5Part2Ref.current,
      wordFinalVividRef.current, wordFinalCoRef.current,
      wordFinalPlusRef.current
    ], { yPercent: 120, opacity: 1 });

    gsap.set([word2Part2Ref.current, word4Part2Ref.current], { xPercent: 120, yPercent: 120 });
    gsap.set(word3Part1Ref.current, { xPercent: -110, yPercent: 120 });

    // Animation timeline
    // 1. Storytellers
    tl.to(word1Ref.current, { yPercent: 0, duration: 0.8, ease })
      .to(word1Ref.current, { yPercent: -120, duration: 0.6, ease, delay: 1 });

    // 2. Estrategistas (Estra + tegistas)
    tl.to([word2Part1Ref.current, word2Part2Ref.current], { 
      yPercent: 0, 
      xPercent: 0, 
      duration: 0.8, 
      ease,
      stagger: 0.05
    }, "-=0.3")
      .to([word2Part1Ref.current, word2Part2Ref.current], { 
        yPercent: -120, 
        duration: 0.6, 
        ease 
      }, "+=0.6");

    // 3. Criativos (Cria + tivos)
    tl.to([word3Part1Ref.current, word3Part2Ref.current], { 
      yPercent: 0, 
      xPercent: 0, 
      duration: 0.8, 
      ease,
      stagger: 0.05
    }, "-=0.3")
      .to([word3Part1Ref.current, word3Part2Ref.current], { 
        yPercent: -120, 
        duration: 0.6, 
        ease 
      }, "+=0.6");

    // 4. Marketers (Market + ers)
    tl.to([word4Part1Ref.current, word4Part2Ref.current], { 
      yPercent: 0, 
      xPercent: 0, 
      duration: 0.8, 
      ease,
      stagger: 0.05
    }, "-=0.3")
      .to([word4Part1Ref.current, word4Part2Ref.current], { 
        yPercent: -120, 
        duration: 0.6, 
        ease 
      }, "+=0.6");

    // 5. Tecnólogos (Tecnó + logos)
    tl.to([word5Part1Ref.current, word5Part2Ref.current], { 
      yPercent: 0, 
      xPercent: 0, 
      duration: 0.8, 
      ease,
      stagger: 0.05
    }, "-=0.3")
      .to([word5Part1Ref.current, word5Part2Ref.current], { 
        yPercent: -120, 
        duration: 0.6, 
        ease 
      }, "+=0.6");

    // 6. Vivid+Co (Vivid + Co)
    tl.to([wordFinalVividRef.current, wordFinalCoRef.current], {
      yPercent: 0,
      duration: 0.8,
      ease,
      stagger: 0.05
    }, "-=0.3")
    .set(wordFinalPlusRef.current, { opacity: 1, yPercent: 0 }, "-=0.6")
    .to(wordFinalPlusRef.current, {
      rotate: -15,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.2");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex flex-col justify-center px-6 md:px-12 py-32 z-10 max-w-7xl mx-auto"
      onMouseEnter={() => setCursorType('default')}
    >
      <div className="grid grid-cols-1 lg:grid-cols-8 gap-8 md:gap-12 w-full mt-16 md:mt-24">
        {/* Title / Switcher */}
        <div className="lg:col-span-8">
          <h1 
            aria-label="Somos storytellers, estrategistas, criativos, marketers, tecnólogos. Somos Vivid+Co." 
            className="text-clamp-hero font-normal leading-[0.95] tracking-tighter text-primary select-none"
          >
            <span className="block overflow-hidden h-[1.1em]">
              <span className="block translate-y-0 duration-300">
                Somos
              </span>
            </span>
            
            <span className="relative block h-[1.2em] mt-2 overflow-hidden">
              {/* Word 1: Storytellers */}
              <span className="absolute inset-0 block h-[1.2em] overflow-hidden">
                <span ref={word1Ref} className="inline-flex opacity-0">Storytellers</span>
              </span>
              
              {/* Word 2: Estrategistas */}
              <span className="absolute inset-0 block h-[1.2em] overflow-hidden">
                <span ref={word2Part1Ref} className="inline-flex opacity-0">Estra</span>
                <span ref={word2Part2Ref} className="inline-flex opacity-0">tegistas</span>
              </span>

              {/* Word 3: Criativos */}
              <span className="absolute inset-0 block h-[1.2em] overflow-hidden">
                <span ref={word3Part1Ref} className="inline-flex opacity-0">Cria</span>
                <span ref={word3Part2Ref} className="inline-flex opacity-0">tivos</span>
              </span>

              {/* Word 4: Marketers */}
              <span className="absolute inset-0 block h-[1.2em] overflow-hidden">
                <span ref={word4Part1Ref} className="inline-flex opacity-0">Market</span>
                <span ref={word4Part2Ref} className="inline-flex opacity-0">ers</span>
              </span>

              {/* Word 5: Tecnólogos */}
              <span className="absolute inset-0 block h-[1.2em] overflow-hidden">
                <span ref={word5Part1Ref} className="inline-flex opacity-0">Tecnó</span>
                <span ref={word5Part2Ref} className="inline-flex opacity-0">logos</span>
              </span>

              {/* Word 6: Vivid+Co */}
              <span ref={wordFinalWrapRef} className="absolute inset-0 block h-[1.2em] overflow-hidden">
                <span ref={wordFinalVividRef} className="inline-flex opacity-0">Vivid</span>
                <span ref={wordFinalPlusRef} className="inline-flex opacity-0 origin-center text-[#6F879C] mx-2 font-light">+</span>
                <span ref={wordFinalCoRef} className="inline-flex opacity-0">Co</span>
              </span>
            </span>
          </h1>
        </div>

        {/* Description */}
        <div className="lg:col-span-4 lg:col-start-5 mt-8 lg:mt-0 relative pl-12 lg:pl-0">
          {/* Plus sign bullet points decorative */}
          <span className="absolute top-1 left-0 lg:-left-24 text-[2rem] text-secondary font-light select-none">+</span>
          <p className="text-clamp-body text-secondary leading-relaxed font-sans max-w-[500px]">
            {content.hero.description}
          </p>
        </div>
      </div>
    </section>
  );
};
