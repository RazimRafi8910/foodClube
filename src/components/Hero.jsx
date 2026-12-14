import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">
              FoodClube
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-stone-950 tracking-tight leading-[1.08] font-heading">
              Golden snacks, ready in minutes.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-stone-500 leading-relaxed max-w-md">
              Frozen snacks made to cook straight from the freezer. Crisp outside, hot inside, on the table in about five minutes.
            </p>
            <a
              href="#snacks"
              className="mt-8 inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-stone-950 hover:bg-orange-600 rounded-full transition-colors"
            >
              Browse snacks
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1400&q=80"
              alt="Golden fried samosas"
              className="w-full aspect-5/4 object-cover rounded-[1.75rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
