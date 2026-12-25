import React from 'react';
import { 
  Sparkles, 
  Award, 
  Users, 
  Utensils, 
  ShieldCheck, 
  Check, 
  ArrowRight,
  HeartHandshake
} from 'lucide-react';
import { QUICK_STATS } from '../data/productsData';

export default function AboutStory({ onExploreProducts }) {
  const certifications = [
    { title: 'FSSAI Certified', detail: 'Central License No. 10020042000189' },
    { title: 'ISO 22000:2018', detail: 'Food Safety Management Systems' },
    { title: 'HACCP Standard', detail: 'Hazard Analysis & Critical Control Points' },
    { title: '100% Segregated Lines', detail: 'Separate facilities for Pure Veg & Non-Veg' },
  ];

  return (
    <section id="about" className="py-20 bg-stone-50/70 relative overflow-hidden border-y border-stone-200/60">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          {/* <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-orange-600" />
            <span>The FoodClube Story</span>
          </div> */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 tracking-tight font-heading">
            Authentic Street &amp; Royal Flavors, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">
              Preserved Without Preservatives.
            </span>
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg leading-relaxed">
            Inspired by authentic culinary heritage and powered by state-of-the-art cryo-freezing, 
            FoodClube was born to rescue tea-time and parties from greasy, mass-produced junk.
          </p>
        </div>

        {/* Story Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Visual Grid */}
          <div className="lg:col-span-6 relative">
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-lg border border-white">
                  <img
                    src="https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=600&q=80"
                    alt="Artisanal Snack Preparation"
                    className="w-full h-52 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="bg-gradient-to-br from-orange-600 to-amber-600 p-6 rounded-3xl text-white shadow-xl shadow-orange-600/20">
                  <div className="text-3xl font-black font-heading mb-1">100%</div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-orange-100">Natural Ingredients</div>
                  <p className="text-xs text-orange-50/90 mt-2 leading-relaxed">
                    Zero chemical enhancers, MSG, or artificial coloring agents. Only real spice blends and cold-pressed oils.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-6">
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-stone-200/60">
                  <div className="w-10 h-10 rounded-2xl bg-cyan-50 flex items-center justify-center text-cyan-600 mb-3">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-stone-900 font-heading">Cryo-Lock Tech</div>
                  <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                    IQF blast freezing at -38°C locks cellular moisture within 18 minutes of crafting.
                  </p>
                </div>

                <div className="rounded-3xl overflow-hidden shadow-lg border border-white">
                  <img
                    src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80"
                    alt="Authentic Spices and Ingredients"
                    className="w-full h-52 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Floating Quality Seal */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white px-5 py-3 rounded-2xl shadow-xl border border-stone-200 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-stone-900">Farm-to-Freezer Within 4 Hours</div>
                <div className="text-[11px] text-stone-500">Fresh harvest direct from regional farm partners</div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-heading leading-tight mb-4">
              Why settle for ordinary when you can serve hot, restaurant-calibre snacks in minutes?
            </h3>
            
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-4">
              At FoodClube, we believe great food shouldn't take hours of messy dough rolling, chopping, and frying. But it also shouldn't compromise on purity. 
            </p>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6">
              By pairing time-honored artisanal recipes—from traditional hand-pinched Punjabi Samosas and layered Malabar Porottas to melting Mozzarella Poppers—with modern IQF technology, we ensure you always have fresh, preservative-free gourmet snacks ready whenever hunger strikes.
            </p>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {certifications.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-stone-200/80">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-stone-800">{item.title}</div>
                    <div className="text-[11px] text-stone-500">{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action */}
            <div className="flex items-center gap-4">
              <a
                href="#quality"
                className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700 group"
              >
                <span>Read our IQF Flash-Freezing Whitepaper</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

        </div>

        {/* Stats Counter Grid */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-stone-200/70">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-stone-100">
            {QUICK_STATS.map((stat, idx) => (
              <div key={idx} className={`text-center ${idx > 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''}`}>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 font-heading">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-stone-900 mt-1.5 font-heading">
                  {stat.label}
                </div>
                <div className="text-xs text-stone-500 mt-0.5">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
