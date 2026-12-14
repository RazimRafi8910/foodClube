import React from 'react';
import { 
  Flame, 
  Wind, 
  Layers, 
  Sparkles, 
  Clock, 
  Eye, 
  ShoppingBag,
  Timer
} from 'lucide-react';

export default function ProductCard({ product, onSelect, onOpenTimer, onWhereToBuy }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-md hover:shadow-xl hover:border-orange-200 transition-all duration-300 flex flex-col group">
      
      {/* Product Image Box */}
      <div className="relative aspect-4/3 overflow-hidden bg-stone-100 cursor-pointer" onClick={() => onSelect(product)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Veg / Non-Veg Indicator */}
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md p-1.5 rounded-lg shadow-md border border-stone-100 flex items-center justify-center">
          <div className={`w-3.5 h-3.5 border-2 rounded-xs flex items-center justify-center ${product.isVeg ? 'border-emerald-600' : 'border-rose-600'}`}>
            <div className={`w-2 h-2 rounded-full ${product.isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
          </div>
        </div>

        {/* Badge Pill */}
        {product.badge && (
          <div className="absolute top-3 right-3">
            <span className={`text-[11px] font-bold text-white px-2.5 py-1 rounded-full shadow-md ${product.badgeColor || 'bg-orange-600'}`}>
              {product.badge}
            </span>
          </div>
        )}

        {/* Ready in Time pill overlay */}
        <div className="absolute bottom-3 left-3 bg-stone-900/85 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md">
          <Clock className="w-3 h-3 text-amber-400" />
          <span>Ready in {product.prepTime}</span>
        </div>

        {/* Air Fryer Tag if applicable */}
        {product.airFryerFriendly && (
          <div className="absolute bottom-3 right-3 bg-cyan-600/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 shadow-md">
            <Wind className="w-3 h-3" />
            <span>Air-Fryer Ready</span>
          </div>
        )}

        {/* Hover Quick View Overlay */}
        <div className="absolute inset-0 bg-stone-950/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onSelect(product);
            }}
            className="bg-white/95 text-stone-900 px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-1.5 hover:bg-orange-600 hover:text-white transition-all transform translate-y-2 group-hover:translate-y-0"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View &amp; Recipe</span>
          </button>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Subcategory & Rating */}
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
            <span className="font-semibold text-orange-600 uppercase tracking-wider text-[11px]">
              {product.subCategory}
            </span>
            <span className="flex items-center gap-1 font-bold text-stone-800">
              <span className="text-amber-500">★</span>
              <span>{product.rating}</span>
              <span className="text-stone-600 text-[11px]">({product.reviewsCount})</span>
            </span>
          </div>

          {/* Product Name */}
          <h3 
            onClick={() => onSelect(product)}
            className="text-base sm:text-lg font-bold text-stone-900 group-hover:text-orange-600 transition-colors font-heading cursor-pointer leading-snug line-clamp-1"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="mt-1.5 text-xs text-stone-500 line-clamp-2 leading-relaxed">
            {product.shortDesc}
          </p>

          {/* Pack Details */}
          <div className="mt-3 py-2 px-3 rounded-xl bg-stone-50 border border-stone-100 text-xs text-stone-600 flex items-center justify-between">
            <span className="font-medium text-stone-500">Net Pack Size:</span>
            <span className="font-bold text-stone-800">{product.packSize}</span>
          </div>

          {/* Cooking Method Icons */}
          <div className="mt-3 flex items-center gap-2">
            <span className="text-[11px] font-semibold text-stone-600">Cook Via:</span>
            <div className="flex items-center gap-1.5">
              <span 
                className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200/60"
                title="Deep Fry in 4-6 mins"
              >
                🍳 Deep Fry
              </span>
              {product.airFryerFriendly && (
                <span 
                  className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-800 border border-cyan-200/60"
                  title="Air Fry in 8-12 mins"
                >
                  🌬️ Air Fry
                </span>
              )}
              <span 
                className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-orange-50 text-orange-800 border border-orange-200/60"
                title="Oven Bake"
              >
                🥪 Bake
              </span>
            </div>
          </div>
        </div>

        {/* Pricing & Actions */}
        <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-[10px] text-stone-600 uppercase font-semibold">MRP (Incl. Taxes)</div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-stone-900 font-heading">₹{product.price}</span>
              <span className="text-xs text-stone-600 line-through">₹{product.originalPrice}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onSelect(product)}
              className="px-3 py-2 text-xs font-bold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors"
              title="View full recipe and cooking instructions"
            >
              Recipe
            </button>
            <button
              onClick={() => onWhereToBuy(product)}
              className="px-3.5 py-2 text-xs font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 rounded-xl shadow-xs transition-all flex items-center gap-1"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Buy</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
