import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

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

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-[#5a1624]/95 backdrop-blur-md' : 'bg-[#6e1c2c]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[4.5rem]">
          <a href="#home" className="flex items-center shrink-0">
            <span className="block h-14 w-44 overflow-hidden">
              <img
                src="/kissa-logo.jpg"
                alt="Kissa — Premium Food Products"
                className="h-44 w-44 max-w-none object-cover object-center -mt-[4.6rem]"
              />
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm tracking-wide text-[#f6efe6]/85 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#stores"
              className="inline-flex px-5 py-2 text-sm tracking-wide text-[#6e1c2c] bg-[#f6efe6] hover:bg-white transition-colors"
            >
              Order now
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#f6efe6]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 px-5 py-4 bg-[#5a1624]">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-2 py-2.5 text-sm text-[#f6efe6]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#stores"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 text-center px-4 py-2.5 text-sm text-[#6e1c2c] bg-[#f6efe6]"
            >
              Order now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
