import React, { useState } from 'react';
import { 
  X, 
  Wind, 
  Flame, 
  Layers, 
  Clock, 
  Check, 
  Sparkles, 
  ShoppingBag, 
  Timer, 
  ShieldCheck, 
  Utensils 
} from 'lucide-react';

export default function ProductModal({ product, onClose, onOpenTimer, onWhereToBuy }) {
  const [activeCookTab, setActiveCookTab] = useState(
    product?.airFryerFriendly ? 'airFry' : 'deepFry'
  );

  if (!product) return null;

  const currentMethod = product.cookingMethods[activeCookTab] || product.cookingMethods.deepFry;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div 
        className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-stone-100 text-stone-700 flex items-center justify-center shadow-md transition-colors"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Top Hero */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Image banner */}
          <div className="md:col-span-5 relative aspect-4/3 md:aspect-auto h-56 md:h-full min-h-[220px] bg-stone-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span className={`text-xs font-bold text-white px-3 py-1 rounded-full shadow-md ${product.badgeColor || 'bg-orange-600'}`}>
                {product.badge}
              </span>
              <div className="bg-white/95 backdrop-blur-md p-1.5 rounded-lg shadow-md border border-stone-100 w-fit flex items-center justify-center">
                <div className={`w-3.5 h-3.5 border-2 rounded-xs flex items-center justify-center ${product.isVeg ? 'border-emerald-600' : 'border-rose-600'}`}>
                  <div className={`w-2 h-2 rounded-full ${product.isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                </div>
              </div>
            </div>

            <div className="absolute bottom-3 left-3 right-3 bg-stone-950/80 backdrop-blur-md p-2.5 rounded-xl text-white text-xs flex items-center justify-between">
              <span>Net Pack: <strong>{product.packSize}</strong></span>
              <span className="text-amber-400 font-bold">★ {product.rating} ({product.reviewsCount})</span>
            </div>
          </div>

          {/* Top Info */}
          <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-1">
                {product.subCategory}
              </div>
              <h2 className="text-2xl font-black text-stone-900 font-heading leading-tight">
                {product.name}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
                {product.longDesc}
              </p>

              {/* Price & Buy row */}
              <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-stone-600 font-bold uppercase">Price per pack</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-stone-900 font-heading">₹{product.price}</span>
                    <span className="text-xs text-stone-600 line-through">₹{product.originalPrice}</span>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                      Save ₹{product.originalPrice - product.price}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onWhereToBuy(product);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold text-xs shadow-md hover:from-orange-700 hover:to-amber-700 transition-all flex items-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Order Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Body: Tabs & Details */}
        <div className="p-6 sm:p-8 bg-stone-50/60 border-t border-stone-200/80 space-y-6">
          
          {/* Section: Cooking Guide Tabs */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-stone-900 font-heading flex items-center gap-2">
                <Utensils className="w-4 h-4 text-orange-600" />
                <span>How to Cook (No Thawing Required)</span>
              </h3>
              
              <button
                onClick={() => {
                  onClose();
                  onOpenTimer(product);
                }}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
              >
                <Timer className="w-3.5 h-3.5" />
                <span>Launch Live Timer</span>
              </button>
            </div>

            {/* Cooking Method Tabs */}
            <div className="grid grid-cols-3 gap-2 p-1 bg-stone-200/60 rounded-2xl">
              {product.airFryerFriendly && (
                <button
                  onClick={() => setActiveCookTab('airFry')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    activeCookTab === 'airFry'
                      ? 'bg-white text-cyan-800 shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <Wind className="w-3.5 h-3.5 text-cyan-600" />
                  <span>Air Fryer</span>
                </button>
              )}
              <button
                onClick={() => setActiveCookTab('deepFry')}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  activeCookTab === 'deepFry'
                    ? 'bg-white text-amber-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-amber-600" />
                <span>{product.id === 'malabar-porotta' ? 'Tawa Roast' : 'Deep Fry'}</span>
              </button>
              <button
                onClick={() => setActiveCookTab('ovenBake')}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  activeCookTab === 'ovenBake'
                    ? 'bg-white text-orange-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-orange-600" />
                <span>Oven / Bake</span>
              </button>
            </div>

            {/* Tab Instruction Content Box */}
            <div className="mt-3 p-4 rounded-2xl bg-white border border-stone-200 shadow-xs">
              <div className="flex items-center gap-4 mb-2 pb-2 border-b border-stone-100">
                <div className="text-xs">
                  <span className="text-stone-500 font-medium">Temperature: </span>
                  <strong className="text-orange-600 font-bold">{currentMethod.temp}</strong>
                </div>
                <div className="text-xs">
                  <span className="text-stone-500 font-medium">Cooking Time: </span>
                  <strong className="text-stone-900 font-bold">{currentMethod.time}</strong>
                </div>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                {currentMethod.instructions}
              </p>
            </div>
          </div>

          {/* Section: Nutrition Facts & Dipping Sauces in 2 columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Nutrition Box */}
            <div className="bg-white p-4 rounded-2xl border border-stone-200">
              <h4 className="text-xs font-bold text-stone-900 font-heading uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Nutritional Profile</span>
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-stone-50 p-2 rounded-xl">
                  <div className="text-stone-600 text-[10px]">Calories</div>
                  <div className="font-bold text-stone-900">{product.nutrition.calories}</div>
                </div>
                <div className="bg-stone-50 p-2 rounded-xl">
                  <div className="text-stone-600 text-[10px]">Protein</div>
                  <div className="font-bold text-emerald-700">{product.nutrition.protein}</div>
                </div>
                <div className="bg-stone-50 p-2 rounded-xl">
                  <div className="text-stone-600 text-[10px]">Carbohydrates</div>
                  <div className="font-bold text-stone-900">{product.nutrition.carbs}</div>
                </div>
                <div className="bg-stone-50 p-2 rounded-xl">
                  <div className="text-stone-600 text-[10px]">Good Fats</div>
                  <div className="font-bold text-stone-900">{product.nutrition.fat}</div>
                </div>
              </div>
            </div>

            {/* Pairings Box */}
            <div className="bg-white p-4 rounded-2xl border border-stone-200">
              <h4 className="text-xs font-bold text-stone-900 font-heading uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5 text-orange-600" />
                <span>Chef Dip Recommendations</span>
              </h4>
              <div className="space-y-1.5">
                {product.pairings.map((dip, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-stone-700 bg-orange-50/70 px-2.5 py-1.5 rounded-xl border border-orange-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                    <span className="font-medium">{dip}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Ingredients list */}
          <div className="bg-white p-4 rounded-2xl border border-stone-200 text-xs">
            <h4 className="font-bold text-stone-900 font-heading uppercase tracking-wider mb-1.5">
              100% Transparent Ingredients:
            </h4>
            <p className="text-stone-500 leading-relaxed text-[11px]">
              {product.ingredients.join(', ')}.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
