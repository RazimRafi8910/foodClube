import React from 'react';
import ProductCard from './ProductCard';
import { PRODUCTS_DATA } from '../data/productsData';

export default function ProductShowcase({ onSelectProduct, onWhereToBuy }) {
  const bestsellers = [
    PRODUCTS_DATA[0],
    PRODUCTS_DATA[1],
    PRODUCTS_DATA[2],
  ];

  return (
    <section id="snacks" className="py-20 bg-[#f7f3ee]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="text-4xl sm:text-5xl text-[#2a1216] font-heading">
            Our bestsellers
          </h2>
          <p className="mt-3 text-[#5c463f] text-sm sm:text-base leading-relaxed">
            Crafted with farm-fresh ingredients and flash-frozen at −38°C. Cook straight from the freezer in under five minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {bestsellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onWhereToBuy={onWhereToBuy}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
