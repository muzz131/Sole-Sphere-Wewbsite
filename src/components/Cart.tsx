import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, X, Plus, Minus, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { ScrollArea } from '@/src/components/ui/scroll-area';
import { Separator } from '@/src/components/ui/separator';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/src/components/ui/sheet';
import { motion, AnimatePresence } from 'motion/react';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function Cart({ isOpen, onClose, onCheckout }: CartProps) {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0 border-l border-white/5 bg-[#0A0A0A] text-white">
        <SheetHeader className="p-10 border-b border-white/5 bg-[#0A0A0A] sticky top-0 z-10">
          <SheetTitle className="flex items-center gap-4 text-2xl artistic-italic text-white">
            <ShoppingBag className="w-5 h-5 text-brand-accent" />
            STAGED <span className="text-white/20 font-light font-sans">({cartCount.toString().padStart(2, '0')})</span>
          </SheetTitle>
          <SheetDescription className="sr-only">
            Review your selected sneakers and prepare for checkout.
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 px-10">
          <div className="py-10 space-y-8">
            <AnimatePresence mode="popLayout" initial={false}>
              {cart.length === 0 ? (
                <motion.div 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   className="py-32 text-center"
                >
                  <div className="w-16 h-16 border border-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShoppingBag className="w-6 h-6 text-white/10" />
                  </div>
                  <h3 className="artistic-italic text-xl mb-2 text-white/40 uppercase">Null Collection</h3>
                  <button onClick={onClose} className="text-[10px] uppercase tracking-widest text-brand-accent font-black mt-8 hover:underline italic underline-offset-8">Return to Lab</button>
                </motion.div>
              ) : (
                cart.map(item => (
                  <motion.div
                    key={`${item.id}-${item.selectedSize}`}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex gap-6 group"
                  >
                    <div className="w-20 h-24 bg-white/5 border border-white/10 overflow-hidden flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-grayscale duration-500" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div className="space-y-1">
                        <div className="flex justify-between items-start">
                          <h4 className="artistic-italic text-lg text-white leading-none">{item.name}</h4>
                          <button 
                            className="text-white/20 hover:text-brand-accent transition-colors"
                            onClick={() => removeFromCart(item.id, item.selectedSize)}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[9px] font-black text-brand-accent uppercase tracking-widest italic">{item.brand} • SIZE {item.selectedSize}</p>
                      </div>
                      <div className="flex justify-between items-end">
                        <div className="flex items-center gap-4">
                          <button 
                            className="text-white/20 hover:text-white"
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-light font-mono text-white/60">{item.quantity}</span>
                          <button 
                            className="text-white/20 hover:text-white"
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-light text-white/50">${item.price * item.quantity}</span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </ScrollArea>

        {cart.length > 0 && (
          <div className="p-10 border-t border-white/5 bg-[#0A0A0A]">
            <div className="w-full space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/30">
                  <span>Gross Value</span>
                  <span>${cartTotal}</span>
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-brand-accent">
                  <span>Priority Shipping</span>
                  <span>Secure_Comped</span>
                </div>
                <div className="h-px bg-white/5 my-4" />
                <div className="flex justify-between text-2xl artistic-italic text-white">
                  <span>TOTAL_VAL</span>
                  <span>${cartTotal}</span>
                </div>
              </div>
              
              <button 
                className="w-full bg-white text-black py-6 font-black text-xs uppercase tracking-[0.4em] hover:bg-brand-accent transition-colors flex items-center justify-center gap-4"
                onClick={onCheckout}
              >
                PROCEED TO CHECKOUT
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
