import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/src/components/ui/dialog';
import { motion } from 'motion/react';
import { Zap, Activity, Cpu, Shield, ArrowRight } from 'lucide-react';

interface WhitepaperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const specs = [
  { item: 'Kinetic Energy Conversion', value: '94.2%', stability: 'High' },
  { item: 'Atmospheric Drag Coeff', value: '0.12', stability: 'Optimal' },
  { item: 'Neural Grip Latency', value: '0.04ms', stability: 'Ultra' },
  { item: 'Pressure Threshold', value: '880kPa', stability: 'Extreme' },
];

export function WhitepaperModal({ isOpen, onClose }: WhitepaperModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl bg-[#0A0A0A] border-white/10 text-white p-0 overflow-hidden rounded-none">
        <DialogHeader className="sr-only">
          <DialogTitle>Engineering Whitepaper</DialogTitle>
          <DialogDescription>Technical specifications for the Gen.4 collection.</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-white/5 p-12 border-r border-white/5 space-y-8">
            <div className="flex items-center gap-4">
              <Zap className="w-8 h-8 text-brand-accent" />
              <h2 className="text-3xl artistic-italic uppercase">SPEC_01</h2>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-xs font-black tracking-[0.4em] text-white/40 uppercase">Performance Metrics</h3>
              <div className="space-y-4">
                {specs.map((spec, idx) => (
                  <div key={idx} className="flex items-center justify-between border-b border-white/5 pb-4">
                    <span className="text-[10px] font-medium text-white/60 uppercase">{spec.item}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-black text-brand-accent">{spec.value}</span>
                      <span className="text-[8px] bg-brand-accent/10 py-1 px-2 text-brand-accent rounded-full">{spec.stability}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-12 space-y-10">
            <div className="space-y-4">
              <h2 className="text-4xl artistic-italic uppercase leading-none">The Science of<br /><span className="text-brand-accent">Propulsion</span></h2>
              <p className="text-xs text-white/40 leading-relaxed uppercase tracking-widest leading-loose">
                Our proprietary Gen-4 Carbon Fiber skeletal structure is modeled using quantum fluid dynamics. Every stride is captured, calculated, and reclaimed through the oxygen-reactive foam core.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-white/5 p-4 bg-white/[0.02]">
                <Activity className="w-4 h-4 text-brand-accent mb-2" />
                <div className="text-[10px] font-black uppercase mb-1">Impact Lab</div>
                <div className="text-[8px] text-white/30 truncate">Verified by Tier 1</div>
              </div>
              <div className="border border-white/5 p-4 bg-white/[0.02]">
                <Cpu className="w-4 h-4 text-brand-accent mb-2" />
                <div className="text-[10px] font-black uppercase mb-1">Neural Core</div>
                <div className="text-[8px] text-white/30 truncate">Adaptive Mesh v4.2</div>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="w-full bg-white text-black py-4 font-black text-xs uppercase tracking-[0.4em] hover:bg-brand-accent transition-colors mt-auto"
            >
              CLOSE TERMINAL
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
