import React, { useState } from 'react';
import { 
  Snowflake, 
  ShieldCheck, 
  Clock, 
  Leaf, 
  Check, 
  X, 
  Sparkles, 
  Layers, 
  ArrowRight 
} from 'lucide-react';

export default function QualityTech() {
  const [activeTab, setActiveTab] = useState('tech');

  const pillars = [
    {
      icon: <Snowflake className="w-6 h-6 text-cyan-600" />,
      tag: '-38°C Cryo-Lock',
      title: 'Individual Quick Freezing (IQF)',
      desc: 'Instead of slow conventional freezing that creates large jagged ice crystals and ruptures food cell walls, our IQF technology chills each individual piece to -38°C in under 18 minutes. Cellular moisture stays locked, so pastry turns shatter-crisp and fillings stay steaming and juicy when heated.',
      color: 'border-cyan-100 bg-cyan-50/40'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      tag: '100% Clean Label',
      title: 'Zero Artificial Preservatives',
      desc: 'Nature has given us the greatest preservative of all: sub-zero cold. Because temperature arrests microbial activity completely, we do not need benzoates, sorbates, synthetic food stabilizers, or artificial coloring. Just wholesome ingredients.',
      color: 'border-emerald-100 bg-emerald-50/40'
    },
    {
      icon: <Clock className="w-6 h-6 text-amber-600" />,
      tag: 'Zero Thaw Needed',
      title: 'Effortless 5-Minute Prep',
      desc: 'No defrosting, no microwave soaking, and no waiting hours on weekends. Simply take out what you want to eat, drop straight into hot oil, air fryer, or pan, and serve piping hot golden snacks to guests in 5 to 8 minutes.',
      color: 'border-amber-100 bg-amber-50/40'
    },
    {
      icon: <Leaf className="w-6 h-6 text-orange-600" />,
      tag: 'Within 4 Hours',
      title: 'Farm-To-Freezer Freshness',
      desc: 'Vegetables, herbs, and meats are harvested and brought to our certified clean-room facilities within 4 hours. Blanched, spiced according to ancestral culinary traditions, and flash-frozen immediately at peak nutritional ripeness.',
      color: 'border-orange-100 bg-orange-50/40'
    }
  ];

  const comparisonData = [
    {
      feature: 'Artificial Preservatives Added',
      foodclube: '0% (Completely Preservative-Free)',
      packagedChilled: 'High (Sodium Benzoate, Nitrites)',
      homemade: '0% (Preservative-free)'
    },
    {
      feature: 'Prep & Cooking Time',
      foodclube: '5 Minutes (Direct from Freezer)',
      packagedChilled: '10-15 Minutes',
      homemade: '90-120 Minutes of Mess & Rolling'
    },
    {
      feature: 'Crunch & Texture Consistency',
      foodclube: '100% Uniform Shatter-Crisp (IQF)',
      packagedChilled: 'Often Soggy / Oil-Heavy',
      homemade: 'Variable / Depends on Oil Temp'
    },
    {
      feature: 'Freezer Shelf Life',
      foodclube: '9-12 Months at -18°C',
      packagedChilled: '3-5 Days (Spoils quickly)',
      homemade: '1-2 Days max'
    },
    {
      feature: 'Air-Fryer Optimization',
      foodclube: 'Tested & Calibrated for 0 Extra Oil',
      packagedChilled: 'Requires Heavy Oil Coating',
      homemade: 'Often dries out without frying'
    }
  ];

  return (
    <section id="quality" className="py-20 bg-stone-50/80 relative overflow-hidden">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-cyan-100/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Snowflake className="w-3.5 h-3.5 text-cyan-600" />
            <span>The Science of Freshness</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 tracking-tight font-heading">
            Why Frozen Snacks? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-teal-600 to-orange-600">
              The Power of IQF Flash-Freezing
            </span>
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base leading-relaxed">
            There is a myth that frozen snacks are inferior. The truth? When flash-frozen at -38°C immediately after preparation, food is paused at its peak moment of flavor, texture, and nutritional value.
          </p>

          {/* Toggle buttons between Technology and Comparison Table */}
          <div className="mt-8 inline-flex p-1 bg-stone-200/70 rounded-2xl">
            <button
              onClick={() => setActiveTab('tech')}
              className={`px-5 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'tech'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              4 Freshness Pillars
            </button>
            <button
              onClick={() => setActiveTab('compare')}
              className={`px-5 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'compare'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Comparison Matrix
            </button>
          </div>
        </div>

        {/* Tab 1: 4 Pillars of Freshness */}
        {activeTab === 'tech' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 animate-fade-in">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className={`p-7 sm:p-8 rounded-3xl bg-white border ${pillar.color} shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-white shadow-md border border-stone-100 flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-stone-100 text-stone-700">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-stone-900 font-heading mb-2.5">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-100/90 flex items-center justify-between text-xs font-semibold text-stone-500">
                  <span>Guaranteed in every FoodClube pack</span>
                  <Check className="w-4 h-4 text-emerald-600" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Comparison Table Matrix */}
        {activeTab === 'compare' && (
          <div className="bg-white rounded-3xl shadow-xl border border-stone-200 overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-stone-900 text-white text-xs sm:text-sm font-heading">
                    <th className="py-4 px-6 font-bold">Criteria</th>
                    <th className="py-4 px-6 font-bold bg-orange-600 text-white">
                      FoodClube Flash-Frozen
                    </th>
                    <th className="py-4 px-6 font-bold text-stone-300">Market Chilled Snacks</th>
                    <th className="py-4 px-6 font-bold text-stone-300">Homemade from Scratch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-xs sm:text-sm">
                  {comparisonData.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-stone-50/50'}>
                      <td className="py-4 px-6 font-bold text-stone-800">
                        {row.feature}
                      </td>
                      <td className="py-4 px-6 font-bold text-emerald-700 bg-orange-50/40">
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{row.foodclube}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-stone-500">
                        <div className="flex items-center gap-2">
                          <X className="w-4 h-4 text-rose-500 shrink-0" />
                          <span>{row.packagedChilled}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-stone-500">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                          <span>{row.homemade}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 bg-stone-50 border-t border-stone-200 text-center text-xs text-stone-500">
              💡 <strong>Pro Tip:</strong> Never defrost FoodClube frozen snacks. Cook directly to prevent moisture pooling and keep pastry flaky!
            </div>
          </div>
        )}

        {/* Cold Chain Process Graphic Bar */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-md">
          <div className="text-center mb-6">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Unbroken Cold Chain</span>
            <h4 className="text-lg sm:text-xl font-black text-stone-900 font-heading">
              From our sub-zero flash freezer to your doorstep at continuous -18°C
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-100">
              <div className="text-orange-600 font-black text-sm mb-1">STAGE 1</div>
              <div className="text-xs font-bold text-stone-900">Artisanal Prep</div>
              <div className="text-[11px] text-stone-500 mt-1">Cooked with farm-fresh spices &amp; doughs</div>
            </div>
            <div className="p-4 rounded-2xl bg-cyan-50 border border-cyan-100">
              <div className="text-cyan-700 font-black text-sm mb-1">STAGE 2</div>
              <div className="text-xs font-bold text-stone-900">-38°C IQF Cryo-Tunnel</div>
              <div className="text-[11px] text-stone-500 mt-1">Blast-frozen in 18 minutes flat</div>
            </div>
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-100">
              <div className="text-orange-600 font-black text-sm mb-1">STAGE 3</div>
              <div className="text-xs font-bold text-stone-900">Refrigerated Logistics</div>
              <div className="text-[11px] text-stone-500 mt-1">Temperature telemetry monitored vans</div>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
              <div className="text-emerald-700 font-black text-sm mb-1">STAGE 4</div>
              <div className="text-xs font-bold text-stone-900">Insulated Delivery</div>
              <div className="text-[11px] text-stone-500 mt-1">Delivered via Blinkit/Zepto in 10 mins</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
