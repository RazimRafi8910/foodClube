import React from 'react';
import { 
  Flame, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  ShoppingBag
} from 'lucide-react';
import ProductCard from './ProductCard';
import { PRODUCTS_DATA } from '../data/productsData';

export default function ProductShowcase({ onSelectProduct, onOpenTimer, onWhereToBuy }) {
  // Top 3 bestsellers
  const bestsellers = [
    PRODUCTS_DATA[0], // Artisanal Punjabi Samosa
    PRODUCTS_DATA[1], // Crispy Oriental Veg Spring Rolls
    PRODUCTS_DATA[3], // Mozzarella & Jalapeño Poppers
  ];

  return (
    <section id="snacks" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Flame className="w-3.5 h-3.5 text-orange-600" />
            <span>Top Rated Delicacies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 tracking-tight font-heading">
            Our 3 Bestselling Snacks
          </h2>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            Crafted with farm-fresh ingredients, flash-frozen at -38°C to lock in authentic crunch. 
            Cook straight from the freezer in under 5 minutes with zero thawing.
          </p>
        </div>

        {/* 3 Bestseller Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-14">
          {bestsellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onOpenTimer={onOpenTimer}
              onWhereToBuy={onWhereToBuy}
            />
          ))}
        </div>

        {/* Bottom Banner for Instant Delivery */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white shadow-xl shadow-orange-500/15 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
              Instant 10-Min Delivery
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-heading">
              Craving These Golden Snacks Right Now?
            </h3>
            <p className="text-xs sm:text-sm text-orange-50 max-w-xl mt-1">
              Order on Blinkit, Zepto, or Swiggy Instamart and get them at your doorstep in sub-zero insulated bags within 10 minutes.
            </p>
          </div>

          <a
            href="#stores"
            className="shrink-0 px-6 py-3.5 rounded-2xl bg-stone-950 text-white hover:bg-white hover:text-stone-950 font-bold text-sm shadow-lg transition-all flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order on Quick Apps</span>
          </a>
        </div>

      </div>
    </section>
  );
}
