import React from 'react';
import {
  Snowflake,
  Flame,
  Sparkles,
  AlertTriangle,
  Utensils
} from 'lucide-react';
import CookingTimerWidget from './CookingTimerWidget';
import { COOKING_STEPS } from '../data/recipesData';

export default function CookingGuide({ onShowToast }) {
  return (
    <section id="how-to-cook" className="pt-20 pb-10 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          {/* <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Utensils className="w-3.5 h-3.5 text-orange-600" />
            <span>Master The Golden Crunch</span>
          </div> */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 tracking-tight font-heading">
            How to Prepare in 3 Easy Steps
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base leading-relaxed">
            Engineered so anyone can serve hot, shatter-crisp snacks with zero guesswork.
            No defrosting or messy prep required.
          </p>
        </div>

        {/* 3 Step Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {COOKING_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="relative bg-amber-50/40 p-7 rounded-3xl border border-amber-200/60 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-black font-heading text-orange-600/40">
                    {step.step}
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-orange-600 text-white flex items-center justify-center shadow-md shadow-orange-600/20">
                    {idx === 0 && <Snowflake className="w-5 h-5" />}
                    {idx === 1 && <Flame className="w-5 h-5" />}
                    {idx === 2 && <Sparkles className="w-5 h-5" />}
                  </div>
                </div>

                <h3 className="text-xl font-black text-stone-900 font-heading mb-1">
                  {step.title}
                </h3>
                <div className="text-xs font-bold text-orange-700 uppercase tracking-wider mb-2">
                  {step.subtitle}
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* {idx === 0 && (
                <div className="mt-4 p-2.5 rounded-xl bg-rose-50 border border-rose-200/80 text-[11px] text-rose-800 font-medium flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Important: Thawing causes sogginess. Cook directly frozen!</span>
                </div>
              )} */}
            </div>
          ))}
        </div>

        {/* Live Interactive Timer Widget Integration */}
        {/* <CookingTimerWidget onShowToast={onShowToast} /> */}

      </div>
    </section>
  );
}
