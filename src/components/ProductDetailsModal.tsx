import React from 'react';
import { Product } from '../types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/src/components/ui/dialog';
import { X, ShoppingCart, Info, Activity, Globe, Box } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { ThreeViewer } from './ThreeViewer';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailsModal({ product, onClose }: ProductDetailsModalProps) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = React.useState<number | null>(null);
  const [viewMode, setViewMode] = React.useState<'image' | '3d'>('image');

  if (!product) return null;

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-6xl p-0 overflow-hidden bg-[#0A0A0A] border-white/10 rounded-none h-[90vh] sm:h-auto">
        <DialogHeader className="sr-only">
          <DialogTitle>{product.name}</DialogTitle>
          <DialogDescription>{product.description}</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 h-full">
          {/* Left: Visual Area */}
          <div className="relative h-[400px] md:h-[600px] bg-[#0A0A0A] border-b md:border-b-0 md:border-r border-white/5 group">
            <AnimatePresence mode="wait">
              {viewMode === '3d' ? (
                <motion.div 
                  key="3d"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full"
                >
                  <ThreeViewer />
                </motion.div>
              ) : (
                <motion.div 
                  key="image"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full relative"
                >
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent pointer-events-none" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* View Toggle */}
            <div className="absolute bottom-8 left-8 flex items-center gap-2 z-10">
              <button 
                onClick={() => setViewMode('image')}
                className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                  viewMode === 'image' ? 'bg-white text-black' : 'bg-white/5 text-white/40 hover:bg-white/10'
                }`}
              >
                VISUAL
              </button>
              <button 
                onClick={() => setViewMode('3d')}
                className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                  viewMode === '3d' ? 'bg-brand-accent text-black' : 'bg-white/5 text-white/40 hover:bg-white/10'
                }`}
              >
                MATRIX_3D
              </button>
            </div>
            <button 
              onClick={onClose}
              className="absolute top-6 left-6 w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/5 transition-colors z-50 lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Right: Details */}
          <div className="p-10 md:p-16 flex flex-col justify-between bg-[#0A0A0A] relative overflow-y-auto">
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-brand-accent text-[10px] font-black uppercase tracking-[0.4em] italic leading-none">
                    TECH_SPEC_V{product.id}
                  </span>
                  <div className="h-px flex-1 bg-white/5" />
                </div>
                <h2 className="text-5xl lg:text-7xl artistic-italic text-white uppercase leading-none">
                  {product.name}
                </h2>
                <p className="text-brand-accent artistic-italic text-2xl">${product.price}</p>
              </div>

              <p className="text-white/40 text-sm leading-relaxed max-w-md font-medium tracking-wide">
                {product.description}
              </p>

              <div className="grid grid-cols-2 gap-8 py-8 border-y border-white/5">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white/30">
                    <Activity className="w-3 h-3" />
                    <span className="text-[9px] font-black uppercase tracking-widest">Performance</span>
                  </div>
                  <p className="text-xs text-white font-bold uppercase tracking-tight">Elite Grade</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white/30">
                    <Globe className="w-3 h-3" />
                    <span className="text-[9px] font-black uppercase tracking-widest">Trajectory</span>
                  </div>
                  <p className="text-xs text-white font-bold uppercase tracking-tight">Omni-Directional</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Select Vector Size</label>
                  <button 
                    onClick={() => alert("Size Recommendation: Our 'Matrix Fit' runs true to size. For High-Performance maneuvers, consider a 0.5 size reduction for a locked-in feel.")}
                    className="text-[9px] text-brand-accent font-black italic hover:underline"
                  >
                    SIZE_GUIDE.PDF
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {product.size.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`h-12 flex items-center justify-center text-sm font-black transition-all ${
                        selectedSize === s 
                          ? 'bg-brand-accent text-black scale-95' 
                          : 'bg-white/5 text-white/40 border border-white/5 hover:border-white/20'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <button 
                onClick={() => {
                  if (selectedSize) {
                    addToCart(product, selectedSize);
                    onClose();
                  }
                }}
                disabled={!selectedSize}
                className="flex-1 bg-white text-black py-6 font-black text-xs uppercase tracking-[0.4em] hover:bg-brand-accent transition-colors flex items-center justify-center gap-3 disabled:opacity-30 disabled:cursor-not-allowed group"
              >
                INITIATE ACQUISITION
                <ShoppingCart className="w-4 h-4 transition-transform group-hover:scale-110" />
              </button>
            </div>
            
            {/* Background ID text */}
            <div className="absolute -bottom-10 -right-10 text-[10vw] font-black italic text-white/[0.02] pointer-events-none uppercase select-none">
              {product.brand}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
