import React, { useRef } from 'react';
import { TextGradientScroll } from './ui/text-gradient-scroll';

export default function AboutUs() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div id="about" ref={containerRef} className="relative w-full h-auto py-32 md:py-[140px] bg-[#030303] select-none border-t border-white/[0.04]">
      
      {/* Centered content wrapper matching professional layouts */}
      <div className="w-full flex items-center justify-center overflow-hidden">
        
        <div className="max-w-4xl mx-auto px-8 sm:px-12 md:px-16 lg:px-24 text-left">
          
          <TextGradientScroll 
            text={"At Komutual, we believe exceptional design is more than aesthetics—it is a strategic asset that shapes perception and builds lasting relationships. We create thoughtful experiences that connect brands with people through clarity, emotion, and purpose.\n\nOur studio specializes in Brand Identity, UI/UX Design, Motion Graphics, and Creative Content, delivering tailored solutions for ambitious businesses. Every project is crafted with precision, balancing innovation, functionality, and timeless visual excellence.\n\nGuided by our signature philosophy, #helpyouconnect, Komutual exists to transform ideas into meaningful experiences. We partner with forward-thinking brands to create distinctive identities and digital products that leave a lasting impression in an ever-evolving world."}
            type="letter"
            showLines={true}
            highlightLast={false}
            className="text-2xl sm:text-3xl md:text-[40px] font-sans tracking-tight font-light text-left text-zinc-300 leading-relaxed md:leading-[1.4]"
          />

        </div>
      </div>
    </div>
  );
}

