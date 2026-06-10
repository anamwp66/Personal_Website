import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize2, X, Terminal, Cpu, Info } from 'lucide-react';

interface KeynoteDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function KeynoteDialog({ isOpen, onClose }: KeynoteDialogProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(12); // start partway
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'Initializing creative render stream...',
    'Connecting to Komutual asset vaults...',
    'Establishing layout composites...',
  ]);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            if (progressInterval.current) clearInterval(progressInterval.current);
            return 0;
          }
          return prev + 0.5;
        });
      }, 150);
    } else {
      if (progressInterval.current) clearInterval(progressInterval.current);
    }
    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, [isPlaying]);

  // Append fake server/system signals to mock a terminal stream next to the keynote player
  useEffect(() => {
    let logInterval: NodeJS.Timeout;
    if (isPlaying) {
      const liveEvents = [
        'Stream frame received [240fps @ 4K]',
        'Sync status: OK (offset 0.002ms)',
        'Applying global CSS layout styles: Google Sans Flex',
        'Loading SVG vector asset composites: logo_mark.svg',
        'Constructing responsive layout grid viewports [768px, 1280px]',
        'Syncing Tailwind design tokens for active campaigns',
        'Refreshed illustration canvas in 4.5ms',
      ];
      logInterval = setInterval(() => {
        const nextLog = liveEvents[Math.floor(Math.random() * liveEvents.length)];
        setTerminalLogs((prev) => [...prev.slice(-6), `[${new Date().toLocaleTimeString()}] ${nextLog}`]);
      }, 3000);
    }
    return () => clearInterval(logInterval);
  }, [isPlaying]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-4xl border border-zinc-800 bg-zinc-950 rounded-2xl overflow-hidden shadow-2xl shadow-black"
        id="keynote_dialog_container"
      >
        {/* Header bar */}
        <div className="flex justify-between items-center bg-zinc-900 px-6 py-4 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FF2222]" />
              <span className="h-2 w-2 rounded-full bg-zinc-700" />
              <span className="h-2 w-2 rounded-full bg-zinc-800" />
            </div>
            <span className="text-[11px] font-mono text-zinc-400 ml-2">KOMUTUAL_STUDIO_REEL_2026.MP4</span>
          </div>
          <button 
            onClick={onClose}
            className="text-zinc-400 hover:text-white rounded-full p-1 hover:bg-zinc-800 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content Box */}
        <div className="grid grid-cols-1 lg:grid-cols-3">
          {/* Main Simulated Video Stream */}
          <div className="col-span-2 relative bg-black aspect-video flex flex-col justify-between p-4 group">
            
            {/* Visual Stream Mockup */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none overflow-hidden">
              {/* Dynamic waveform / graphic animation */}
              <div className="flex items-center gap-1.5 h-20">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      height: isPlaying ? [16, 64, 24, 72, 16][i % 5] : 12
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.2,
                      delay: i * 0.1,
                      ease: 'easeInOut'
                    }}
                    className="w-1.5 rounded-full bg-gradient-to-t from-zinc-700 via-zinc-400 to-white"
                  />
                ))}
              </div>
              <p className="text-[10px] uppercase tracking-widest font-mono text-zinc-500 mt-4">
                {isPlaying ? 'Streaming Audio Waveforms' : 'Streaming Paused'}
              </p>
            </div>

            {/* Video Controls overlay */}
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-zinc-400 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF2222] animate-pulse" />
              4K STREAM READY
            </div>

            {/* Empty space-filler for aspect maintaining */}
            <div className="flex-1" />

            {/* Interactive Player Controls */}
            <div className="z-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 rounded-xl">
               {/* Progress Slider */}
              <div className="relative w-full h-1 bg-zinc-800 rounded-full mb-4 cursor-pointer">
                <div 
                  className="absolute h-full bg-[#FF2222] rounded-full" 
                  style={{ width: `${progress}%` }}
                />
                <button 
                  className="absolute h-3 w-3 rounded-full bg-white border border-zinc-950 -top-1" 
                  style={{ left: `calc(${progress}% - 6px)` }}
                />
              </div>

              {/* Functional Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="bg-white/10 hover:bg-white/20 hover:scale-105 active:scale-95 text-white p-2 rounded-full transition-all cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </button>
                  <button 
                    onClick={() => setProgress(0)}
                    className="text-zinc-400 hover:text-white p-2 transition-colors cursor-pointer"
                    title="Restart"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setIsMuted(!isMuted)}
                      className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        setVolume(Number(e.target.value));
                        setIsMuted(false);
                      }}
                      className="w-16 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#FF2222]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4 text-[11px] font-mono text-zinc-400">
                  <span>02:35 / 15:40</span>
                  <button className="text-zinc-400 hover:text-white cursor-pointer">
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* System Telemetry Console Column */}
          <div className="border-t lg:border-t-0 p-5 bg-zinc-950 border-zinc-800 lg:border-l flex flex-col justify-between min-h-[220px]">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Terminal className="h-4 w-4 text-[#FF2222]" />
                <span className="text-[10px] font-mono font-bold tracking-wider text-zinc-300 uppercase">Interactive Logs</span>
              </div>
              <div className="space-y-1.5 font-mono text-[10px] text-zinc-400">
                {terminalLogs.map((log, i) => (
                  <div key={i} className="leading-relaxed border-l-2 border-zinc-800 pl-2">
                    {log}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-900 bg-zinc-900/40 p-3 rounded-lg flex gap-3 items-start">
              <Cpu className="h-4 w-4 text-zinc-400 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-[11px] font-semibold text-zinc-300">Creative Asset Pipeline</h5>
                <p className="text-[10px] text-zinc-500 leading-normal mt-0.5">
                  Komutual syncs typography scaling, layout grids, and original illustration layers instantly across web viewports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
