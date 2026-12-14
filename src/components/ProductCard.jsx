import React from 'react';
import { Clock, ShoppingBag } from 'lucide-react';

function splitPack(packSize) {
  const match = String(packSize).match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (!match) {
    return { pack: packSize, size: packSize };
  }
  return { pack: match[1].trim(), size: match[2].trim() };
}

export default function ProductCard({ product, onWhereToBuy }) {
  const { pack, size } = splitPack(product.packSize);

  return (
    <article className="bg-white rounded-2xl overflow-hidden border border-stone-200 flex flex-col">
      <div className="aspect-4/3 bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-600">
          {product.subCategory}
        </p>
        <h3 className="mt-2 text-lg font-semibold text-stone-950 font-heading leading-snug">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-stone-500 leading-relaxed line-clamp-2">
          {product.shortDesc}
        </p>

        <dl className="mt-4 grid grid-cols-3 gap-2 text-xs">
          <div className="rounded-xl bg-stone-50 px-2.5 py-2">
            <dt className="text-stone-400 font-medium flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Cook
            </dt>
            <dd className="mt-0.5 font-semibold text-stone-800">{product.prepTime}</dd>
          </div>
          <div className="rounded-xl bg-stone-50 px-2.5 py-2">
            <dt className="text-stone-400 font-medium">Size</dt>
            <dd className="mt-0.5 font-semibold text-stone-800">{size}</dd>
          </div>
          <div className="rounded-xl bg-stone-50 px-2.5 py-2">
            <dt className="text-stone-400 font-medium">Pack</dt>
            <dd className="mt-0.5 font-semibold text-stone-800">{pack}</dd>
          </div>
        </dl>

        <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
          <p className="text-xl font-semibold text-stone-950 font-heading">₹{product.price}</p>
          <button
            type="button"
            onClick={() => onWhereToBuy(product)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-stone-950 hover:bg-orange-600 rounded-full transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            Buy
          </button>
        </div>
      </div>
    </article>
  );
}
