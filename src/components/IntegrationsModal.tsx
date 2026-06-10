import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Search, Network, Cloud, Sparkles, Layers, ShieldCheck, Database, Sliders, Cable } from 'lucide-react';

interface IntegrationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface IntegrationItem {
  id: string;
  name: string;
  category: 'design' | 'social' | 'brand';
  description: string;
  connected: boolean;
  icon: any;
}

export default function IntegrationsModal({ isOpen, onClose }: IntegrationsModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'design' | 'social' | 'brand'>('all');
  
  const [integrations, setIntegrations] = useState<IntegrationItem[]>([
    { id: 'figma-sync', name: 'Figma Live Design Tokens', category: 'design', description: 'Auto-sync active UI layouts, component systems, and color variables directly from Figma.', connected: true, icon: Database },
    { id: 'cc-vault', name: 'Adobe Creative Cloud', category: 'design', description: 'Import high-fidelity bespoke illustration components and customized vectors instantly.', connected: true, icon: Network },
    { id: 'ig-campaigns', name: 'Instagram Campaign Manager', category: 'social', description: 'Schedule and deploy bespoke visual cards, stories, and carousel layouts in real time.', connected: false, icon: Layers },
    { id: 'pinterest-mood', name: 'Pinterest Inspiration Hub', category: 'brand', description: 'Sync active client mood boards and branding reference systems effortlessly.', connected: true, icon: Cloud },
    { id: 'li-creator', name: 'LinkedIn Creator Network', category: 'social', description: 'Publish corporate designs, interface design walkthroughs, and studio perspectives.', connected: false, icon: Cable },
    { id: 'spline-3d', name: 'Spline Interactive Canvas', category: 'brand', description: 'Embed multi-structured 3D models and responsive web animations straight into mockups.', connected: true, icon: Sliders },
  ]);

  const toggleConnection = (id: string) => {
    setIntegrations(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, connected: !item.connected };
      }
      return item;
    }));
  };

  const filteredIntegrations = integrations.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-2xl border border-zinc-800 bg-zinc-950 rounded-2xl overflow-hidden shadow-2xl shadow-[#FF2222]/5 flex flex-col max-h-[85vh]"
        id="integrations_modal_container"
      >
        {/* Header bar */}
        <div className="flex justify-between items-center bg-zinc-900/60 px-6 py-4 border-b border-zinc-850">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#FF2222]" />
            <h3 className="text-sm font-medium font-sans text-white">Komutual Asset Channels & Design Integrations</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-zinc-400 hover:text-white rounded-full p-1.5 hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Filter and Search controls */}
        <div className="p-4 border-b border-zinc-900 bg-zinc-950/40 space-y-3 shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search available integrations and creative assets..."
              className="w-full bg-zinc-900 border border-zinc-805 rounded-xl py-2 pl-9 pr-4 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700"
            />
          </div>

          <div className="flex gap-2 text-[11px] font-medium">
            {(['all', 'design', 'social', 'brand'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full border capitalize cursor-pointer transition-all ${
                  activeCategory === cat
                    ? 'bg-[#FF2222] border-[#FF2222] text-white font-semibold'
                    : 'bg-zinc-900 border-zinc-805 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200'
                }`}
              >
                {cat === 'all' ? 'All Channels' : cat === 'design' ? 'Design Systems' : cat === 'social' ? 'Social campaigns' : 'Brand Experience'}
              </button>
            ))}
          </div>
        </div>

        {/* Integrations checklist body scrollable */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 max-h-[50vh]">
          {filteredIntegrations.length > 0 ? (
            filteredIntegrations.map((item) => {
              const Icon = item.icon;
              return (
                <div 
                  key={item.id}
                  className={`p-3.5 rounded-xl border flex items-start gap-4 transition-all ${
                    item.connected 
                      ? 'bg-zinc-900/40 border-[#FF2222]/20 shadow-sm shadow-[#FF2222]/5' 
                      : 'bg-zinc-900/10 border-zinc-900 opacity-75 hover:opacity-100 hover:bg-zinc-900/20'
                  }`}
                >
                  <div className={`p-2 rounded-lg border shrink-0 ${
                    item.connected 
                      ? 'bg-[#FF2222]/10 border-[#FF2222]/20 text-[#FF2222]' 
                      : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                       <h4 className="text-xs font-semibold text-zinc-200">{item.name}</h4>
                      <span className={`text-[9px] font-mono font-medium px-2 py-0.2 rounded-full uppercase ${
                        item.category === 'design' 
                          ? 'bg-[#FF2222]/10 text-[#FF2222]' 
                          : item.category === 'social' 
                            ? 'bg-zinc-800 text-zinc-300' 
                            : 'bg-zinc-900 border border-zinc-800 text-zinc-400'
                      }`}>
                        {item.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <button
                    onClick={() => toggleConnection(item.id)}
                    className={`shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-all cursor-pointer flex items-center gap-1 ${
                      item.connected
                        ? 'bg-[#FF2222]/10 border-[#FF2222]/10 hover:bg-red-500/10 hover:border-red-500/10 text-[#FF2222] hover:text-red-400'
                        : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 text-zinc-350 hover:text-white'
                    }`}
                  >
                    {item.connected ? (
                      <>
                        <Check className="h-3 w-3" /> Syncing
                      </>
                    ) : (
                      'Configure'
                    )}
                  </button>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12">
              <span className="text-zinc-600 block text-lg font-bold">No channels matched search</span>
              <p className="text-xs text-zinc-500 mt-1">Try another search string or select a different category filter.</p>
            </div>
          )}
        </div>

        {/* Footer info/guide */}
        <div className="p-4 bg-zinc-900 border-t border-zinc-850 shrink-0 flex items-center justify-between text-[11px] text-zinc-500">
          <div className="flex items-center gap-1.5 text-zinc-400">
            <ShieldCheck className="h-4 w-4 text-[#FF2222]" />
            <span>Encrypted creative workspace connection layers.</span>
          </div>
          <button 
            onClick={onClose}
            className="text-white hover:underline cursor-pointer font-semibold"
          >
            Finished Setup
          </button>
        </div>
      </motion.div>
    </div>
  );
}
