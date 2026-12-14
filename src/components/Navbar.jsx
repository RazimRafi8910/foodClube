import React, { useState, useEffect } from 'react';
import {
  Flame,
  Menu,
  X,
  MapPin,
  ShoppingBag,
  Snowflake,
  ChevronRight,
  PhoneCall
} from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Where to Buy', href: '#stores' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Notification Announcement Bar */}
      {/* <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white text-xs py-2 px-4 font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 mx-auto sm:mx-0">
            <span className="inline-flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-full text-[11px] font-semibold backdrop-blur-xs">
              <Snowflake className="w-3 h-3 animate-spin text-cyan-200" style={{ animationDuration: '6s' }} />
              IQF Cryo-Lock -38°C
            </span>
            <span className="hidden sm:inline">0% Added Preservatives • Flash-Frozen to Lock 100% Crunch!</span>
            <span className="sm:hidden">0% Preservatives • 100% Crunch!</span>
          </div>
          <div className="hidden lg:flex items-center gap-5 text-[11px] text-amber-100">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              10-Min Delivery on Blinkit, Zepto &amp; Instamart
            </span>
            <a 
              href="tel:18002008899" 
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <PhoneCall className="w-3 h-3" /> 1800-200-8899
            </a>
          </div>
        </div>
      </div> */}

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${isScrolled
          ? 'glass-nav shadow-md py-3.5 border-b border-orange-100/70'
          : 'bg-white/95 py-4 border-b border-stone-100'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a href="#home" className="flex items-center gap-3 group focus:outline-hidden">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-orange-600 via-amber-500 to-yellow-400 flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:scale-105 transition-transform duration-300">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-stone-900 font-heading leading-tight flex items-center gap-1">
                  FOOD<span className="text-orange-600">CLUBE</span>
                  {/* <span className="text-[10px] bg-orange-100 text-orange-700 font-semibold px-1.5 py-0.2 rounded-md uppercase tracking-wider ml-0.5">
                    Artisanal
                  </span> */}
                </span>
                <span className="text-[10px] font-medium tracking-widest text-stone-600 uppercase">
                  Pure Frozen Crunch
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links: ONLY Home, About, Where to Buy */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-bold text-stone-700 hover:text-orange-600 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange-500 hover:after:w-full after:transition-all after:duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Action Button: ONLY Order Now */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#stores"
                className="flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 rounded-xl shadow-md shadow-orange-600/20 hover:shadow-orange-600/35 hover:-translate-y-0.5 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Now</span>
              </a>
            </div>

            {/* Mobile Menu Hamburger Button */}
            <div className="flex items-center gap-2 md:hidden">
              <a
                href="#stores"
                className="p-2 text-white bg-orange-600 rounded-xl shadow-xs"
                aria-label="Order Now"
              >
                <ShoppingBag className="w-5 h-5" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl bg-stone-100 hover:bg-orange-50 text-stone-700 hover:text-orange-600 transition-colors focus:outline-hidden"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/98 backdrop-blur-md border-b border-orange-100 px-5 pt-4 pb-6 mt-3 shadow-xl transition-all animate-fade-in">
            <div className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-stone-800 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-colors"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </a>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-stone-100">
              <a
                href="#stores"
                onClick={handleLinkClick}
                className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 rounded-xl shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                Order Now
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
