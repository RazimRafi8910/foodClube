import React, { useState } from 'react';
import { 
  Flame, 
  Play, 
  ArrowRight, 
  ShieldCheck, 
  Snowflake, 
  Clock, 
  Sparkles, 
  Award,
  Wind,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

export default function Hero({ onOpenVideoModal, onSelectProduct }) {
  const [activeHeroSnack, setActiveHeroSnack] = useState(0);

  const heroSnacks = [
    {
      id: 'samosa-punjabi',
      title: 'Artisanal Punjabi Samosa',
      tagline: 'Hand-folded ajwain pastry with spiced potato & peas',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=85',
      time: '5-6 Mins',
      crispScore: '100% Shatter-Crunch',
      tag: '⭐ Bestseller'
    },
    {
      id: 'spring-rolls-veg',
      title: 'Crispy Veg Spring Rolls',
      tagline: 'Wok-tossed garden veggies in ultra-crisp golden sheets',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85',
      time: '4 Mins',
      crispScore: 'Blistered Golden',
      tag: '🥟 Crowd Favorite'
    },
    {
      id: 'cheese-corn-poppers',
      title: 'Mozzarella & Jalapeño Poppers',
      tagline: 'Double-crusted panko crumbs with molten cheese pull',
      image: 'https://images.unsplash.com/photo-1548340749-47575226ec0d?auto=format&fit=crop&w=1000&q=85',
      time: '4 Mins',
      crispScore: 'Epic Cheese Pull',
      tag: '🧀 Air-Fryer Hero'
    },
    {
      id: 'malabar-porotta',
      title: 'Flaky Malabar Porotta',
      tagline: 'Authentic 20+ buttery flaky layers, tawa ready',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=85',
      time: '3 Mins',
      crispScore: 'Layered & Soft',
      tag: '👑 Heritage Classic'
    }
  ];

  const currentSnack = heroSnacks[activeHeroSnack];

  const trustBadges = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      title: '0% Preservatives',
      desc: 'Freezing is nature\'s pure preservative'
    },
    {
      icon: <Snowflake className="w-5 h-5 text-cyan-600" />,
      title: 'Flash-Frozen at -38°C',
      desc: 'IQF locks cellular moisture & crunch'
    },
    {
      icon: <Clock className="w-5 h-5 text-amber-600" />,
      title: 'Ready in 5 Minutes',
      desc: 'Direct from freezer to oil, air fryer or pan'
    },
    {
      icon: <Award className="w-5 h-5 text-orange-600" />,
      title: '100% Quality Assured',
      desc: 'FSSAI, ISO 22000 & HACCP Certified'
    }
  ];

  return (
    <section id="home" className="relative pt-6 pb-16 lg:pt-12 lg:pb-24 overflow-hidden bg-gradient-to-b from-amber-50/60 via-orange-50/20 to-white">
      {/* Background ambient glow shapes */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-orange-300/20 to-amber-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-amber-400/10 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            {/* Tag badge pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/90 border border-orange-200/80 text-orange-800 text-xs sm:text-sm font-semibold mb-6 shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-orange-600 animate-ping"></span>
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>Flash-Frozen Freshness • Zero Thawing Needed</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-stone-900 tracking-tight leading-[1.08] font-heading">
              Crispy, Golden &amp; Irresistible —{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600">
                Ready in 5 Mins!
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-5 text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl font-normal">
              Indulge in restaurant-grade snacks crafted with 100% natural, farm-fresh ingredients. 
              Flash-frozen instantly at <span className="font-semibold text-stone-800">-38°C</span> to lock in piping-hot juiciness and authentic shatter-crunch — with <strong className="text-orange-700 font-semibold">zero artificial preservatives</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href="#snacks"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 rounded-2xl shadow-xl shadow-orange-600/30 hover:shadow-orange-600/40 hover:-translate-y-0.5 transition-all group"
              >
                <span>Explore Our Snacks</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenVideoModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 text-base font-bold text-stone-800 bg-white hover:bg-stone-50 rounded-2xl border border-stone-200/90 shadow-md shadow-stone-200/50 hover:border-orange-300 hover:text-orange-600 transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
                <span>Watch Quick Fry Guide</span>
              </button>
            </div>

            {/* Quick Snacks Switcher Pills */}
            <div className="mt-10 pt-6 border-t border-stone-200/70 w-full">
              <div className="text-xs font-bold text-stone-600 uppercase tracking-wider mb-3">
                Featured Star Snacks:
              </div>
              <div className="flex flex-wrap gap-2">
                {heroSnacks.map((snack, idx) => (
                  <button
                    key={snack.id}
                    onClick={() => setActiveHeroSnack(idx)}
                    className={`text-xs px-3.5 py-1.5 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                      activeHeroSnack === idx
                        ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25'
                        : 'bg-white/90 text-stone-600 hover:bg-orange-50 hover:text-orange-600 border border-stone-200/70'
                    }`}
                  >
                    <span>{snack.title}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative glow & rings */}
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 via-amber-400/20 to-yellow-300/10 rounded-3xl blur-xl -rotate-2 transform scale-95" />
              
              {/* Main Product Showcase Card */}
              <div className="relative bg-white rounded-3xl p-3 sm:p-4 shadow-2xl shadow-orange-950/10 border border-orange-100 overflow-hidden group">
                
                {/* Snack Image with Zoom */}
                <div className="relative aspect-4/3 w-full rounded-2xl overflow-hidden bg-stone-100">
                  <img
                    src={currentSnack.image}
                    alt={currentSnack.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Floating Tag */}
                  <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-amber-300 text-xs font-bold px-3 py-1.5 rounded-full shadow-md border border-white/10 flex items-center gap-1">
                    {currentSnack.tag}
                  </div>

                  {/* Ready Time badge */}
                  <div className="absolute top-3 right-3 bg-orange-600/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{currentSnack.time}</span>
                  </div>

                  {/* Steam Effect Indicator */}
                  <div className="absolute bottom-3 left-3 right-3 bg-gradient-to-t from-stone-950/80 via-stone-900/40 to-transparent p-4 rounded-xl text-white">
                    <div className="text-lg font-bold font-heading">{currentSnack.title}</div>
                    <div className="text-xs text-stone-200 line-clamp-1">{currentSnack.tagline}</div>
                  </div>
                </div>

                {/* Card Sub-stats & Action */}
                <div className="mt-4 px-2 pb-2 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-semibold text-stone-600 uppercase">Crunch Guarantee</div>
                    <div className="text-sm font-black text-orange-600 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      {currentSnack.crispScore}
                    </div>
                  </div>

                  <a
                    href="#snacks"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-stone-800 bg-amber-50 hover:bg-orange-600 hover:text-white rounded-xl border border-amber-200 transition-colors"
                  >
                    <span>View In Menu</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Floating Badge 1 - Air Fryer Friendly */}
              <div className="hidden sm:flex items-center gap-3 absolute -top-5 -left-6 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-orange-100 animate-float z-20">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600">
                  <Wind className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-stone-900">Air Fryer Friendly</div>
                  <div className="text-[11px] text-stone-500 font-medium">85% Less Oil • 0 Mess</div>
                </div>
              </div>

              {/* Floating Badge 2 - Taste Rating */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-6 -right-5 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-orange-100 z-20">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 font-black">
                  ★ 4.9
                </div>
                <div>
                  <div className="text-xs font-bold text-stone-900">12,000+ Reviews</div>
                  <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> 100% Taste Approved
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Quick Feature Badges Grid Below Hero */}
        <div className="mt-16 pt-8 border-t border-orange-100/90">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {trustBadges.map((badge, idx) => (
              <div 
                key={idx} 
                className="bg-white/80 hover:bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/60 shadow-xs hover:shadow-md hover:border-orange-200 transition-all group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-orange-50 group-hover:scale-110 transition-transform">
                    {badge.icon}
                  </div>
                  <h2 className="text-sm sm:text-base font-bold text-stone-900 font-heading">
                    {badge.title}
                  </h2>
                </div>
                <p className="text-xs text-stone-500 leading-snug pl-1">
                  {badge.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
