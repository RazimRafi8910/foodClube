import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="bg-[#f7f3ee]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#6e1c2c]">
              Premium food products
            </p>
            <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl text-[#2a1216] leading-[0.95] font-heading">
              Crispy, golden, ready in minutes.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#5c463f] leading-relaxed max-w-md">
              Restaurant-grade frozen snacks made with natural ingredients and flash-frozen at −38°C. No artificial preservatives. From freezer to plate in about five minutes.
            </p>
            <a
              href="#snacks"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 text-sm tracking-wide text-[#f6efe6] bg-[#6e1c2c] hover:bg-[#541522] transition-colors"
            >
              Explore our snacks
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="mt-10 text-xs tracking-wide text-[#8a736b]">
              No preservatives · Flash-frozen at −38°C · Ready in 5 minutes
            </p>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=85"
              alt="Artisanal Punjabi samosa"
              className="w-full aspect-4/5 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
