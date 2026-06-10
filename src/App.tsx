import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import BackgroundGrid from './components/BackgroundGrid';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import ServicesSection from './components/ServicesSection';
import OurWork from './components/OurWork';
import OurTeam from './components/OurTeam';
import CTASection from './components/CTASection';
import FooterSection from './components/FooterSection';
import KeynoteDialog from './components/KeynoteDialog';
import DemoScheduler from './components/DemoScheduler';
import IntegrationsModal from './components/IntegrationsModal';

export default function App() {
  // Global modal overlay states
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isKeynoteOpen, setIsKeynoteOpen] = useState(false);
  const [isIntegrationsOpen, setIsIntegrationsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden SelectionHighlight"
    >
      
      {/* Interactive mouse-tracking background grid meshes */}
      <BackgroundGrid />

      {/* Modern navigation layer */}
      <Header 
        onOpenDemo={() => setIsDemoOpen(true)}
        onOpenKeynote={() => setIsKeynoteOpen(true)}
      />

      {/* Primary Landing / Showcase Section */}
      <main className="flex-grow">
        <Hero 
          onOpenDemo={() => setIsDemoOpen(true)}
          onOpenIntegrations={() => setIsIntegrationsOpen(true)}
          onOpenKeynote={() => setIsKeynoteOpen(true)}
        />
        <AboutUs />
        <ServicesSection />
        <OurWork />
        <OurTeam />
        <CTASection onOpenDemo={() => setIsDemoOpen(true)} />
      </main>

      {/* Modern Custom Studio Footer */}
      <FooterSection />

      {/* Dynamic Overlays / Dialog boxes managed via robust Framer/Motion Presence layer */}
      <AnimatePresence>
        {isDemoOpen && (
          <DemoScheduler 
            isOpen={isDemoOpen} 
            onClose={() => setIsDemoOpen(false)} 
          />
        )}

        {isKeynoteOpen && (
          <KeynoteDialog
            isOpen={isKeynoteOpen}
            onClose={() => setIsKeynoteOpen(false)}
          />
        )}

        {isIntegrationsOpen && (
          <IntegrationsModal
            isOpen={isIntegrationsOpen}
            onClose={() => setIsIntegrationsOpen(false)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
