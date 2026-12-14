import React, { useState } from 'react';
import { 
  Mail, 
  Sparkles, 
  ArrowRight, 
  Gift, 
  CheckCircle2, 
  Copy 
} from 'lucide-react';

export default function Newsletter({ onShowToast }) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      if (onShowToast) {
        onShowToast({
          type: 'error',
          message: 'Please enter a valid email address.'
        });
      }
      return;
    }

    setIsSubscribed(true);
    if (onShowToast) {
      onShowToast({
        type: 'success',
        message: '🎉 Welcome to FoodClube! Use coupon code CRUNCH15 for 15% off your next order.'
      });
    }
  };

  const copyCoupon = () => {
    navigator.clipboard.writeText('CRUNCH15');
    if (onShowToast) {
      onShowToast({
        type: 'info',
        message: '📋 Coupon code CRUNCH15 copied to clipboard!'
      });
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 text-white relative overflow-hidden">
      
      {/* Decorative ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-br from-stone-800/90 to-stone-900/90 border border-stone-700/80 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-md">
          
          <div className="max-w-2xl mx-auto text-center">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
              <Gift className="w-3.5 h-3.5" />
              <span>Get 15% Off Your First Box</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight">
              Get Quick Snack Recipes &amp; Exclusive Deals in Your Inbox
            </h2>

            <p className="mt-3 text-stone-300 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
              Join 45,000+ food lovers who receive weekly air-fryer hack guides, weekend party platter recipes, and flash sales.
            </p>

            {/* Newsletter Subscription Form */}
            {!isSubscribed ? (
              <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-stone-950/80 border border-stone-700 text-white placeholder-stone-500 text-xs sm:text-sm focus:outline-hidden focus:border-orange-500 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-2 shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="mt-8 p-5 rounded-2xl bg-orange-950/40 border border-orange-500/40 text-center animate-fade-in max-w-md mx-auto">
                <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold text-sm mb-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>You're subscribed! Here is your voucher:</span>
                </div>
                <div className="flex items-center justify-center gap-3 bg-stone-950 py-2.5 px-4 rounded-xl border border-stone-800">
                  <span className="font-mono font-black text-amber-400 text-base tracking-widest">CRUNCH15</span>
                  <button
                    onClick={copyCoupon}
                    className="text-xs bg-orange-600 hover:bg-orange-500 text-white font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 transition-colors"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </button>
                </div>
                <div className="text-[11px] text-stone-400 mt-2">
                  Valid on Blinkit, Zepto, Swiggy Instamart and partner supermarket counters.
                </div>
              </div>
            )}

            <div className="mt-4 text-[11px] text-stone-500">
              🔒 No spam ever. Unsubscribe with 1-click at any time.
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
