import React, { useState } from 'react';
import { 
  X, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  Sparkles, 
  Flame, 
  Wind 
} from 'lucide-react';

export default function VideoModal({ onClose, onExploreSnacks }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div 
        className="relative bg-stone-900 text-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-stone-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-stone-800/80 hover:bg-stone-700 text-white flex items-center justify-center transition-colors"
          aria-label="Close video"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Player Container */}
        <div className="relative aspect-16/9 bg-stone-950 overflow-hidden group">
          {/* Background Video Simulation with Animated Image & Steam */}
          <img
            src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=85"
            alt="Quick Fry Cooking Guide"
            className={`w-full h-full object-cover transition-transform duration-1000 ${isPlaying ? 'scale-105' : 'scale-100'}`}
          />

          {/* Dark Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

          {/* Steaming Floating Text */}
          <div className="absolute top-6 left-6 z-10">
            <span className="text-[11px] font-bold uppercase tracking-wider bg-orange-600 px-3 py-1 rounded-full shadow-md flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" />
              Chef Masterclass: The 5-Minute Golden Fry
            </span>
          </div>

          {/* Video Center Play/Pause Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-16 h-16 rounded-full bg-orange-600/90 hover:bg-orange-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all"
            >
              {isPlaying ? (
                <Pause className="w-7 h-7" />
              ) : (
                <Play className="w-7 h-7 fill-current ml-1" />
              )}
            </button>
          </div>

          {/* Video Bottom Timeline & Control Bar */}
          <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between bg-stone-900/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-stone-800">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="text-white hover:text-orange-400"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              </button>
              <span className="text-xs font-mono text-stone-300">01:45 / 03:20</span>
              <div className="hidden sm:block w-36 sm:w-56 h-1.5 bg-stone-700 rounded-full overflow-hidden">
                <div className="w-1/2 h-full bg-orange-500 rounded-full" />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsMuted(!isMuted)} 
                className="text-stone-300 hover:text-white"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <span className="text-[11px] text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-400/20">
                1080p HD
              </span>
            </div>
          </div>
        </div>

        {/* Video Key Takeaways & Steps */}
        <div className="p-6 sm:p-8 bg-stone-900">
          <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>3 Golden Rules for Maximum Crunch</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="p-3.5 rounded-2xl bg-stone-800/80 border border-stone-700">
              <div className="text-orange-500 font-black text-xs mb-1">RULE #1</div>
              <div className="text-xs font-bold text-white mb-1">Never Defrost</div>
              <p className="text-[11px] text-stone-400 leading-snug">
                Cooking straight from deep frozen keeps the pastry flaky and preserves filling moisture.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-stone-800/80 border border-stone-700">
              <div className="text-cyan-400 font-black text-xs mb-1">RULE #2</div>
              <div className="text-xs font-bold text-white mb-1">Air Fryer Spray</div>
              <p className="text-[11px] text-stone-400 leading-snug">
                Lightly spray or brush with oil at 180°C for a blistered golden authentic street look.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-stone-800/80 border border-stone-700">
              <div className="text-amber-400 font-black text-xs mb-1">RULE #3</div>
              <div className="text-xs font-bold text-white mb-1">60s Wire Rest</div>
              <p className="text-[11px] text-stone-400 leading-snug">
                Allowing snacks to rest for 1 minute locks in steam and sets the shatter-crunch texture.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-stone-800">
            <div className="text-xs text-stone-400 text-center sm:text-left">
              Hungry yet? Browse all 10 artisanal frozen delicacies.
            </div>

            <button
              onClick={() => {
                onClose();
                onExploreSnacks();
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs shadow-lg transition-colors"
            >
              Explore Our Snacks
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
