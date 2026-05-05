import React from 'react';
import { Filters, Category } from '../types';
import { Label } from '@/src/components/ui/label';
import { Checkbox } from '@/src/components/ui/checkbox';
import { Slider } from '@/src/components/ui/slider';
import { Separator } from '@/src/components/ui/separator';
import { ScrollArea } from '@/src/components/ui/scroll-area';

interface SidebarProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

const CATEGORIES: Category[] = ['Performance', 'Lifestyle', 'Luxury', 'Limited Edition'];
const BRANDS = ['Aether', 'Velocity', 'Sovereign', 'Terra'];

export function Sidebar({ filters, setFilters }: SidebarProps) {
  const toggleCategory = (category: Category) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const toggleBrand = (brand: string) => {
    setFilters(prev => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand]
    }));
  };

  return (
    <aside className="w-72 flex-shrink-0 hidden lg:block sticky top-32 h-[calc(100vh-8rem)]">
      <ScrollArea className="h-full pr-8">
        <div className="space-y-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1 h-1 bg-brand-accent"></span>
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-black text-white/30">System Categories</h3>
            </div>
            <div className="space-y-4">
              {CATEGORIES.map(category => (
                <button 
                  key={category} 
                  onClick={() => toggleCategory(category)}
                  className={`flex items-center gap-3 group cursor-pointer transition-colors w-full text-left`}
                >
                  <span className={`h-[1px] bg-brand-accent transition-all duration-300 ${filters.categories.includes(category) ? 'w-8' : 'w-2 group-hover:w-4'}`}></span>
                  <span className={`text-xs uppercase tracking-widest ${filters.categories.includes(category) ? 'text-white font-bold' : 'text-white/40 group-hover:text-white'}`}>
                    {category}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
             <div className="flex items-center gap-2 mb-6">
              <span className="w-1 h-1 bg-brand-accent"></span>
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-black text-white/30">Brand Identification</h3>
            </div>
            <div className="space-y-4">
              {BRANDS.map(brand => (
                <button 
                  key={brand} 
                  onClick={() => toggleBrand(brand)}
                  className={`flex items-center gap-3 group cursor-pointer transition-colors w-full text-left`}
                >
                   <span className={`h-[1px] bg-brand-accent transition-all duration-300 ${filters.brands.includes(brand) ? 'w-8' : 'w-2 group-hover:w-4'}`}></span>
                   <span className={`text-xs uppercase tracking-widest ${filters.brands.includes(brand) ? 'text-white font-bold' : 'text-white/40 group-hover:text-white'}`}>
                    {brand}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
             <div className="flex items-center gap-2 mb-6">
              <span className="w-1 h-1 bg-brand-accent"></span>
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-black text-white/30">Value Range</h3>
            </div>
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <span className="text-[10px] artistic-italic text-brand-accent uppercase tracking-tighter">Min ${filters.priceRange[0]}</span>
                <span className="text-[10px] artistic-italic text-white/40 uppercase tracking-tighter">Max ${filters.priceRange[1]}</span>
              </div>
              <Slider
                defaultValue={filters.priceRange}
                max={500}
                step={10}
                onValueChange={(val) => setFilters(prev => ({ ...prev, priceRange: val as [number, number] }))}
                className="[&_.relative]:bg-white/10 [&_.bg-primary]:bg-brand-accent [&_[role=slider]]:bg-white [&_[role=slider]]:border-0"
              />
            </div>
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
}
