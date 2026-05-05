import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KineticScroll } from './components/KineticScroll';
import { TechShowcase } from './components/TechShowcase';
import { ScrollReveal } from './components/ScrollReveal';
import { MemberSignupModal } from './components/MemberSignupModal';
import { Cursor } from './components/Cursor';
import { Sidebar } from './components/Sidebar';
import { ProductGrid } from './components/ProductGrid';
import { Cart } from './components/Cart';
import { CheckoutModal } from './components/CheckoutModal';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { CartProvider } from './context/CartContext';
import { products } from './data/products';
import { Filters, Product } from './types';
import { Toaster } from '@/src/components/ui/sonner';
import { Input } from '@/src/components/ui/input';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/src/components/ui/sheet';

import { ChatBot } from './components/ChatBot';

function Store() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    brands: [],
    priceRange: [0, 500],
    search: ''
  });

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = filters.categories.length === 0 || filters.categories.includes(p.category);
      const matchesBrand = filters.brands.length === 0 || filters.brands.includes(p.brand);
      const matchesPrice = p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1];
      const matchesSearch = p.name.toLowerCase().includes(filters.search.toLowerCase()) || 
                           p.brand.toLowerCase().includes(filters.search.toLowerCase());
      
      return matchesCategory && matchesBrand && matchesPrice && matchesSearch;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] font-sans antialiased text-white overflow-x-hidden">
      <Cursor />
      <div className="noise-overlay" />
      <Navbar 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenSearch={() => setIsSearchOpen(!isSearchOpen)} 
        onFilterCategory={(cat) => {
          setFilters(prev => ({
            ...prev,
            categories: cat ? [cat as any] : []
          }));
        }}
      />
      
      <main className="pt-24">
        <Hero onOpenShop={() => {
          document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
        }} />

        <KineticScroll />
        
        {/* Search Panel */}
        <AnimatePresence mode="wait">
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="sticky top-24 z-40 bg-[#0A0A0A] border-b border-white/5 overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-10 py-12">
                <div className="relative">
                  <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-6 text-brand-accent" />
                  <Input 
                    autoFocus
                    placeholder="INIT_SEARCH_SEQUENCE..."
                    value={filters.search}
                    onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                    className="w-full h-20 pl-16 pr-6 text-4xl artistic-italic tracking-tighter border-none bg-transparent focus-visible:ring-0 placeholder:text-white/10"
                  />
                  {filters.search && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="absolute right-0 top-1/2 -translate-y-1/2 text-white/20 hover:text-white"
                      onClick={() => setFilters(prev => ({ ...prev, search: '' }))}
                    >
                      <X className="w-6 h-6" />
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <section id="shop" className="max-w-7xl mx-auto px-10 py-32 relative">
          {/* Background Aesthetic Text */}
          <div className="bg-text opacity-[0.02] text-[15vw] top-1/2 -translate-y-1/2">COLLECTION</div>

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12 relative z-10">
            <div className="max-w-xl">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-brand-accent text-[10px] uppercase tracking-[0.4em] font-black italic mb-6 block border-l-2 border-brand-accent pl-4"
              >
                Catalog Scan
              </motion.span>
              <h2 className="text-6xl md:text-7xl artistic-italic tracking-tighter text-white uppercase">The Lab Drops</h2>
              <p className="text-white/20 font-medium mt-4 text-xs tracking-widest uppercase font-black">System output: {filteredProducts.length} high-fidelity matches</p>
            </div>

            <div className="flex items-center gap-4 lg:hidden w-full md:w-auto">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="w-full md:w-auto border-white/10 font-bold h-12 text-white hover:bg-white/5 uppercase tracking-widest text-[10px]">
                    <SlidersHorizontal className="w-4 h-4 mr-2 text-brand-accent" />
                    Access Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] bg-[#0A0A0A] border-white/5 text-white">
                  <SheetHeader className="mb-8">
                    <SheetTitle className="text-xl artistic-italic tracking-tighter text-white uppercase">FILTERS</SheetTitle>
                    <SheetDescription className="sr-only">
                      Adjust your search parameters to find the perfect pair.
                    </SheetDescription>
                  </SheetHeader>
                  <Sidebar filters={filters} setFilters={setFilters} />
                </SheetContent>
              </Sheet>
            </div>
          </div>

          <div className="flex gap-16 relative z-10">
            <Sidebar filters={filters} setFilters={setFilters} />
            <ProductGrid products={filteredProducts} onSelectProduct={setSelectedProduct} />
          </div>
        </section>

        <TechShowcase />

        <ScrollReveal width="100%">
          <section className="bg-white/2 py-48 overflow-hidden relative border-y border-white/5">
            <div className="max-w-7xl mx-auto px-10 relative z-10">
              <div className="bg-[#0A0A0A] border border-white/10 p-12 md:p-32 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full opacity-20">
                  <img 
                    src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1000" 
                    className="w-full h-full object-cover grayscale"
                    alt="Join us"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="relative z-10 max-w-lg">
                  <h2 className="text-5xl md:text-8xl artistic-italic text-white mb-10 tracking-tighter leading-[0.8] uppercase">
                    BECOME A<br />MEMBER
                  </h2>
                  <p className="text-white/40 mb-12 text-sm md:text-base font-medium leading-relaxed max-w-sm">
                    Join the elite circle. Get exclusive access to limited drops, early releases, and premium rewards. 
                  </p>
                  <button 
                    onClick={() => setIsMemberModalOpen(true)}
                    className="bg-brand-accent text-black px-12 py-6 font-black text-xs uppercase tracking-[0.4em] hover:bg-white transition-colors"
                  >
                    SECURE STATUS
                  </button>
                </div>
                {/* Background ID text */}
                <div className="absolute -bottom-10 -left-10 text-[10vw] font-black italic text-white/[0.03] pointer-events-none uppercase">MEMBERSHIP</div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        <MemberSignupModal isOpen={isMemberModalOpen} onClose={() => setIsMemberModalOpen(false)} />
        <ChatBot />
      </main>

      <footer className="bg-[#0A0A0A] border-t border-white/5 py-48 px-10 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-24 relative z-10">
          <div className="space-y-12">
            <a href="/" className="text-4xl artistic-italic flex items-center gap-2">
              SOLE<span className="text-brand-accent italic">SPHERE</span>
            </a>
            <p className="text-white/20 text-[10px] leading-loose font-black uppercase tracking-[0.3em]">
              Defining the apex of movement through technical precision and aesthetic absolute.
            </p>
          </div>
          
          <div>
            <h4 className="text-brand-accent text-[10px] uppercase tracking-[0.4em] font-black italic mb-10">System_Nodes</h4>
            <ul className="space-y-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
              <li><a href="#" className="hover:text-white transition-colors hover:italic">New_Drops</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:italic">Performance_Lab</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:italic">Archive</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:italic">Prototype_G</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-brand-accent text-[10px] uppercase tracking-[0.4em] font-black italic mb-10">Protocols</h4>
            <ul className="space-y-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
              <li><a href="#" className="hover:text-white transition-colors hover:italic">Logistics</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:italic">Exchange_P</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:italic">Track_Sequence</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:italic">Data_Privacy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-brand-accent text-[10px] uppercase tracking-[0.4em] font-black italic mb-10">Neural_Link</h4>
            <p className="text-[10px] text-white/20 mb-10 font-black uppercase tracking-widest leading-loose">
              Initiate sync for priority drop notifications.
            </p>
            <div className="space-y-4">
              <Input placeholder="INPUT_EMAIL_SEQ" className="border-white/10 bg-white/5 h-16 rounded-none font-black text-[10px] uppercase tracking-[0.3em] text-white focus-visible:ring-brand-accent" />
              <button className="w-full h-16 bg-white text-black font-black uppercase tracking-[0.4em] text-[10px] hover:bg-brand-accent transition-colors italic">SYNC_NOW</button>
            </div>
          </div>
        </div>

        <div className="absolute -bottom-16 -left-16 opacity-[0.03] select-none pointer-events-none">
          <span className="text-[25vw] artistic-italic leading-none text-white">SOLE SPHERE</span>
        </div>
      </footer>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }} 
      />
      
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />

      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <Toaster position="top-center" richColors theme="dark" />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Store />
    </CartProvider>
  );
}
