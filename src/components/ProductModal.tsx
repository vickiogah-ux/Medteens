import React, { useEffect, useState } from 'react';
import { X, Minus, Plus, Check, Droplets, Sparkles } from 'lucide-react';
import { Currency, Product } from '../types';
import {
  formatPrice,
  getProductComparePrice,
  getProductPrice,
} from '../data/storeData';

interface ProductModalProps {
  product: Product | null;
  currency: Currency;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  currency,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const price = getProductPrice(product, currency);
  const compareAt = getProductComparePrice(product, currency);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211B]/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E4DDD3] bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#E4DDD3] bg-[#FAF7F2]/90 text-[#2A211B] transition-colors hover:bg-[#F2ECE3]"
          aria-label="Close product details"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid md:grid-cols-12">
          {/* Image Column */}
          <div className="bg-[#F2ECE3] md:col-span-5">
            <img
              src={product.image}
              alt={product.name}
              className={`h-64 w-full object-cover md:h-full ${
                product.imagePosition || 'object-center'
              }`}
            />
          </div>

          {/* Info Column */}
          <div className="p-6 sm:p-8 md:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#EBF0EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#4A5D4E]">
                {product.size}
              </span>
              {product.badge && (
                <span className="rounded-full bg-[#F6EDE0] px-2.5 py-0.5 text-[11px] font-semibold text-[#8C6229]">
                  {product.badge}
                </span>
              )}
            </div>

            <h3
              id="product-modal-title"
              className="mt-3 font-display text-3xl font-medium leading-tight text-[#2A211B]"
            >
              {product.name}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#85786C]">
              {product.subtitle}
            </p>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-xl font-semibold text-[#2A211B]">
                {formatPrice(price, currency)}
              </span>
              {compareAt && (
                <span className="text-sm text-[#85786C] line-through">
                  {formatPrice(compareAt, currency)}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#63564B]">
              {product.fullDescription}
            </p>

            {/* Key Benefits */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2A211B]">
                Key Benefits
              </p>
              <ul className="mt-2.5 space-y-2">
                {product.keyBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#63564B]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4A5D4E]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How to Use & Ingredients */}
            <div className="mt-5 grid gap-3 rounded-2xl border border-[#E4DDD3] bg-[#F2ECE3]/55 p-4 text-xs">
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-[#2A211B]">
                  <Droplets className="h-3.5 w-3.5 text-[#4A5D4E]" />
                  How to Use
                </p>
                <p className="mt-1 leading-relaxed text-[#63564B]">{product.howToUse}</p>
              </div>
              <div className="border-t border-[#E4DDD3] pt-3">
                <p className="flex items-center gap-1.5 font-semibold text-[#2A211B]">
                  <Sparkles className="h-3.5 w-3.5 text-[#B8843F]" />
                  Full Botanical Ingredients
                </p>
                <p className="mt-1 leading-relaxed text-[#63564B]">
                  {product.ingredients.join(' · ')}
                </p>
              </div>
            </div>

            {/* Quantity + Add to Bag */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-[#E4DDD3] bg-[#FAF7F2]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-l-full text-[#63564B] transition-colors hover:bg-[#F2ECE3] hover:text-[#2A211B]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-semibold text-[#2A211B]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-r-full text-[#63564B] transition-colors hover:bg-[#F2ECE3] hover:text-[#2A211B]"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="flex-1 rounded-full bg-[#4A5D4E] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#394A3D] hover:shadow-[0_10px_22px_-10px_rgba(74,93,78,0.6)] active:translate-y-0"
              >
                Add to Bag · {formatPrice(price * quantity, currency)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
