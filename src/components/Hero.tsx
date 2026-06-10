import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenDemo: () => void;
  onOpenIntegrations: () => void;
  onOpenKeynote: () => void;
}

export default function Hero({ onOpenDemo, onOpenIntegrations, onOpenKeynote }: HeroProps) {
  return (
    <section className="relative flex flex-col justify-between items-center pt-24 sm:pt-28 md:pt-32 pb-8 px-8 sm:px-12 md:px-16 lg:px-24 max-w-6xl mx-auto h-[calc(100vh-3.5rem)] min-h-[640px] select-none">
      
      {/* Content wrapper with staggered motion entrance */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
        className="flex flex-col items-center justify-center text-center max-w-4xl z-10 flex-grow my-auto"
      >


        {/* Headings mimicking v7 perfectly */}
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
          }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-normal tracking-tight leading-snug font-sans text-center max-w-3xl mx-auto"
        >
          {/* Main bold line */}
          <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent drop-shadow-sm">
            Shaping remarkable brand stories and bespoke digital experiences.
          </span>
        </motion.h1>

        {/* Paragraph description */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
          className="mt-8 text-sm sm:text-base md:text-lg text-zinc-400 max-w-2xl text-center leading-relaxed"
        >
          Komutual designs standout <strong className="text-white font-medium">social media campaigns</strong>, intuitive high-fidelity <strong className="text-white font-medium">UI systems</strong>, and highly bespoke <strong className="text-white font-medium">digital illustrations</strong>. No templates, no compromise—just absolute visual edge.
        </motion.p>

        {/* Action button */}
        <motion.div
          variants={{
            hidden: { opacity: 0, scale: 0.95 },
            visible: { opacity: 1, scale: 1, transition: { type: 'spring', delay: 0.3 } },
          }}
          className="mt-10"
        >
          <button
            onClick={onOpenDemo}
            className="group relative inline-flex items-center justify-center gap-1.5 px-7 py-3 rounded-full text-sm font-semibold text-white bg-[#FF2222] hover:bg-[#D91B1B] hover:shadow-[0_0_30px_rgba(255,34,34,0.25)] hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-[#FF2222]/5 cursor-pointer"
            id="hero_cta_book_demo"
          >
            Start a project
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </motion.div>

      {/* Trust & Enterprise Partner Logos at the bottom of the section */}
      <div className="w-full max-w-5xl mt-auto z-10 border-t border-white/[0.04] pt-6 pb-2">
        <p className="text-center text-[10px] font-sans font-bold tracking-widest text-zinc-600 uppercase mb-8">
          COLLABORATING WITH DYNAMIC BRAND PARTNERS
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-6 opacity-40 hover:opacity-75 transition-opacity duration-500">
          
          {/* Dataglider */}
          <div className="flex items-center grayscale" title="Dataglider">
            <img 
              src="https://www.dropbox.com/scl/fi/u2p7he6il83w15zqwv3fd/Dataglider.png?rlkey=u3rsa6y7iidnvm1xh45gr4vsq&st=eudxp7lw&raw=1" 
              alt="Dataglider Logo" 
              className="h-8 md:h-10 w-auto object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Duradry */}
          <div className="flex items-center grayscale" title="Duradry">
            <img 
              src="https://www.dropbox.com/scl/fi/g5bqoihs3c4qaij8de293/Duradry.png?rlkey=mvvk6g6uc1lxlocrr7vt5qxcj&st=n7tw1k5i&raw=1" 
              alt="Duradry Logo" 
              className="h-7 md:h-9 w-auto object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Eagles */}
          <div className="flex items-center grayscale" title="Eagles">
            <img 
              src="https://www.dropbox.com/scl/fi/lle5tfnf03pl6eo03s8f8/Eagles.png?rlkey=zbntbrt5s9vpdgx1vg5z6hkbz&st=pjfx2ld3&raw=1" 
              alt="Eagles Logo" 
              className="h-8 md:h-10 w-auto object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Further */}
          <div className="flex items-center grayscale" title="Further">
            <img 
              src="https://www.dropbox.com/scl/fi/kqr7y0viesiexl23fgddh/Further.png?rlkey=pnpq7tybfowdjxs74f2y2yij4&st=i58t2em8&raw=1" 
              alt="Further Logo" 
              className="h-7 md:h-9 w-auto object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Insightful */}
          <div className="flex items-center grayscale" title="Insightful">
            <img 
              src="https://www.dropbox.com/scl/fi/wn4nte7f3qhcxgqhcme12/Insightful.png?rlkey=3xmyokosymcr145ce2owc4cs9&st=mlem9oif&raw=1" 
              alt="Insightful Logo" 
              className="h-8 md:h-10 w-auto object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>

        </div>
      </div>

    </section>
  );
}
