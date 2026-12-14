import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Flame, 
  Wind, 
  Layers, 
  Timer, 
  Bell, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { PRODUCTS_DATA } from '../data/productsData';

export default function CookingTimerWidget({ initialProduct, onShowToast }) {
  const [selectedProductId, setSelectedProductId] = useState(
    initialProduct?.id || 'samosa-punjabi'
  );
  const [appliance, setAppliance] = useState('airFry');
  
  // Timer state
  const [timeLeft, setTimeLeft] = useState(720); // seconds
  const [isActive, setIsActive] = useState(false);
  const [hasFinished, setHasFinished] = useState(false);

  const selectedProduct = PRODUCTS_DATA.find(p => p.id === selectedProductId) || PRODUCTS_DATA[0];

  // Helper to extract duration in minutes from time string (e.g., "12-14 mins" -> 13 mins -> 780s, "5-6 mins" -> 5.5 -> 330s)
  const getSecondsFromMethod = (prod, app) => {
    const method = prod.cookingMethods[app] || prod.cookingMethods.deepFry;
    const timeStr = method.time.toLowerCase();
    
    if (timeStr.includes('3 mins')) return 180;
    if (timeStr.includes('4 mins')) return 240;
    if (timeStr.includes('4-5 mins')) return 270;
    if (timeStr.includes('5 mins')) return 300;
    if (timeStr.includes('5-6 mins')) return 330;
    if (timeStr.includes('6 mins')) return 360;
    if (timeStr.includes('7-8 mins')) return 450;
    if (timeStr.includes('8 mins') || timeStr.includes('8-9 mins')) return 510;
    if (timeStr.includes('9-11 mins')) return 600;
    if (timeStr.includes('10-12 mins')) return 660;
    if (timeStr.includes('12 mins')) return 720;
    if (timeStr.includes('12-14 mins')) return 780;
    if (timeStr.includes('14-16 mins')) return 900;
    if (timeStr.includes('18-20 mins')) return 1140;
    return 360; // default 6 mins
  };

  // Sync initial product if changed externally
  useEffect(() => {
    if (initialProduct?.id) {
      setSelectedProductId(initialProduct.id);
      if (initialProduct.airFryerFriendly) {
        setAppliance('airFry');
      } else {
        setAppliance('deepFry');
      }
    }
  }, [initialProduct]);

  // Update timer whenever selected product or appliance changes
  useEffect(() => {
    const totalSec = getSecondsFromMethod(selectedProduct, appliance);
    setTimeLeft(totalSec);
    setIsActive(false);
    setHasFinished(false);
  }, [selectedProductId, appliance]);

  // Countdown effect
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      setHasFinished(true);
      if (onShowToast) {
        onShowToast({
          type: 'success',
          message: `⏰ Ting! Your ${selectedProduct.name} is crispy & golden! Let rest 60s and enjoy.`
        });
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, selectedProduct, onShowToast]);

  const toggleTimer = () => {
    if (hasFinished) {
      // reset first
      const totalSec = getSecondsFromMethod(selectedProduct, appliance);
      setTimeLeft(totalSec);
      setHasFinished(false);
      setIsActive(true);
    } else {
      setIsActive(!isActive);
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setHasFinished(false);
    const totalSec = getSecondsFromMethod(selectedProduct, appliance);
    setTimeLeft(totalSec);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentMethod = selectedProduct.cookingMethods[appliance] || selectedProduct.cookingMethods.deepFry;

  return (
    <div id="quick-fry-timer" className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-800 relative overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center text-white shadow-md shadow-orange-600/30">
              <Timer className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-heading text-white">
                Interactive Smart Cooking Timer
              </h3>
              <p className="text-xs text-stone-400">
                Calibrated specifically for unthawed FoodClube frozen snacks
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              ⚡ Zero Thawing Required
            </span>
          </div>
        </div>

        {/* Product & Appliance Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          
          {/* Select Snack */}
          <div>
            <label className="block text-xs font-semibold text-stone-300 mb-1.5">
              1. Choose Your Snack:
            </label>
            <div className="relative">
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold text-white focus:outline-hidden focus:border-orange-500 appearance-none pr-10"
              >
                {PRODUCTS_DATA.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.packSize})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-stone-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Select Method / Appliance */}
          <div>
            <label className="block text-xs font-semibold text-stone-300 mb-1.5">
              2. Choose Appliance:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {selectedProduct.airFryerFriendly && (
                <button
                  type="button"
                  onClick={() => setAppliance('airFry')}
                  className={`py-2 px-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    appliance === 'airFry'
                      ? 'bg-cyan-600 text-white shadow-md'
                      : 'bg-stone-800 text-stone-400 hover:text-white border border-stone-700'
                  }`}
                >
                  <Wind className="w-3.5 h-3.5" />
                  <span>Air Fry</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setAppliance('deepFry')}
                className={`py-2 px-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  appliance === 'deepFry'
                    ? 'bg-orange-600 text-white shadow-md'
                    : 'bg-stone-800 text-stone-400 hover:text-white border border-stone-700'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>{selectedProduct.id === 'malabar-porotta' ? 'Tawa Roast' : 'Deep Fry'}</span>
              </button>
              <button
                type="button"
                onClick={() => setAppliance('ovenBake')}
                className={`py-2 px-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  appliance === 'ovenBake'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-stone-800 text-stone-400 hover:text-white border border-stone-700'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Oven</span>
              </button>
            </div>
          </div>

        </div>

        {/* Live Timer Display & Preset Specs */}
        <div className="bg-stone-950/80 rounded-2xl p-6 border border-stone-800/80 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Temperature & Instructions */}
          <div className="space-y-2 text-center md:text-left">
            <div className="text-xs text-stone-400 font-semibold uppercase tracking-wider">
              Optimal Cooking Setting
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <span className="text-2xl font-black text-amber-400 font-heading">
                {currentMethod.temp}
              </span>
              <span className="text-stone-600 font-bold">•</span>
              <span className="text-lg font-bold text-stone-200">
                {currentMethod.time}
              </span>
            </div>
            <p className="text-xs text-stone-400 max-w-md leading-relaxed">
              {currentMethod.instructions}
            </p>
          </div>

          {/* Countdown Clock & Controls */}
          <div className="flex flex-col items-center">
            <div className={`text-4xl sm:text-5xl font-black font-mono tracking-wider tabular-nums ${hasFinished ? 'text-emerald-400 animate-pulse' : 'text-white'}`}>
              {formatTime(timeLeft)}
            </div>
            
            <div className="mt-3 flex items-center gap-3">
              <button
                onClick={toggleTimer}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg transition-all ${
                  isActive
                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                    : 'bg-orange-600 hover:bg-orange-500 text-white'
                }`}
              >
                {isActive ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>{hasFinished ? 'Cook Again' : 'Start Timer'}</span>
                  </>
                )}
              </button>

              <button
                onClick={resetTimer}
                className="p-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors"
                title="Reset to default duration"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {hasFinished && (
              <div className="mt-2 text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                <Bell className="w-3.5 h-3.5 animate-bounce" />
                <span>Ready! Savor while hot &amp; crisp.</span>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
