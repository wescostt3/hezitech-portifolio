import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Layout
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';

// Sections
import { Hero } from './components/sections/Hero';
import { DNA } from './components/sections/DNA';
import { Strategy } from './components/sections/Strategy';
import { Services } from './components/sections/Services';
import { Process } from './components/sections/Process';
import { Clients } from './components/sections/Clients';
import { Team } from './components/sections/Team';
import { Careers } from './components/sections/Careers';

// UI Helpers
import { Cursor } from './components/ui/Cursor';
import { WebGLBackground } from './components/ui/WebGLBackground';
import { CursorProvider } from './context/CursorContext';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  useEffect(() => {
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom exponential ease
      infinite: false
    });

    // 2. Connect ScrollTrigger to Lenis
    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    // 3. Connect GSAP Ticker to Lenis Raf
    const tickerUpdate = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerUpdate);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tickerUpdate);
    };
  }, []);

  return (
    <CursorProvider>
      {/* 3D Glass Block Background Layer */}
      <WebGLBackground />
      
      {/* Custom Reactive Cursor (Hidden on Touch/Mobile devices) */}
      <Cursor />

      <div id="transitionMaskBlock" className="absolute inset-0 pointer-events-none z-0" />

      {/* Main Container Wrapper */}
      <div className="relative w-full min-h-screen text-primary select-none z-10">
        <Header />

        <main className="w-full flex flex-col items-center">
          {/* Main Sections */}
          <Hero />
          
          <div className="w-full relative bg-transparent">
            <DNA />
            <Strategy />
            <Services />
            <Process />
            <Clients />
            <Team />
            <Careers />
          </div>
        </main>

        <Footer />
      </div>
    </CursorProvider>
  );
};

export default App;
