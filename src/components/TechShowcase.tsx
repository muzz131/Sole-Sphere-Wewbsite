import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, Zap, Shield, Cpu } from 'lucide-react';
import { WhitepaperModal } from './WhitepaperModal';

const specs = [
  { icon: Activity, title: 'KINETIC_CORE', detail: 'Energy return at 94.2% efficiency' },
  { icon: Zap, title: 'PLASMA_FOAM', detail: 'Micro-cellular structure for gravity-defying lift' },
  { icon: Cpu, title: 'NEURAL_GRIP', detail: 'Adaptive traction mapping on all surfaces' },
  { icon: Shield, title: 'AERO_SHIELD', detail: 'Atmospheric pressure stabilization' },
];

export function TechShowcase() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="bg-[#0A0A0A] py-40 overflow-hidden">
      <div className="max-w-7xl auto px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          <div className="relative group">
            {/* Background glowing rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[120%] aspect-square border border-brand-accent/20 rounded-full animate-float" style={{ animationDuration: '8s' }} />
              <div className="absolute w-[100%] aspect-square border border-white/5 rounded-full animate-float" style={{ animationDuration: '12s', animationDelay: '1s' }} />
            </div>

            <motion.div
              initial={{ opacity: 0, rotate: -5, scale: 0.9 }}
              whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1200" 
                alt="Tech Detail" 
                className="w-full grayscale hover:grayscale-0 transition-all duration-700 rounded-none border border-white/10"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating detail boxes */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-10 -right-10 bg-brand-accent p-6 text-black"
              >
                <div className="text-[10px] font-black uppercase tracking-[0.2em] mb-1">Status</div>
                <div className="text-xl artistic-italic">CALIBRATED</div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-12 -left-12 border border-white/20 bg-[#0A0A0A]/80 backdrop-blur-md p-6 text-white"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-px bg-brand-accent" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em]">Protocol_4.0</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className="space-y-16">
            <div className="space-y-6">
              <motion.span 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-brand-accent text-[10px] uppercase tracking-[0.4em] font-black italic border-r-2 border-brand-accent pr-4 text-right block"
              >
                Core Intelligence
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-6xl md:text-8xl artistic-italic leading-[0.8] uppercase text-white"
              >
                Engineering<br />
                <span className="text-white/20">The Absolute</span>
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {specs.map((spec, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="space-y-4 group p-6 border border-white/5 hover:border-brand-accent/40 transition-colors bg-white/[0.01]"
                >
                  <spec.icon className="w-6 h-6 text-brand-accent group-hover:scale-110 transition-transform" />
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white mb-2">{spec.title}</h3>
                    <p className="text-[10px] text-white/40 uppercase tracking-tighter leading-relaxed">{spec.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.button 
              whileHover={{ x: 10 }}
              onClick={() => setIsModalOpen(true)}
              className="text-brand-accent text-[10px] font-black uppercase tracking-[0.4em] italic flex items-center gap-4 group"
            >
              Review Whitepaper <Zap className="w-4 h-4 animate-pulse" />
            </motion.button>
          </div>

        </div>
      </div>

      <WhitepaperModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
