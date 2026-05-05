import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/src/components/ui/dialog';
import { Input } from '@/src/components/ui/input';
import { Zap, ShieldCheck, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MemberSignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MemberSignupModal({ isOpen, onClose }: MemberSignupModalProps) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setStep(2);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      if(!open) {
        onClose();
        setTimeout(() => setStep(1), 300);
      }
    }}>
      <DialogContent className="max-w-md bg-[#0A0A0A] border-white/10 text-white p-12 rounded-none">
        <DialogHeader className="sr-only">
          <DialogTitle>Become a Member</DialogTitle>
          <DialogDescription>Join Sole Sphere Elite for exclusive drops.</DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <div className="w-12 h-px bg-brand-accent" />
                <h2 className="text-4xl artistic-italic uppercase tracking-tighter">SECURE<br />ACCESS</h2>
                <p className="text-white/40 text-xs uppercase tracking-widest leading-relaxed">
                  Join the elite. Enter your neural identifier to receive priority staging for the Next Drop.
                </p>
              </div>

              <form onSubmit={handleSignup} className="space-y-6 text-left">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60">Identifier (Email)</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <Input 
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="USER@DOMAIN.COM"
                      className="bg-white/5 border-white/10 rounded-none h-14 pl-12 text-xs font-mono tracking-widest placeholder:text-white/10 focus:border-brand-accent transition-colors"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-brand-accent text-black py-6 font-black text-xs uppercase tracking-[0.4em] hover:bg-white transition-colors"
                >
                  INITIALIZE STATUS
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-10 py-10 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 border border-brand-accent rounded-full flex items-center justify-center relative">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="bg-brand-accent rounded-full p-4"
                >
                  <ShieldCheck className="w-8 h-8 text-black" />
                </motion.div>
                <div className="absolute inset-0 border border-brand-accent rounded-full animate-ping opacity-20" />
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl artistic-italic tracking-tighter">STATUS_SECURED</h2>
                <p className="text-[10px] text-white/40 uppercase tracking-widest max-w-[240px] leading-relaxed mx-auto">
                  Credentials verified. You've been allocated a slot in the next priority window for {email}.
                </p>
              </div>

              <button 
                onClick={onClose}
                className="text-brand-accent text-[10px] font-black uppercase tracking-[0.4em] italic hover:text-white transition-colors"
              >
                RETURN_TO_TERMINAL
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
