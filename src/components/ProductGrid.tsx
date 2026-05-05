import React from 'react';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { Card, CardContent } from '@/src/components/ui/card';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  index: number;
  onSelect: (product: Product) => void;
}

function ProductCard({ product, index, onSelect }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onClick={() => onSelect(product)}
      className="cursor-pointer"
    >
      <div className="group relative overflow-hidden bg-white/2 border border-white/10 transition-all duration-500">
        <div className="relative aspect-[3/4] overflow-hidden bg-white/5">
          {product.isNew && (
            <div className="absolute top-4 left-4 z-10 bg-brand-accent text-black px-2 py-0.5 text-[9px] uppercase font-black tracking-tighter">
              NEW DROP
            </div>
          )}
          
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100"
            referrerPolicy="no-referrer"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-80" />

          {/* Artistic Frame */}
          <div className="absolute inset-4 border-[0px] group-hover:border-[1px] border-brand-accent/40 transition-all duration-300 opacity-0 group-hover:opacity-100 pointer-events-none" />

          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex justify-between items-end mb-2">
              <div className="space-y-1">
                <span className="text-[9px] font-black text-brand-accent uppercase tracking-[0.2em] italic">
                  GEN_0{product.id}
                </span>
                <h3 className="artistic-italic text-2xl text-white leading-none">
                  {product.name}
                </h3>
              </div>
              <p className="text-white/50 text-sm font-light">
                ${product.price}
              </p>
            </div>
            
            <button 
              className="w-full bg-white text-black py-4 mt-4 font-black text-[10px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-accent"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, product.size[0]);
              }}
            >
              Secure Choice
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface ProductGridProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function ProductGrid({ products, onSelectProduct }: ProductGridProps) {
  return (
    <div className="flex-1">
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-48 text-center border border-dashed border-white/10">
          <ShoppingCart className="w-12 h-12 text-white/5 mb-4" />
          <h3 className="text-2xl artistic-italic text-white/20 uppercase tracking-widest">Null Result</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} onSelect={onSelectProduct} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
