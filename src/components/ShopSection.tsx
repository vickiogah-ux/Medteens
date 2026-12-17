import React, { useState } from 'react';
import { Plus, Eye, Check } from 'lucide-react';
import { Currency, Product, ProductCategory } from '../types';
import {
  PRODUCTS,
  formatPrice,
  getProductComparePrice,
  getProductPrice,
} from '../data/storeData';

interface ShopSectionProps {
  currency: Currency;
  onAddToCart: (product: Product, quantity?: number) => void;
  onSelectProduct: (product: Product) => void;
}

const CATEGORIES: Array<{ id: ProductCategory; label: string }> = [
  { id: 'all', label: 'All Products' },
  { id: 'balms', label: 'Single Balms' },
  { id: 'bundles', label: 'Value Bundles' },
  { id: 'samples', label: 'Discovery Sample' },
];

export const ShopSection: React.FC<ShopSectionProps> = ({
  currency,
  onAddToCart,
  onSelectProduct,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  const handleAdd = (product: Product) => {
    onAddToCart(product, 1);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1200);
  };

  return (
    <section id="shop" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4A5D4E]">
              The Medteens Shop
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2A211B] sm:text-4xl">
              Everyday skin protection, priced for real life.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#63564B]">
              Every jar carries the same locally sourced cocoa-shea, coconut, and honey formulation. Choose the size that fits your routine, campus bag, or household.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter products by category"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#2A211B] text-[#FAF7F2] shadow-xs'
                      : 'border border-[#E4DDD3] bg-[#FAF7F2] text-[#63564B] hover:-translate-y-0.5 hover:border-[#4A5D4E] hover:bg-[#EBF0EC]/70 hover:text-[#2A211B]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const price = getProductPrice(product, currency);
            const compareAt = getProductComparePrice(product, currency);
            const isAdded = recentlyAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#FAF7F2] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#4A5D4E]/45 hover:shadow-[0_20px_44px_-22px_rgba(42,33,27,0.22)]"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden bg-[#F2ECE3]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="group/img relative block w-full text-left"
                    aria-label={`View details for ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={`${product.name} — ${product.size}`}
                      className={`aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                        product.imagePosition || 'object-center'
                      }`}
                    />
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#2A211B]/0 transition-colors duration-300 group-hover/img:bg-[#2A211B]/18">
                      <span className="translate-y-2 rounded-full bg-[#FAF7F2]/95 px-3.5 py-1.5 text-xs font-semibold text-[#2A211B] opacity-0 shadow-sm backdrop-blur-xs transition-all duration-250 group-hover/img:translate-y-0 group-hover/img:opacity-100">
                        Quick View
                      </span>
                    </span>
                  </button>

                  {product.badge && (
                    <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full bg-[#FAF7F2]/92 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#2A211B] backdrop-blur-sm">
                      {product.badge}
                    </span>
                  )}

                  <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#2A211B]/75 px-2.5 py-1 text-[11px] font-medium text-[#FAF7F2] backdrop-blur-xs">
                    {product.size}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#85786C]">
                        {product.subtitle}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-medium leading-snug text-[#2A211B]">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left underline decoration-transparent underline-offset-4 transition-all duration-200 hover:text-[#4A5D4E] hover:decoration-[#4A5D4E]/50"
                        >
                          {product.name}
                        </button>
                      </h3>
                    </div>
                  </div>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#63564B]">
                    {product.shortDescription}
                  </p>

                  {/* Price + Actions */}
                  <div className="mt-5 flex items-center justify-between border-t border-[#E4DDD3]/70 pt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-semibold text-[#2A211B]">
                        {formatPrice(price, currency)}
                      </span>
                      {compareAt && (
                        <span className="text-xs text-[#85786C] line-through">
                          {formatPrice(compareAt, currency)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4DDD3] text-[#63564B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A5D4E] hover:bg-[#EBF0EC] hover:text-[#4A5D4E] active:translate-y-0"
                        aria-label={`Quick view ${product.name}`}
                        title="Quick view"
                      >
                        <Eye className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 active:scale-[0.97] ${
                          isAdded
                            ? 'bg-[#2A211B] text-[#FAF7F2]'
                            : 'bg-[#4A5D4E] text-[#FAF7F2] hover:-translate-y-0.5 hover:bg-[#394A3D] hover:shadow-[0_8px_18px_-8px_rgba(74,93,78,0.65)] active:translate-y-0'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            Add to Bag
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
