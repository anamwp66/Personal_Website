import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface CTASectionProps {
  onOpenDemo: () => void;
}

function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  gradient = "from-white/[0.08]",
}: {
  className?: string;
  delay?: number;
  width?: number;
  height?: number;
  rotate?: number;
  gradient?: string;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -150,
        rotate: rotate - 15,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotate: rotate,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 2.4,
        delay,
        ease: [0.23, 0.86, 0.39, 0.96],
        opacity: { duration: 1.2 },
      }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        style={{
          width,
          height,
        }}
        className="relative"
      >
        <div
          className={cn(
            "absolute inset-0 rounded-full",
            "bg-gradient-to-r to-transparent",
            gradient,
            "backdrop-blur-[2px] border-2 border-white/[0.12]",
            "shadow-[0_8px_32px_0_rgba(255,34,34,0.03)]",
            "after:absolute after:inset-0 after:rounded-full",
            "after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]"
          )}
        />
      </motion.div>
    </motion.div>
  );
}

export default function CTASection({ onOpenDemo }: CTASectionProps) {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay: 0.5 + i * 0.2,
        ease: [0.25, 0.4, 0.25, 1],
      },
    }),
  };

  return (
    <section id="cta" className="relative w-full min-h-[90vh] py-32 md:py-44 px-8 sm:px-12 md:px-16 lg:px-24 border-t border-white/[0.04] bg-[#030303] overflow-hidden flex items-center justify-center">
      
      {/* Intense dark background glow with organic ambient flow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF2222]/[0.03] via-transparent to-rose-500/[0.02] blur-3xl pointer-events-none" />
      
      {/* Subtle vertical stripes matching main website design grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:32px_100%] opacity-70 pointer-events-none" />

      {/* 
        Floating Capsule Pills Background Elements
        Utilizing the elegant geometric floating component with brand color alignment
      */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <ElegantShape
          delay={0.3}
          width={600}
          height={140}
          rotate={12}
          gradient="from-[#FF2222]/[0.12]"
          className="left-[-10%] md:left-[-5%] top-[10%] md:top-[15%]"
        />

        <ElegantShape
          delay={0.5}
          width={500}
          height={120}
          rotate={-15}
          gradient="from-rose-500/[0.10]"
          className="right-[-8%] md:right-[-2%] top-[60%] md:top-[65%]"
        />

        <ElegantShape
          delay={0.4}
          width={320}
          height={80}
          rotate={-8}
          gradient="from-rose-600/[0.08]"
          className="left-[4%] md:left-[8%] bottom-[8%] md:bottom-[12%]"
        />

        <ElegantShape
          delay={0.6}
          width={220}
          height={60}
          rotate={22}
          gradient="from-[#FF2222]/[0.10]"
          className="right-[12%] md:right-[18%] top-[8%] md:top-[12%]"
        />

        <ElegantShape
          delay={0.7}
          width={160}
          height={40}
          rotate={-25}
          gradient="from-white/[0.06]"
          className="left-[18%] md:left-[22%] top-[4%] md:top-[8%]"
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center flex flex-col items-center justify-center">
        
        {/* Centered Elegant Display Heading */}
        <motion.div 
          custom={1}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-[35px] font-sans font-normal tracking-tight text-white mb-6 md:mb-8 leading-tight text-center max-w-2xl mx-auto">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80">
              Let's craft your next{" "}
            </span>
            <span className="bg-clip-text text-transparent bg-gradient-[#FF2222] bg-gradient-to-r from-red-400 via-rose-300 to-rose-200 font-normal">
              digital masterpiece.
            </span>
          </h2>
        </motion.div>

        {/* Centered Descriptive Paragraph */}
        <motion.div 
          custom={2}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-base sm:text-lg md:text-xl text-white/40 mb-8 md:mb-12 leading-relaxed font-light tracking-wide max-w-xl mx-auto px-4 font-sans text-center">
            Crafting exceptional digital experiences through innovative design and cutting-edge technology.
          </p>
        </motion.div>

        {/* Interaction Action Button triggers the popup briefing form */}
        <motion.div 
          custom={3}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
        >
          <button 
            onClick={onOpenDemo}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-sm transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-xl shadow-black/40 cursor-pointer font-sans"
          >
            Start the Dialogue
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </motion.div>

      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/80 pointer-events-none" />
    </section>
  );
}
