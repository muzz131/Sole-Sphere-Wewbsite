import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '@/src/components/ui/button';
import { MemberSignupModal } from './MemberSignupModal';

interface NavbarProps {
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onFilterCategory: (category: string | null) => void;
}

export function Navbar({ onOpenCart, onOpenSearch, onFilterCategory }: NavbarProps) {
  const { cartCount } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNavClick = (category: string | null) => {
    onFilterCategory(category);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-10 h-24 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden text-white">
            <Menu className="w-5 h-5" />
          </Button>
          <a href="/" className="text-3xl artistic-italic flex items-center gap-1">
            SOLE<span className="text-brand-accent italic">SPHERE</span>
          </a>
        </div>

        <div className="hidden md:flex items-center gap-12 text-[11px] uppercase tracking-[0.2em] font-medium">
          <button 
            onClick={() => handleNavClick(null)}
            className="text-brand-accent transition-colors underline underline-offset-8"
          >
            Collection
          </button>
          <button 
            onClick={() => handleNavClick('Performance')}
            className="hover:text-brand-accent transition-colors"
          >
            Performance
          </button>
          <button 
            onClick={() => handleNavClick('Limited Edition')}
            className="hover:text-brand-accent transition-colors"
          >
            Exclusives
          </button>
          <button 
            onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })}
            className="hover:text-brand-accent transition-colors"
          >
            About
          </button>
        </div>

        <div className="flex items-center gap-6">
          <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/10 text-white transition-colors" onClick={onOpenSearch}>
            <Search className="w-4 h-4" />
          </div>
          
          <div 
            onClick={() => setIsModalOpen(true)}
            className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/10 text-white transition-colors"
          >
            <User className="w-4 h-4" />
          </div>

          <div 
            onClick={onOpenCart}
            className="w-10 h-10 bg-brand-accent text-black rounded-full flex items-center justify-center font-bold text-sm cursor-pointer hover:bg-white transition-colors relative"
          >
            {cartCount.toString().padStart(2, '0')}
          </div>
        </div>
      </div>

      <MemberSignupModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </nav>
  );
}
