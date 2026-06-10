import React from 'react';
import { motion } from 'motion/react';
import { Layers, LayoutGrid, Target, ArrowRight, CornerDownRight } from 'lucide-react';
import { PixelTrail } from './ui/pixel-trail';
import { GooeyFilter } from './ui/gooey-filter';

export default function ServicesSection() {
  const services = [
    {
      icon: Layers,
      title: "Shaping the digital narrative",
      desc: "We provide detailed design systems and storytelling assets upfront, allowing your product to claim an undeniable edge and command attention in crowded digital spaces."
    },
    {
      icon: LayoutGrid,
      title: "Hands-on technical design",
      desc: "With high-end visual blueprints and clean modular layouts, we combine rigorous artistic direction with functional, responsive frontend execution."
    },
    {
      icon: Target,
      title: "Fluid outcome optimization",
      desc: "We deliver world-class digital design setups that reduce interaction friction, optimize user journeys, and transition with luxurious speed."
    }
  ];

  return (
    <section id="services" className="relative w-full py-28 px-8 sm:px-12 md:px-16 lg:px-24 border-t border-white/[0.04] bg-[#070708]/60 overflow-hidden select-none">
      {/* Dynamic Gooey Pixel Trail cursor effect */}
      <GooeyFilter id="services-gooey-pixel-trail" strength={6} />
      
      <div 
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.75]"
        style={{ filter: "url(#services-gooey-pixel-trail)" }}
      >
        <PixelTrail
          pixelSize={32}
          fadeDuration={800}
          delay={150}
          pixelClassName="bg-[#FF2222]"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header matching the reference styling */}
        <div className="mb-20">
          <h2 className="text-[35px] font-sans font-normal tracking-tight text-white leading-tight max-w-4xl">
            We have a unique proposition and approach that we apply to each and every custom project.
          </h2>
        </div>

        {/* 3-Column Grid Layout matching a single unified elongated box with no column separation partitions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 mb-16 border border-white/[0.06] bg-zinc-950/15 relative z-10" id="services_grid_container">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="hover:bg-white/[0.015] border-b md:border-b-0 md:border-r border-white/[0.06] last:border-r-0 last:border-b-0 p-8 sm:p-12 flex flex-col justify-between min-h-[420px] transition-all duration-300 group relative z-10"
                id={`service_card_${idx}`}
              >
                {/* Clean minimal line icon with generous spacing at the top edge */}
                <div className="h-12 w-12 flex items-center justify-center rounded-none text-zinc-500 group-hover:text-[#FF2222] transition-colors duration-300">
                  <Icon className="h-7 w-7 stroke-[1.25]" />
                </div>

                {/* Content aligned at the bottom edge */}
                <div className="space-y-4 mt-auto">
                  <h3 className="text-lg sm:text-xl font-sans font-normal text-white tracking-tight leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[13px] text-zinc-400 font-sans font-light leading-relaxed line-clamp-3 h-[60px]">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>



      </div>
    </section>
  );
}
