import React from 'react';
import {
  Star,
  CheckCircle2,
  Heart,
  MessageCircle,
  Sparkles,
  Quote
} from 'lucide-react';
import { InstagramIcon } from './SocialIcons';
import { TESTIMONIALS, INSTAGRAM_POSTS } from '../data/faqData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Loved by 50,000+ Foodies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 tracking-tight font-heading">
            Crispy Verdicts from Real Kitchens
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base leading-relaxed">
            Rated 4.9/5 stars across Blinkit, Instamart, Zepto and leading gourmet supermarkets nationwide.
          </p>
        </div>

        {/* Testimonials 4 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-20">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="p-7 sm:p-8 rounded-3xl bg-stone-50/70 border border-stone-200/80 hover:border-orange-200 hover:bg-white shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Rating stars & verified tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {t.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Verified Foodie
                    </span>
                  )}
                </div>

                {/* Review Text */}
                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed italic mb-6">
                  "{t.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-stone-200/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-orange-100"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-stone-900 font-heading">{t.name}</h3>
                    <div className="text-[11px] text-stone-500">{t.role}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] uppercase font-bold text-stone-600">Favorite:</div>
                  <div className="text-xs font-bold text-orange-600">{t.snack}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Community UGC Hashtag Wall */}
        {/* <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-orange-50/40 to-white p-8 sm:p-12 border border-orange-200/70 shadow-md">

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-orange-600 mb-2">
              <InstagramIcon className="w-4 h-4" />
              <span>Join Our Community On Instagram</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-stone-900 font-heading">
              #SnackTimeWithFoodClube
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mt-2">
              Tag us in your crunchy air-fryer creations and tea-time platters to get featured on our page and win a free month's supply of snacks!
            </p>
          </div> */}

        {/* Instagram Post Cards */}
        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {INSTAGRAM_POSTS.map((post) => (
              <div 
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200 group flex flex-col justify-between"
              >
                <div className="relative aspect-square overflow-hidden bg-stone-100">
                  <img
                    src={post.image}
                    alt="Community Snack Post"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <Heart className="w-6 h-6 fill-rose-500 text-rose-500 animate-pulse" />
                  </div>
                </div>

                <div className="p-3 bg-white">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-bold text-stone-800">{post.author}</span>
                    <span className="flex items-center gap-1 text-stone-600 font-medium">
                      <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                      {post.likes}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-500 line-clamp-2 leading-tight">
                    {post.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
          */}
      </div>
    </section>
  );
}
