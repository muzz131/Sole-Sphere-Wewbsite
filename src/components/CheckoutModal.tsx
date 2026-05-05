import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/src/components/ui/dialog';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { useCart } from '../context/CartContext';
import { CheckCircle2, ShieldCheck, CreditCard, Truck, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 'info' | 'shipping' | 'payment' | 'success';

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { cartTotal, clearCart } = useCart();
  const [step, setStep] = useState<Step>('info');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleNext = () => {
    if (step === 'info') setStep('shipping');
    else if (step === 'shipping') setStep('payment');
    else if (step === 'payment') {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setStep('success');
        clearCart();
        toast.success("Order placed successfully!");
      }, 2000);
    }
  };

  const steps = [
    { id: 'info', icon: User, label: 'Info' },
    { id: 'shipping', icon: Truck, label: 'Ship' },
    { id: 'payment', icon: CreditCard, label: 'Pay' },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[550px] p-0 overflow-hidden border border-white/10 bg-[#0A0A0A] rounded-none">
        <div className="bg-[#0A0A0A] p-12 text-white border-b border-white/5">
          <div className="flex items-center justify-between mb-12">
            <DialogHeader>
              <DialogTitle className="text-4xl artistic-italic text-white">SECURE_PROC</DialogTitle>
              <DialogDescription className="sr-only">
                Complete your purchase securely via our encrypted terminal.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center gap-2 text-[9px] font-black text-brand-accent uppercase tracking-[0.4em]">
              <ShieldCheck className="w-3 h-3" />
              ENCRYPTED
            </div>
          </div>

          <div className="flex justify-between relative px-2">
            <div className="absolute top-4 left-0 right-0 h-[1px] bg-white/5" />
            {steps.map((s, idx) => {
              const Icon = s.icon;
              const isPast = steps.findIndex(st => st.id === step) > idx || step === 'success';
              const isCurrent = s.id === step;
              
              return (
                <div key={s.id} className="relative z-10 flex flex-col items-center gap-3">
                  <div className={`w-8 h-8 flex items-center justify-center border transition-all duration-500 rounded-full ${
                    isPast || isCurrent ? 'bg-white border-white text-black' : 'bg-[#0A0A0A] border-white/10 text-white/20'
                  }`}>
                    {isPast ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-3.5 h-3.5" />}
                  </div>
                  <span className={`text-[8px] uppercase font-black tracking-[0.2em] transition-colors ${
                    isCurrent ? 'text-brand-accent' : 'text-white/20'
                  }`}>{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-12 bg-[#0A0A0A] min-h-[450px] flex flex-col">
          <AnimatePresence mode="wait">
            {step === 'info' && (
              <motion.div 
                key="info"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6 flex-1"
              >
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[9px] uppercase font-black text-white/30 tracking-[0.2em]">Given Name</Label>
                    <Input className="border-white/10 bg-white/2 h-14 rounded-none text-white focus-visible:ring-brand-accent" placeholder="STARK" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[9px] uppercase font-black text-white/30 tracking-[0.2em]">Surname</Label>
                    <Input className="border-white/10 bg-white/2 h-14 rounded-none text-white focus-visible:ring-brand-accent" placeholder="ANTHONY" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[9px] uppercase font-black text-white/30 tracking-[0.2em]">Communication</Label>
                  <Input type="email" className="border-white/10 bg-white/2 h-14 rounded-none text-white focus-visible:ring-brand-accent" placeholder="TONY@STARK.LAB" />
                </div>
              </motion.div>
            )}

            {step === 'shipping' && (
              <motion.div 
                key="shipping"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6 flex-1"
              >
                <div className="space-y-2">
                  <Label className="text-[9px] uppercase font-black text-white/30 tracking-[0.2em]">Drop Location</Label>
                  <Input className="border-white/10 bg-white/2 h-14 rounded-none text-white focus-visible:ring-brand-accent" placeholder="STARK TOWER, NEW YORK" />
                </div>
                <div className="p-6 bg-white/[0.03] border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Truck className="w-5 h-5 text-brand-accent" />
                    <div className="space-y-0.5">
                      <p className="font-black text-[10px] uppercase tracking-widest text-white">Express Vector</p>
                      <p className="text-[9px] text-white/30 uppercase tracking-tighter">ETA: 48-72 HOURS</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-brand-accent uppercase tracking-widest">COMPED</span>
                </div>
              </motion.div>
            )}

            {step === 'payment' && (
              <motion.div 
                key="payment"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6 flex-1"
              >
                <div className="space-y-2">
                  <Label className="text-[9px] uppercase font-black text-white/30 tracking-[0.2em]">Credit Token</Label>
                  <Input className="border-white/10 bg-white/2 h-14 rounded-none text-white focus-visible:ring-brand-accent font-mono" placeholder="XXXX XXXX XXXX XXXX" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <Input className="border-white/10 bg-white/2 h-14 rounded-none text-white focus-visible:ring-brand-accent font-mono" placeholder="MM/YY" />
                  <Input className="border-white/10 bg-white/2 h-14 rounded-none text-white focus-visible:ring-brand-accent font-mono" placeholder="CVV" />
                </div>
                <div className="flex items-center justify-between p-6 bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Total Transaction</span>
                  <span className="text-3xl artistic-italic text-brand-accent">${cartTotal}</span>
                </div>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center space-y-8 flex-1"
              >
                <div className="w-20 h-20 bg-brand-accent/10 border border-brand-accent/20 rounded-full flex items-center justify-center text-brand-accent">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-3">
                  <h2 className="text-3xl artistic-italic text-white">ORDER_LOGGED</h2>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest max-w-[280px] leading-loose">Transaction finalized. Prepare for delivery synchronization.</p>
                </div>
                <button 
                  className="w-full bg-white text-black py-6 font-black text-xs uppercase tracking-[0.3em] hover:bg-brand-accent transition-colors"
                  onClick={onClose}
                >
                  Return to Matrix
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {step !== 'success' && (
            <div className="mt-12 flex gap-4">
              {step !== 'info' && (
                <button 
                  className="flex-1 border border-white/10 text-white py-6 font-black text-[10px] uppercase tracking-widest hover:bg-white/5 transition-colors"
                  onClick={() => setStep(step === 'payment' ? 'shipping' : 'info')}
                >
                  PREV
                </button>
              )}
              <button 
                className="flex-[2] bg-white text-black py-6 font-black text-[10px] uppercase tracking-widest hover:bg-brand-accent transition-colors disabled:opacity-50"
                onClick={handleNext}
                disabled={isProcessing}
              >
                {isProcessing ? "PROCESSING..." : step === 'payment' ? "FINALIZE TRANSACTION" : "NEXT_STEP"}
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
