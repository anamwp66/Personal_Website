import React, { useEffect, useRef, useState } from 'react';

export default function BackgroundGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    const el = containerRef.current;
    if (el) {
      window.addEventListener('mousemove', handleMouseMove);
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (el) {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 -z-10 bg-[#070708] overflow-hidden"
    >
      {/* Decorative radial gradients for ambient background atmosphere */}
      <div className="absolute top-[-10%] left-[-20%] w-[60%] h-[50%] rounded-full bg-[#FF2222]/0.03 blur-[120px]" />
      <div className="absolute top-[-5%] right-[-10%] w-[50%] h-[40%] rounded-full bg-zinc-900/10 blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[30%] w-[50%] h-[50%] rounded-full bg-zinc-500/5 blur-[120px]" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 grid-background opacity-45" />

      {/* Sleek vertical ridges/stripes matching the V7 screenshot background styling */}
      <div className="absolute inset-0 flex justify-between pointer-events-none opacity-10">
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent hidden sm:block" />
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent hidden sm:block" />
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
      </div>

      {/* Interactive Flashlight Radial Glow that follows mouse coordinates */}
      <div
        className="absolute inset-0 pointer-events-none duration-1000 ease-out transition-opacity"
        style={{
          opacity: isHovering ? 1 : 0.6,
          background: `radial-gradient(550px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 30%, transparent 60%)`,
        }}
      />
    </div>
  );
}
