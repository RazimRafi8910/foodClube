import React, { useState } from 'react';
import { 
  Sparkles, 
  Clock, 
  Utensils, 
  Flame, 
  ChevronRight, 
  Download,
  CheckCircle2 
} from 'lucide-react';
import { DIP_PAIRINGS } from '../data/recipesData';

export default function RecipePairings({ onShowToast }) {
  const [expandedDip, setExpandedDip] = useState(null);

  const handleDownloadGuide = () => {
    if (onShowToast) {
      onShowToast({
        type: 'success',
        message: '🎉 Free "Artisanal Air-Fryer Snack & Dip Handbook" (PDF) sent to your downloads!'
      });
    }
  };

  return (
    <section id="recipes" className="py-20 bg-stone-50/70 relative border-t border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Gourmet Dip Pairings</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 tracking-tight font-heading">
              Elevate Your Snack Platter
            </h2>
            <p className="mt-2 text-stone-600 text-sm sm:text-base max-w-xl">
              Turn frozen snacks into a five-star dining experience with our chef-crafted 3-minute dips and sauces.
            </p>
          </div>

          <button
            onClick={handleDownloadGuide}
            className="self-start md:self-end px-5 py-3 rounded-2xl bg-white border border-stone-300 text-stone-800 hover:text-orange-600 hover:border-orange-300 shadow-sm text-xs sm:text-sm font-bold flex items-center gap-2 transition-all"
          >
            <Download className="w-4 h-4 text-orange-600" />
            <span>Download Free Party Platter Guide</span>
          </button>
        </div>

        {/* 3 Dip Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {DIP_PAIRINGS.map((dip) => {
            const isExpanded = expandedDip === dip.id;
            return (
              <div
                key={dip.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Image */}
                <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
                  <img
                    src={dip.image}
                    alt={dip.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-amber-300 text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {dip.tag}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-stone-800 text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md">
                    <Clock className="w-3 h-3 text-orange-600" />
                    <span>{dip.time}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold text-orange-600 uppercase tracking-wider mb-1">
                      {dip.spiciness}
                    </div>
                    <h3 className="text-lg font-bold text-stone-900 font-heading mb-2">
                      {dip.name}
                    </h3>

                    {/* Best with */}
                    <div className="mb-4 py-2 px-3 rounded-xl bg-orange-50/70 border border-orange-100 text-xs">
                      <span className="font-semibold text-stone-500">Pairs Best With: </span>
                      <strong className="text-orange-950">{dip.bestWith}</strong>
                    </div>

                    {/* Ingredients summary */}
                    <div className="text-xs text-stone-600 mb-3">
                      <div className="font-bold text-stone-800 mb-1">Ingredients:</div>
                      <ul className="space-y-1">
                        {dip.ingredients.slice(0, isExpanded ? dip.ingredients.length : 3).map((item, i) => (
                          <li key={i} className="flex items-center gap-1.5 text-stone-500">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      {!isExpanded && dip.ingredients.length > 3 && (
                        <span className="text-[11px] text-stone-600 font-medium italic mt-1 block">
                          +{dip.ingredients.length - 3} more ingredients...
                        </span>
                      )}
                    </div>

                    {/* Instructions if expanded */}
                    {isExpanded && (
                      <div className="mt-3 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-700 animate-fade-in">
                        <strong className="text-stone-900 block mb-1">How to make:</strong>
                        {dip.instructions}
                      </div>
                    )}
                  </div>

                  {/* Toggle button */}
                  <div className="mt-4 pt-3 border-t border-stone-100">
                    <button
                      onClick={() => setExpandedDip(isExpanded ? null : dip.id)}
                      className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center justify-between w-full"
                    >
                      <span>{isExpanded ? 'Hide Recipe Steps' : 'View Quick 2-Min Recipe'}</span>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
