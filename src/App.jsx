import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutStory from './components/AboutStory';
import ProductShowcase from './components/ProductShowcase';
import ProductModal from './components/ProductModal';
import QualityTech from './components/QualityTech';
import CookingGuide from './components/CookingGuide';
import RecipePairings from './components/RecipePairings';
import StoreLocator from './components/StoreLocator';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (toastObj) => {
    setToast(toastObj);
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const handleOpenTimer = (product) => {
    const el = document.getElementById('how-to-cook');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhereToBuy = (product) => {
    const el = document.getElementById('stores');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      showToast({
        type: 'info',
        message: `${product ? product.name : 'This snack'} is available at our partner stores.`
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f3ee] text-[#2c1818] flex flex-col font-sans selection:bg-[#660808] selection:text-[#f6efe6]">
      {/* Toast Notification Container */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Navigation Bar */}
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Brand Story / About Us Teaser Section */}
        <AboutStory />

        {/* 3. Product Showcase Grid ("Our Bestsellers") */}
        <ProductShowcase 
          onSelectProduct={(p) => setSelectedProduct(p)}
          onWhereToBuy={handleWhereToBuy}
        />

        {/* 4. "Why Frozen Snacks?" / Quality & Technology Spotlight */}
        <QualityTech />

        {/* 5. "How to Prepare" / Quick Cooking Guide & Live Timer Widget */}
        <CookingGuide 
          onShowToast={showToast}
        />

        {/* 6. Gourmet Dipping Sauces & Recipe Pairings */}
        <RecipePairings 
          onShowToast={showToast}
        />

        <StoreLocator 
          onShowToast={showToast}
        />
      </main>

      {/* 11. Footer */}
      <Footer />

      {/* Interactive Product Details & Recipe Modal */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onOpenTimer={handleOpenTimer}
          onWhereToBuy={handleWhereToBuy}
        />
      )}
    </div>
  );
}
