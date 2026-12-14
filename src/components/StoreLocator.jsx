import React, { useState } from 'react';
import { 
  MapPin, 
  Search, 
  ExternalLink, 
  CheckCircle2, 
  Clock, 
  Building2, 
  Sparkles,
  ArrowRight 
} from 'lucide-react';
import { DELIVERY_PARTNERS, RETAIL_SUPERMARKETS, SAMPLE_PINCODES } from '../data/storesData';

export default function StoreLocator({ onShowToast }) {
  const [pincodeInput, setPincodeInput] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [selectedCity, setSelectedCity] = useState('560001');

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    const cleanPin = pincodeInput.trim();
    if (!cleanPin) return;

    if (SAMPLE_PINCODES[cleanPin]) {
      setSearchResult({
        pin: cleanPin,
        ...SAMPLE_PINCODES[cleanPin]
      });
      if (onShowToast) {
        onShowToast({
          type: 'success',
          message: `📍 Great news! FoodClube 10-min delivery is active in ${SAMPLE_PINCODES[cleanPin].city}.`
        });
      }
    } else {
      // Generic fallback for any other 6 digit pincode
      if (cleanPin.length === 6) {
        setSearchResult({
          pin: cleanPin,
          city: `Zone ${cleanPin} Region`,
          delivery: 'Available for Express delivery via Blinkit, Swiggy Instamart & Amazon Fresh',
          stores: ['Reliance Smart Supermarket', 'Nature\'s Basket / Local Stockist']
        });
        if (onShowToast) {
          onShowToast({
            type: 'info',
            message: `📦 Express delivery available in pincode ${cleanPin}!`
          });
        }
      } else {
        if (onShowToast) {
          onShowToast({
            type: 'error',
            message: 'Please enter a valid 6-digit Indian Pincode (e.g., 560001, 400001, 110001).'
          });
        }
      }
    }
  };

  const handleQuickCityClick = (pin) => {
    setPincodeInput(pin);
    setSelectedCity(pin);
    setSearchResult({
      pin: pin,
      ...SAMPLE_PINCODES[pin]
    });
  };

  return (
    <section id="stores" className="py-20 bg-stone-50/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-orange-600" />
            <span>Pan-India Presence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 tracking-tight font-heading">
            Where to Buy FoodClube
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base leading-relaxed">
            Delivered straight to your doorstep in 10 minutes, or pick up a pack from the dedicated FoodClube frozen aisles at leading supermarkets.
          </p>
        </div>

        {/* 10-Minute Delivery Apps Grid */}
        <div className="mb-14">
          <div className="text-center mb-8">
            <h3 className="text-xl font-black text-stone-900 font-heading flex items-center justify-center gap-2">
              <span>⚡ 10 to 15-Minute Instant Grocery Delivery</span>
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Dispatched in specialized thermal insulated bags with zero melting
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {DELIVERY_PARTNERS.map((partner, idx) => (
              <a
                key={idx}
                href={partner.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-5 rounded-2xl border border-stone-200/80 hover:border-orange-300 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{partner.icon}</span>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 flex items-center gap-0.5">
                      <Clock className="w-2.5 h-2.5" />
                      {partner.deliveryTime}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-stone-900 font-heading group-hover:text-orange-600 transition-colors">
                    {partner.name}
                  </h4>
                  <p className="text-[11px] text-stone-500 mt-1 line-clamp-2 leading-tight">
                    {partner.availableCities}
                  </p>
                </div>

                <div className="mt-4 pt-2 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-orange-600 group-hover:text-orange-700">
                  <span>Order Now</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Interactive Pincode Checker Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-stone-200 mb-14">
          <div className="max-w-2xl mx-auto text-center">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Instant Availability Lookup</span>
            <h3 className="text-2xl sm:text-3xl font-black text-stone-900 font-heading mt-1">
              Check Pincode or City Availability
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 mt-2 mb-6">
              Enter your 6-digit postal code to see immediate delivery partners and nearest supermarket stockists.
            </p>

            {/* Pincode Search Form */}
            <form onSubmit={handlePincodeCheck} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-4">
              <div className="relative flex-1">
                <MapPin className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pincodeInput}
                  onChange={(e) => setPincodeInput(e.target.value)}
                  placeholder="Enter 6-digit Pincode (e.g. 560001)"
                  maxLength={6}
                  className="w-full pl-11 pr-4 py-3.5 text-sm font-semibold rounded-2xl bg-stone-50 border border-stone-200 focus:outline-hidden focus:border-orange-500 focus:bg-white transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-2xl font-bold text-sm shadow-md hover:from-orange-700 hover:to-amber-700 transition-all flex items-center justify-center gap-2 shrink-0"
              >
                <span>Check Status</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Sample Quick City Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <span className="text-xs text-stone-600 font-medium mr-1">Quick Select:</span>
              {Object.entries(SAMPLE_PINCODES).map(([pin, data]) => (
                <button
                  key={pin}
                  type="button"
                  onClick={() => handleQuickCityClick(pin)}
                  className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                    pincodeInput === pin
                      ? 'bg-orange-50 border-orange-500 text-orange-800 font-bold'
                      : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {data.city.split(' ')[0]} ({pin})
                </button>
              ))}
            </div>

            {/* Result Display Box */}
            {searchResult && (
              <div className="mt-6 p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-left animate-fade-in">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm mb-1">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Available in {searchResult.city}!</span>
                </div>
                <p className="text-xs text-emerald-800 font-medium pl-7 mb-3">
                  {searchResult.delivery}
                </p>

                <div className="pl-7 pt-2 border-t border-emerald-200/60">
                  <div className="text-[11px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    Nearby In-Store Retail Supermarkets:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {searchResult.stores.map((s, idx) => (
                      <span key={idx} className="text-xs bg-white text-stone-800 px-3 py-1 rounded-lg font-semibold border border-stone-200 shadow-2xs">
                        🏬 {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Supermarket Stockists Aisle Grid */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-xl font-black text-stone-900 font-heading flex items-center justify-center gap-2">
              <Building2 className="w-5 h-5 text-orange-600" />
              <span>Available at Leading Supermarket Chains</span>
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Find our bright orange Sub-Zero Freezers in the Frozen Foods &amp; Appetizers sections
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RETAIL_SUPERMARKETS.map((store, idx) => (
              <div 
                key={idx}
                className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-base font-bold text-stone-900 font-heading">
                    {store.name}
                  </h4>
                  <span className="text-[10px] font-bold text-orange-700 bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200/60">
                    {store.badge}
                  </span>
                </div>
                <div className="text-xs text-stone-600 font-medium mt-1">
                  <strong>Cities: </strong>{store.locations}
                </div>
                <div className="text-xs text-stone-600 mt-2 pt-2 border-t border-stone-100 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                  <span>{store.addressSnippet}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
