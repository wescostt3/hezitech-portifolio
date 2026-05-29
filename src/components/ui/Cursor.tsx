import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useCursor } from '../../context/CursorContext';

export const Cursor: React.FC = () => {
  const { cursorType } = useCursor();
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Use gsap quickSetter for maximum performance (no lag)
    const setX = gsap.quickSetter(cursor, 'x', 'px');
    const setY = gsap.quickSetter(cursor, 'y', 'px');

    const handleMouseMove = (e: MouseEvent) => {
      // Offset cursor by half of its largest state width/height to keep it centered
      // We will handle the offset by CSS translate(-50%, -50%)
      setX(e.clientX);
      setY(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Determine size, color and text visibility based on cursorType
  let cursorClass = 'fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-50 transition-all duration-300 ease-[cubic-bezier(0.215,0.61,0.355,1)] ';
  let content = '';

  switch (cursorType) {
    case 'hover':
      cursorClass += 'w-[2rem] h-[2rem] bg-primary';
      break;
    case 'drag':
    case 'view':
    case 'close':
      cursorClass += 'w-[7rem] h-[7rem] bg-primary text-background flex items-center justify-center font-poppins text-[1.2rem] font-bold uppercase tracking-wider scale-100 shadow-lg';
      content = cursorType === 'drag' ? 'Arrastar' : cursorType === 'view' ? 'Ver' : 'Fechar';
      break;
    case 'arrow':
      cursorClass += 'w-[3rem] h-[3rem] border border-primary flex items-center justify-center bg-primary/10';
      content = '→';
      break;
    case 'default':
    default:
      cursorClass += 'w-[1rem] h-[1rem] border border-primary bg-transparent';
      break;
  }

  // Disable on touch screens (tablet and mobile)
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouchDevice) return null;

  return (
    <div 
      ref={cursorRef} 
      className={cursorClass}
      style={{ transformOrigin: 'center center' }}
    >
      {content}
    </div>
  );
};
