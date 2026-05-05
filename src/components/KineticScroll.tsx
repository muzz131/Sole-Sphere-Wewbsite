import React from 'react';
import { motion } from 'motion/react';

const words = ['VELOCITY', 'PRECISION', 'ABSURD_COMFORT', 'NEURAL_TECH', 'MAX_RESPONSE', 'AERO_FLUID'];

export function KineticScroll() {
  return (
    <div className="bg-[#0A0A0A] py-20 overflow-hidden border-y border-white/5 relative">
      {/* Dynamic scan line effect */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(0,240,255,0.03)_50%,transparent_100%)] animate-shimmer" style={{ animationDuration: '4s' }} />
      
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-16 pr-16"
        >
          {words.concat(words).map((word, idx) => (
            <div key={idx} className="flex items-center gap-16">
              <span className="text-7xl md:text-9xl artistic-italic text-white hover:text-brand-accent transition-colors cursor-default select-none">
                {word}
              </span>
              <div className="w-12 h-12 border-2 border-brand-accent rounded-full flex items-center justify-center shrink-0">
                <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="flex whitespace-nowrap mt-12 opacity-30">
        <motion.div 
          animate={{ x: [-1000, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-16 pr-16"
        >
          {words.concat(words).map((word, idx) => (
            <div key={idx} className="flex items-center gap-16">
              <span className="text-4xl md:text-6xl artistic-italic text-white hover:text-brand-accent transition-colors cursor-default select-none">
                {word}
              </span>
              <div className="w-[100px] h-px bg-white/20" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
