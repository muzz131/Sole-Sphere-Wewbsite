import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenShop: () => void;
}

export function Hero({ onOpenShop }: HeroProps) {
  return (
    <section className="relative h-screen min-h-[800px] flex items-center bg-[#0A0A0A] overflow-hidden selection:bg-brand-accent selection:text-black">
      {/* Background Large Text - Editorial Style */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.02] select-none pointer-events-none">
        <h2 className="text-[40vw] font-black tracking-tighter uppercase whitespace-nowrap leading-none">
          SPHERE
        </h2>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Typography & CTA */}
          <div className="lg:col-span-7 space-y-12">
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="w-24 h-px bg-brand-accent origin-left"
            />

            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-[10px] font-black uppercase tracking-[0.6em] text-white/40 mb-6 block">
                  Spring / Summer // 2026
                </span>
                <h1 className="text-7xl md:text-[140px] artistic-italic leading-[0.8] tracking-tighter uppercase text-white">
                  LIMITLESS<br />
                  <span className="text-brand-accent">MOTION</span>
                </h1>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="max-w-md space-y-12"
            >
              <p className="text-white/40 text-sm md:text-base leading-relaxed font-medium uppercase tracking-wider">
                Experience the convergence of performance engineering and avant-garde design. The new Sole Sphere Collection is here.
              </p>

              <div className="flex items-center gap-10">
                <button 
                  onClick={onOpenShop}
                  className="bg-white text-black px-12 py-6 font-black text-xs uppercase tracking-[0.4em] hover:bg-brand-accent transition-all duration-500 transform hover:-translate-y-1 flex items-center gap-4 group"
                >
                  Shop Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </button>
                
                <div className="hidden sm:flex flex-col gap-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">Limited Release</span>
                  <span className="text-[10px] font-medium uppercase tracking-widest text-white/30">Drop 04 // 500 Pairs</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Cinematic Image */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
              className="relative aspect-[4/5] overflow-hidden group"
            >
              <img 
                src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1000" 
                alt="Product Lifestyle" 
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[20px] border-[#0A0A0A] pointer-events-none" />
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -right-4 bg-brand-accent text-black p-4 rotate-90 origin-bottom-right"
              >
                <span className="text-[10px] font-black uppercase tracking-[0.4em] whitespace-nowrap">
                  AUTHENTIC_GEAR
                </span>
              </motion.div>
            </motion.div>

            {/* Accent Elements */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-white/5 -z-10 rounded-full" />
          </div>

        </div>
      </div>

      {/* Side Progress / Info */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-20 items-center">
        <div className="h-40 w-px bg-white/10 relative">
          <motion.div 
            animate={{ height: ['0%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-0 left-0 w-full bg-brand-accent"
          />
        </div>
        <span className="rotate-90 text-[8px] font-black tracking-[1em] text-white/20 uppercase whitespace-nowrap">
          ESTABLISHED_2026
        </span>
      </div>
    </section>
  );
}
