import React from 'react';

function splitPack(packSize = '') {
  const match = packSize.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (match) {
    return { pack: match[1].trim(), size: match[2].trim() };
  }
  return { pack: packSize, size: '—' };
}

export default function ProductCard({ product, onSelect, onWhereToBuy }) {
  const { pack, size } = splitPack(product.packSize);

  return (
    <article className="bg-white border border-[#eadfd6] flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="aspect-4/3 overflow-hidden bg-[#f3ece6] text-left"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </button>

      <div className="p-5 flex-1 flex flex-col">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#8b3044]">
          {product.subCategory}
        </p>
        <h3 className="mt-2 text-2xl text-[#2a1216] font-heading leading-tight">
          <button type="button" onClick={() => onSelect(product)} className="text-left hover:text-[#6e1c2c]">
            {product.name}
          </button>
        </h3>
        <p className="mt-2 text-sm text-[#6b564e] leading-relaxed line-clamp-2">
          {product.shortDesc}
        </p>

        <dl className="mt-5 grid grid-cols-3 gap-3 text-xs border-t border-[#eadfd6] pt-4">
          <div>
            <dt className="text-[#9a847b] tracking-wide uppercase text-[10px]">Cook</dt>
            <dd className="mt-1 text-[#2a1216] font-medium">{product.prepTime}</dd>
          </div>
          <div>
            <dt className="text-[#9a847b] tracking-wide uppercase text-[10px]">Size</dt>
            <dd className="mt-1 text-[#2a1216] font-medium">{size}</dd>
          </div>
          <div>
            <dt className="text-[#9a847b] tracking-wide uppercase text-[10px]">Pack</dt>
            <dd className="mt-1 text-[#2a1216] font-medium">{pack}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-xl text-[#2a1216] font-heading">₹{product.price}</p>
          <button
            type="button"
            onClick={() => onWhereToBuy(product)}
            className="px-5 py-2.5 text-sm text-[#f6efe6] bg-[#6e1c2c] hover:bg-[#541522] transition-colors"
          >
            Buy
          </button>
        </div>
      </div>
    </article>
  );
}
