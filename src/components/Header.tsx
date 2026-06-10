import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenDemo: () => void;
  onOpenKeynote: () => void;
}

export default function Header({ onOpenDemo, onOpenKeynote }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-white/[0.04] bg-[#030303]/75 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto w-full flex h-16 items-center px-8 sm:px-12 md:px-16 lg:px-24 justify-between relative">
        
        {/* Left Section - Logo always on the left edge */}
        <div className="flex items-center justify-start w-1/4">
          <a 
            href="#" 
            className="flex items-center cursor-pointer" 
            id="header_logo"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <img 
              src="https://www.dropbox.com/scl/fi/iscsslaavwj26tlvty0iy/Komutual.png?rlkey=yv9c65gtfsf5ujljlxahfhmch&st=djefe5sp&raw=1" 
              alt="Komutual Logo" 
              className="h-[14px] sm:h-[16px] w-auto object-contain" 
              referrerPolicy="no-referrer"
            />
          </a>
        </div>

        {/* Center Section - Simplified Landing Page Menu strictly in the center */}
        <div className="flex items-center justify-center flex-grow">
          {/* Desktop Navigation links */}
          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="#about"
              onClick={(e) => handleScroll(e, 'about')}
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors font-sans"
              id="nav_about_link"
            >
              About
            </a>
            <a 
              href="#services"
              onClick={(e) => handleScroll(e, 'services')}
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors font-sans"
              id="nav_services_link"
            >
              Services
            </a>
            <a 
              href="#work"
              onClick={(e) => handleScroll(e, 'work')}
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors font-sans"
              id="nav_work_link"
            >
              Work
            </a>
            <a 
              href="#team"
              onClick={(e) => handleScroll(e, 'team')}
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors font-sans"
              id="nav_team_link"
            >
              Team
            </a>

          </nav>

          {/* Mobile Menu indicator centered on mobile */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-zinc-400 hover:text-white text-xs font-semibold flex items-center gap-1 focus:outline-none bg-white/[0.03] border border-white/[0.08] px-3 py-1 rounded-full"
              id="mobile_menu_trigger"
            >
              <span>Menu</span>
              {mobileMenuOpen ? <X className="h-3 w-3" /> : <Menu className="h-3 w-3" />}
            </button>
          </div>
        </div>

        {/* Right Section - CTA Button / Action on the right edge */}
        <div className="flex items-center justify-end w-1/4">
          <button 
            onClick={onOpenDemo}
            className="text-[11px] sm:text-xs font-semibold text-white bg-[#FF2222] hover:bg-[#D91B1B] hover:scale-105 active:scale-95 transition-all px-4 py-1.5 rounded-full cursor-pointer shadow-lg shadow-[#FF2222]/10 font-sans whitespace-nowrap"
            id="get_in_touch_btn"
          >
            Start Project
          </button>
        </div>

      </div>

      {/* Simplified Mobile Nav overlay - centered text */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-white/[0.04] bg-[#030303] overflow-hidden flex flex-col items-center justify-center space-y-5 py-8"
            id="mobile_links_container"
          >
            <a 
              href="#about" 
              className="text-sm font-medium text-zinc-300 hover:text-white" 
              onClick={(e) => handleScroll(e, 'about')}
            >
              About
            </a>
            <a 
              href="#services" 
              className="text-sm font-medium text-zinc-300 hover:text-white" 
              onClick={(e) => handleScroll(e, 'services')}
            >
              Services
            </a>
            <a 
              href="#work" 
              className="text-sm font-medium text-zinc-300 hover:text-white" 
              onClick={(e) => handleScroll(e, 'work')}
            >
              Work
            </a>
            <a 
              href="#team" 
              className="text-sm font-medium text-zinc-300 hover:text-white" 
              onClick={(e) => handleScroll(e, 'team')}
            >
              Team
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
