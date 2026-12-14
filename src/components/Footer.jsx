import React from 'react';
import { 
  Flame, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Snowflake, 
  Award,
  ArrowUp
} from 'lucide-react';
import { InstagramIcon, FacebookIcon, TwitterIcon, YoutubeIcon } from './SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          
          {/* Brand Info & Mission (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-orange-600 via-amber-500 to-yellow-400 flex items-center justify-center text-white shadow-lg">
                <Flame className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black text-white font-heading tracking-tight">
                FOOD<span className="text-orange-500">CLUBE</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-sm">
              FoodClube is a premier Indian FMCG frozen snacks brand dedicated to bringing artisanal, restaurant-quality crisp delicacies to homes. Flash-frozen with sub-zero IQF technology at -38°C for pure taste with zero preservatives.
            </p>

            {/* Certification Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-[11px] bg-stone-900 border border-stone-800 text-stone-300 px-3 py-1 rounded-lg font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                FSSAI Lic. 10020042000189
              </span>
              <span className="text-[11px] bg-stone-900 border border-stone-800 text-stone-300 px-3 py-1 rounded-lg font-semibold flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                ISO 22000:2018
              </span>
              <span className="text-[11px] bg-stone-900 border border-stone-800 text-stone-300 px-3 py-1 rounded-lg font-semibold flex items-center gap-1.5">
                <Snowflake className="w-3.5 h-3.5 text-cyan-400" />
                Cold-Chain Verified
              </span>
            </div>
          </div>

          {/* Quick Snack Links */}
          <div>
            <h4 className="text-sm font-bold text-white font-heading uppercase tracking-wider mb-4">
              Our Frozen Range
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><a href="#snacks" className="hover:text-orange-400 transition-colors">Artisanal Punjabi Samosa</a></li>
              <li><a href="#snacks" className="hover:text-orange-400 transition-colors">Crispy Veg Spring Rolls</a></li>
              <li><a href="#snacks" className="hover:text-orange-400 transition-colors">Flaky Malabar Porotta</a></li>
              <li><a href="#snacks" className="hover:text-orange-400 transition-colors">Mozzarella &amp; Jalapeño Poppers</a></li>
              <li><a href="#snacks" className="hover:text-orange-400 transition-colors">Spiced Veggie Croquettes</a></li>
              <li><a href="#snacks" className="hover:text-orange-400 transition-colors">Buttermilk Chicken Tenders</a></li>
              <li><a href="#snacks" className="hover:text-orange-400 transition-colors">Darjeeling Chicken Momos</a></li>
              <li><a href="#snacks" className="hover:text-orange-400 transition-colors">Belgian Peri-Peri Fries</a></li>
            </ul>
          </div>

          {/* Quality & Technology */}
          <div>
            <h4 className="text-sm font-bold text-white font-heading uppercase tracking-wider mb-4">
              Freshness &amp; B2B
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><a href="#quality" className="hover:text-orange-400 transition-colors">-38°C IQF Cryo-Lock Tech</a></li>
              <li><a href="#quality" className="hover:text-orange-400 transition-colors">Zero Preservative Policy</a></li>
              <li><a href="#how-to-cook" className="hover:text-orange-400 transition-colors">Air Fryer Master Guide</a></li>
              <li><a href="#recipes" className="hover:text-orange-400 transition-colors">Party Platter Dips</a></li>
              <li><a href="#stores" className="hover:text-orange-400 transition-colors">Distribution &amp; Stockists</a></li>
              <li><a href="#contact" className="hover:text-orange-400 transition-colors">Exports &amp; Hotel / Cafe Inquiry</a></li>
              <li><a href="#faq" className="hover:text-orange-400 transition-colors">Shelf Life &amp; Storage Tips</a></li>
            </ul>
          </div>

          {/* Contact & Distribution */}
          <div id="contact" className="space-y-3">
            <h4 className="text-sm font-bold text-white font-heading uppercase tracking-wider mb-4">
              Get in Touch
            </h4>
            <div className="flex items-start gap-2.5 text-xs text-stone-400">
              <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span>FoodClube Frozen Foods Pvt. Ltd., Industrial Park Sector 14, Bengaluru - 560068, India</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-stone-400">
              <Phone className="w-4 h-4 text-orange-500 shrink-0" />
              <a href="tel:18002008899" className="hover:text-white transition-colors">1800-200-8899 (Toll Free)</a>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-stone-400">
              <Mail className="w-4 h-4 text-orange-500 shrink-0" />
              <a href="mailto:support@foodclube.com" className="hover:text-white transition-colors">orders@foodclube.com</a>
            </div>

            {/* Social Icons */}
            <div className="pt-3">
              <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">Connect With Us</div>
              <div className="flex items-center gap-2.5">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-xl bg-stone-900 hover:bg-orange-600 flex items-center justify-center text-stone-300 hover:text-white transition-colors" aria-label="Instagram">
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-xl bg-stone-900 hover:bg-orange-600 flex items-center justify-center text-stone-300 hover:text-white transition-colors" aria-label="Facebook">
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-xl bg-stone-900 hover:bg-orange-600 flex items-center justify-center text-stone-300 hover:text-white transition-colors" aria-label="YouTube">
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-xl bg-stone-900 hover:bg-orange-600 flex items-center justify-center text-stone-300 hover:text-white transition-colors" aria-label="Twitter">
                  <TwitterIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} FoodClube Foods Pvt. Ltd. All rights reserved. Made for crispy snack enthusiasts.
          </div>

          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-stone-300 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-stone-300 transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#cold-chain" className="hover:text-stone-300 transition-colors">Cold Chain Guarantee</a>
            
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-stone-900 hover:bg-orange-600 text-stone-400 hover:text-white transition-colors ml-2"
              title="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
