import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const WebGLBackground: React.FC = () => {
  const preloaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = (window as any).webglApi;
    if (!o) {
      console.error("webglApi is not loaded!");
      return;
    }

    const isDesktop = window.innerWidth > 1024;
    const defaultZoom = isDesktop ? 0.4 : 0;

    // Configure properties
    o.settings.DPR = 1;
    o.settings.FXAA_QUALITY = 10;
    o.properties.canvas = document.getElementById("webgl-canvas");
    o.properties.frame = 0;
    o.properties.bloomAmount = 3.455;
    o.properties.bloomRadius = .543;
    o.properties.bloomThreshold = .422;
    o.properties.bloomSmoothWidth = .9;
    o.properties.bloomHaloWidth = .75;
    o.properties.bloomHaloRGBShift = .01175;
    o.properties.bloomHaloOpacity = .4;
    o.properties.bgColorHex = "#050505";
    o.properties.vignetteFrom = 0;
    o.properties.vignetteTo = 1.4;
    o.properties.vignetteColorHex = "#050505";
    o.properties.saturation = 1;
    o.properties.contrast = 0;
    o.properties.brightness = 1;
    o.properties.tintColorHex = "#383838";
    o.properties.tintOpacity = .1;
    o.properties.refractionIndex = 1.2;
    o.properties.dispersion = .15;
    o.properties.diffuseStrength = .1;
    o.properties.specularStrength = 2.1;
    o.properties.noiseType = 2;
    o.properties.noiseStrength = isDesktop ? .5 : .25;
    o.properties.cameraShakePositionStrength = .3;
    o.properties.cameraShakePositionSpeed = .3;
    o.properties.cameraShakeRotationStrength = .003;
    o.properties.cameraShakeRotationSpeed = .3;
    o.properties.cameraLookStrength = .26;
    o.properties.cameraLookEaseDamp = .075;
    o.properties.reflectOffsetX = .26;
    o.properties.dustOpacity = .5;
    o.properties.cameraOffsetX = 0;
    o.properties.cameraOffsetY = 0;
    o.properties.cameraZoom = defaultZoom;

    // Mouse movement state
    let lastTime = +new Date() / 1000;
    let clickTime = 0;
    const clickStart = { x: 0, y: 0 };
    const mousePos = { x: 0, y: 0 };
    const damping = 0.075;
    const lookStrength = 0.2;
    let animFrameId: number;

    const onMouseDown = (e: MouseEvent) => {
      clickTime = +new Date();
      clickStart.x = e.clientX;
      clickStart.y = e.clientY;
      onMouseMove(e);
    };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePos.y = 1 - (e.clientY / window.innerHeight) * 2;
    };

    const onMouseUp = (e: MouseEvent) => {
      const dx = e.clientX - clickStart.x;
      const dy = e.clientY - clickStart.y;
      if (Math.sqrt(dx * dx + dy * dy) < 40 && (+new Date() - clickTime) < 300) {
        onMouseMove(e);
      }
    };

    const handleResize = () => {
      const transitionMaskBlock = document.getElementById("transitionMaskBlock") || document.body;
      o.resize(transitionMaskBlock.offsetWidth, transitionMaskBlock.offsetHeight);
    };

    // Render loop
    const tick = () => {
      const now = +new Date() / 1000;
      const dt = now - lastTime;
      
      // Render post-processing scene
      o.render(dt);
      lastTime = now;

      // Mouse follow interaction
      if ((window as any).followMouse) {
        o.properties.cameraLookX += (mousePos.y * lookStrength - o.properties.cameraLookX) * damping;
        o.properties.cameraLookY += (-mousePos.x * lookStrength - o.properties.cameraLookY) * damping;
      }

      animFrameId = requestAnimationFrame(tick);
    };

    // Pre-initialization
    if (o.isSupported(o.properties.canvas)) {
      o.preInit((progress: number) => {
        if (progress === 100) {
          o.init();
          
          // Fade out the overlay wrapper
          if (preloaderRef.current) {
            gsap.to(preloaderRef.current, {
              opacity: 0,
              duration: 0.5,
              ease: "power2.out",
              onComplete: () => {
                if (preloaderRef.current) preloaderRef.current.style.display = "none";
              }
            });
          }

          // Register mouse interactions if not mobile
          if (!o.properties.isMobile) {
            (window as any).followMouse = true;
            document.addEventListener("mousedown", onMouseDown);
            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseup", onMouseUp);
          }

          // Start loop
          tick();
        }
      });
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    // -------------------------------------------------------------
    // GSAP Timeline setup
    // -------------------------------------------------------------
    const t = o;
    (window as any).tl = gsap.timeline({
      id: "webgl-timeline",
      paused: true,
      defaults: { ease: "power1.inOut" }
    });

    (window as any).tl.set(t.properties, { frame: 0 })
      .addLabel("start")
      .to(t.properties, { frame: 48, duration: 3 })
      .addLabel("toEntered")
      .to(t.properties, { frame: 190, cameraOffsetY: 0, cameraZoom: defaultZoom, duration: 5 })
      .fromTo(t.properties, 
        { bloomAmount: 3.455, bloomRadius: .543, bloomSmoothWidth: .9, bloomHaloWidth: .75, contrast: 0 }, 
        { bloomAmount: 30, bloomRadius: .8, bloomSmoothWidth: 0, bloomHaloWidth: 0, contrast: .5, ease: "power2.in", duration: 1, immediateRender: false }, 
        "<3"
      )
      .to(t.properties, { bloomAmount: 3.455, bloomRadius: .543, bloomSmoothWidth: .9, bloomHaloWidth: .75, contrast: 0, duration: .25 }, "toEntered+=4.1")
      .addLabel("toHiddenA")
      .to(t.properties, { frame: 250, cameraOffsetY: 1.4, cameraZoom: 1, duration: 2 })
      .addLabel("toEnterSingle")
      .to(t.properties, { frame: 512, cameraLookStrength: .26, cameraLookEaseDamp: .075, reflectOffsetX: .26, duration: 4 })
      .addLabel("spin")
      .to(t.properties, { 
        frame: 665, 
        cameraShakePositionStrength: .3, 
        cameraShakePositionSpeed: .3, 
        cameraShakeRotationStrength: .003, 
        cameraShakeRotationSpeed: .3, 
        cameraLookStrength: .025, 
        cameraLookEaseDamp: .05, 
        cameraZoom: defaultZoom, 
        cameraOffsetX: 0, 
        cameraOffsetY: 0, 
        bloomRadius: .543, 
        bloomSmoothWidth: .9, 
        vignetteFrom: 0, 
        vignetteTo: 1.4, 
        reflectOffsetX: .4, 
        duration: 1.5 
      })
      .addLabel("toHiddenB")
      .to(t.properties, { 
        frame: 892, 
        cameraShakePositionStrength: .07475, 
        cameraShakePositionSpeed: .00361, 
        cameraShakeRotationStrength: .003, 
        cameraShakeRotationSpeed: .12811, 
        cameraLookStrength: .06619, 
        cameraLookEaseDamp: .04227, 
        cameraOffsetY: 0, 
        bloomRadius: .72419, 
        bloomSmoothWidth: 5, 
        reflectOffsetX: .26, 
        duration: 2.7 
      })
      .to(t.properties, { vignetteFrom: 0, vignetteTo: 0, duration: .2 }, "<2.2")
      .set(t.properties, { frame: 1003, cameraZoom: 5, cameraOffsetX: 1.3, vignetteFrom: 6, vignetteTo: 3 })
      .addLabel("fadedOut")
      .to(t.properties, { vignetteFrom: 1.23802, vignetteTo: .49104, ease: "power3.out", duration: .6 })
      .addLabel("toZoomedIn")
      .to(t.properties, { vignetteFrom: 6, duration: .6, cameraZoom: defaultZoom })
      .set(t.properties, { frame: 960, vignetteFrom: 0, vignetteTo: 6 })
      .to(t.properties, { 
        frame: 1170, 
        cameraShakePositionStrength: .03, 
        cameraShakePositionSpeed: .3, 
        cameraShakeRotationStrength: .003, 
        cameraShakeRotationSpeed: .3, 
        cameraLookStrength: .26, 
        cameraLookEaseDamp: .075, 
        cameraOffsetX: 0, 
        cameraOffsetY: 0, 
        bloomRadius: .543, 
        bloomSmoothWidth: .9, 
        vignetteFrom: 0, 
        vignetteTo: 1.4, 
        reflectOffsetX: .1, 
        duration: 4 
      })
      .addLabel("end")
      .to(t.properties, { frame: 1200 });

    // Helper to tween to GSAP labels
    const tweenToLabel = (label: string, duration?: number) => {
      gsap.killTweensOf((window as any).tl);
      const vars: any = {};
      if (duration !== undefined) vars.duration = duration;
      (window as any).tl.tweenTo(label, vars);
    };

    // -------------------------------------------------------------
    // ScrollTriggers mapping to labels
    // -------------------------------------------------------------
    
    // 1. Hero exit
    ScrollTrigger.create({
      trigger: "#home",
      start: "bottom 30%",
      onEnter: () => {
        tweenToLabel("toHiddenA", 5);
      },
      onLeaveBack: () => {
        tweenToLabel("toEntered", 2.3);
      }
    });

    // 2. DNA (brand) exit
    ScrollTrigger.create({
      trigger: "#dna-section",
      start: "bottom 30%",
      onEnter: () => {
        tweenToLabel("toEnterSingle", 2);
      },
      onLeaveBack: () => {
        tweenToLabel("toHiddenA", 2.2);
      }
    });

    // 3. Services (servicesA) enter
    ScrollTrigger.create({
      trigger: "#services-section",
      start: "top 70%",
      onEnter: () => {
        tweenToLabel("spin", 4);
      },
      onLeaveBack: () => {
        tweenToLabel("toEnterSingle", 1);
      }
    });

    // 4. Process (process) enter
    ScrollTrigger.create({
      trigger: "#process-section",
      start: "top 70%",
      onEnter: () => {
        tweenToLabel("toHiddenB", 1.5);
      },
      onLeaveBack: () => {
        tweenToLabel("spin", 2.5);
      }
    });

    // 5. Team (team) enter
    ScrollTrigger.create({
      trigger: "#team-section",
      start: "top 70%",
      onEnter: () => {
        (window as any).followMouse = false;
        tweenToLabel("toZoomedIn", 2);
      },
      onLeaveBack: () => {
        (window as any).followMouse = true;
        tweenToLabel("toHiddenB", 2);
      }
    });

    // 6. Careers (careers) enter / advisors exit
    ScrollTrigger.create({
      trigger: "#careers-section",
      start: "top 70%",
      onEnter: () => {
        (window as any).followMouse = true;
        tweenToLabel("end", 4.6);
      },
      onLeaveBack: () => {
        (window as any).followMouse = false;
        tweenToLabel("toZoomedIn", 2);
      }
    });

    // Cleanup
    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("resize", handleResize);
      
      if (!o.properties.isMobile) {
        document.removeEventListener("mousedown", onMouseDown);
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
      }
      
      ScrollTrigger.getAll().forEach(st => st.kill());
      if ((window as any).tl) {
        (window as any).tl.kill();
      }
    };
  }, []);

  return (
    <>
      {/* 3D WebGL Canvas Layer */}
      <canvas 
        id="webgl-canvas" 
        className="fixed inset-0 z-[-2] w-full h-full pointer-events-none"
      />
      
      {/* Opaque Background Layer underneath WebGL Canvas */}
      <div 
        id="webgl-wrapper" 
        className="fixed inset-0 z-[-3] bg-[#050505] pointer-events-none"
      />

      {/* Preloader Overlay */}
      <div 
        ref={preloaderRef}
        id="preloader"
        className="fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center pointer-events-none transition-opacity duration-500"
      >
        <div className="text-primary font-sans text-clamp-title tracking-tighter animate-pulse uppercase">
          Carregando Universo 3D...
        </div>
      </div>
    </>
  );
};
