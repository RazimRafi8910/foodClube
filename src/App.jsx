import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutStory from './components/AboutStory';
import ProductShowcase from './components/ProductShowcase';
import ProductModal from './components/ProductModal';
import QualityTech from './components/QualityTech';
import CookingGuide from './components/CookingGuide';
import RecipePairings from './components/RecipePairings';
import Testimonials from './components/Testimonials';
import StoreLocator from './components/StoreLocator';
import FAQSection from './components/FAQSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';
import Toast from './components/Toast';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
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

  const handleOpenStoreLocator = () => {
    const el = document.getElementById('stores');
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
        message: `🛒 ${product ? product.name : 'Snack'} is available for 10-min delivery via Blinkit, Instamart & Zepto!`
      });
    }
  };

  const scrollToSnacks = () => {
    const el = document.getElementById('snacks');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50/40 text-stone-800 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Toast Notification Container */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Navigation Bar */}
      <Navbar 
        onOpenTimer={() => handleOpenTimer(null)} 
        onOpenStoreLocator={handleOpenStoreLocator} 
      />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero 
          onOpenVideoModal={() => setIsVideoModalOpen(true)}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />

        {/* 2. Brand Story / About Us Teaser Section */}
        <AboutStory 
          onExploreProducts={scrollToSnacks}
        />

        {/* 3. Product Showcase Grid ("Our Bestsellers") */}
        <ProductShowcase 
          onSelectProduct={(p) => setSelectedProduct(p)}
          onOpenTimer={handleOpenTimer}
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

        {/* 7. Customer Testimonials & Social Proof Hashtag Wall */}
        <Testimonials />

        {/* 8. Store Locator / "Where to Buy" Banner & Pincode Checker */}
        <StoreLocator 
          onShowToast={showToast}
        />

        {/* 9. Frequently Asked Questions Accordion */}
        <FAQSection />

        {/* 10. Newsletter Signup Banner */}
        <Newsletter 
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

      {/* Interactive Quick Fry Video Masterclass Modal */}
      {isVideoModalOpen && (
        <VideoModal 
          onClose={() => setIsVideoModalOpen(false)}
          onExploreSnacks={scrollToSnacks}
        />
      )}
    </div>
  );
}
