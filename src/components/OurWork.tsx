import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function OurWork() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const hoverTimeoutRef = useRef<any>(null);

  const categories = ["All", "UI Design", "Branding", "Illustration"];

  const projects = [
    {
      title: "Nova OS Spatial Dashboard",
      desc: "Immersive spatial desktop workspace visualizing complex analytics.",
      image: "https://www.dropbox.com/scl/fi/u80eo5rqb7i7q2931ckd4/8dddb1e7b99aa1022f814bb8bbc5f35f.webp?rlkey=1pr019wanmasd3e1lya2vhg28&st=5ail1537&raw=1",
      category: "UI Design"
    },
    {
      title: "Solara Identity System",
      desc: "Premium identity architecture blending deep organic ink tones.",
      image: "https://www.dropbox.com/scl/fi/35ht1whtr85o0gz9pzu7z/original-0ec58c3ae3deb3dc980dce8f27be4f5a.webp?rlkey=axhme0t179ju19bu3gk1lozqm&st=qaj8xw6l&raw=1",
      category: "Branding"
    },
    {
      title: "Retro-futurism Isometric Artwork",
      desc: "Cyberpunk landscape quarters with custom halftone patterns.",
      image: "https://www.dropbox.com/scl/fi/z3vtfixmm7z83y5yo12no/original-1b8b763d1f4b08d0e364327cfe6a8d6c.webp?rlkey=7lqaim2met357nrqgicxr7r11&st=4wt4cil4&raw=1",
      category: "Illustration"
    },
    {
      title: "Decentralized Canvas Protocol",
      desc: "Multi-pool liquidity streams and real-time wallet tracking.",
      image: "https://www.dropbox.com/scl/fi/yk3grji5wzkzf5ciw99gf/original-7ee947d1ff550f377b80734d683c35eb.webp?rlkey=0ynsqe9dofnpu18ir3oxf1fxs&st=uttvi6sz&raw=1",
      category: "UI Design"
    },
    {
      title: "Chronos Watchmaking Editorial",
      desc: "High-end visual guidelines for a luxury contemporary timekeeping house.",
      image: "https://www.dropbox.com/scl/fi/8ke3sjy2whemh44xxkzfq/original-78d59bde46475479a3a27580be2e735c.webp?rlkey=gac356fhcg4uawxnypv65ymvj&st=ss1rfjdj&raw=1",
      category: "Branding"
    },
    {
      title: "Abstract Tech Poster Illustrations",
      desc: "Poster series combining bold neo-brutalist typography and fine guides.",
      image: "https://www.dropbox.com/scl/fi/wfadvmjei5j27ppgi04ka/original-a5f77f01f8a77ae2b2388090f01f35b8.webp?rlkey=2idivw1dxmarbhu5up4enix49&st=nv9s2ufr&raw=1",
      category: "Illustration"
    },
    {
      title: "Holo Analytics Interface",
      desc: "Vibrant dark mode telemetry screens delivering complex data trails.",
      image: "https://www.dropbox.com/scl/fi/s0jwpj7dwlq20k79e3wsy/original-b263a1120ceabaa999463b05a478f75f.webp?rlkey=54xso9vah7x3bmtmro1nhk3bv&st=y5mdb3rj&raw=1",
      category: "UI Design"
    },
    {
      title: "Spiro Spatial Research Labs",
      desc: "Experimental identity system capturing physical wave nodes.",
      image: "https://www.dropbox.com/scl/fi/qjks5wqygf7ry79msmrps/original-f90dae439d659b4fd63c4122242a52b1.webp?rlkey=der7t2l52rzb15ch6448xdr63&st=rwwe9avc&raw=1",
      category: "Branding"
    },
    {
      title: "Metamorphic Interface Engine",
      desc: "Adaptive UI rendering fluid designs on customizable grids.",
      image: "https://www.dropbox.com/scl/fi/iscsslaavwj26tlvty0iy/Komutual.png?rlkey=yv9c65gtfsf5ujljlxahfhmch&st=djefe5sp&raw=1",
      category: "UI Design"
    }
  ];

  // Filter projects dynamically
  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const handleMouseEnter = (index: number) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredIndex(index);
    }, 50); 
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setHoveredIndex(null);
  };

  return (
    <section id="work" className="relative w-full py-28 px-6 sm:px-10 md:px-14 lg:px-20 border-t border-white/[0.04] bg-[#030303] select-none">
      <div className="w-full max-w-7xl mx-auto">
        
        {/* Section Header - Styled like the high-end attached reference */}
        <div className="max-w-4xl mb-16">
          <h2 className="text-[35px] font-sans font-normal tracking-tight text-white mb-6 leading-[1.10]">
            A Design rebel that blends Creativity, Functionality, and Innovation.
          </h2>
          
          <p className="text-zinc-400 font-sans text-sm sm:text-base max-w-3xl leading-relaxed">
            We design memorable Brand Identities and impactful Interface Designs for leading tech companies around the world. 150+ enterprises and startups have already trusted our team to help them amplify their presence and achieve targets through design.
          </p>
        </div>



        {/* Grid matching the attached layout structure with thin gray dividers */}
        <div 
          className="border border-white/10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 bg-[#0c0c0e]" 
          id="portfolio_grid"
          onMouseLeave={handleMouseLeave}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              return (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onMouseEnter={() => handleMouseEnter(index)}
                  className="group relative aspect-[4/3] overflow-hidden border-b border-r border-white/10 cursor-pointer flex items-center justify-center bg-[#070709] p-6 sm:p-8 md:p-10 lg:p-12 hover:bg-[#09090c] transition-colors duration-300"
                  id={`portfolio_card_${index}`}
                >
                  {/* Image container wrapped nicely to create elegant inset border */}
                  <div className="relative w-full h-full overflow-hidden border border-white/[0.08] bg-[#0c0c0e] rounded transition-all duration-500 ease-out group-hover:-translate-y-3 group-hover:border-white/20 shadow-md group-hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)]">
                    
                    {/* The centered image that preserves background margins */}
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-[1.05]"
                    />

                  </div>

                  {/* Clean text strictly out of the image, absolutely positioned at the bottom of the grid cell space on hover */}
                  <div className="absolute bottom-2.5 sm:bottom-3 md:bottom-4 left-6 sm:left-8 md:left-10 lg:left-12 right-6 sm:right-8 md:right-10 lg:right-12 text-left opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out transform translate-y-1 group-hover:translate-y-0 pointer-events-none">
                    <h3 className="text-xs sm:text-sm font-sans font-semibold text-zinc-300 tracking-wide truncate">
                      {project.title}
                    </h3>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

