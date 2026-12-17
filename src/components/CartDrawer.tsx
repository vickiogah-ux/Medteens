import React, { useEffect, useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, Tag, ArrowRight, Truck } from 'lucide-react';
import { CartItem, Currency, PromoCode } from '../types';
import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  PROMO_CODES,
  formatPrice,
  getProductPrice,
} from '../data/storeData';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: Currency;
  appliedPromo: PromoCode | null;
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onApplyPromo: (promo: PromoCode | null) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  currency,
  appliedPromo,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onCheckout,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + getProductPrice(item.product, currency) * item.quantity,
    0
  );
  const discount = appliedPromo ? (subtotal * appliedPromo.discountPercent) / 100 : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const freeThreshold = FREE_DELIVERY_THRESHOLD[currency];
  const qualifiesFreeDelivery = discountedSubtotal >= freeThreshold || items.length === 0;
  const remainingForFree = Math.max(0, freeThreshold - discountedSubtotal);
  const progressPercent = Math.min(100, (discountedSubtotal / freeThreshold) * 100);
  const estimatedShipping = items.length === 0 || qualifiesFreeDelivery ? 0 : DELIVERY_FEE[currency];
  const total = discountedSubtotal + estimatedShipping;

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) return;

    const match = PROMO_CODES.find((p) => p.code === cleaned);
    if (match) {
      onApplyPromo(match);
      setPromoMessage({ type: 'success', text: `${match.label} applied.` });
      setPromoInput('');
    } else {
      setPromoMessage({
        type: 'error',
        text: 'Code not recognized. Try DERMA15 or STUDENT10.',
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2A211B]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4DDD3] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#4A5D4E]" strokeWidth={1.75} />
            <h2 className="font-display text-2xl font-medium text-[#2A211B]">Your Bag</h2>
            <span className="rounded-full bg-[#F2ECE3] px-2.5 py-0.5 text-xs font-medium text-[#63564B]">
              {items.reduce((acc, i) => acc + i.quantity, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#63564B] transition-colors hover:bg-[#F2ECE3] hover:text-[#2A211B]"
            aria-label="Close shopping bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {items.length > 0 && (
          <div className="border-b border-[#E4DDD3] bg-[#F2ECE3]/60 px-6 py-3">
            <div className="flex items-center gap-2 text-xs text-[#63564B]">
              <Truck className="h-3.5 w-3.5 shrink-0 text-[#4A5D4E]" />
              {qualifiesFreeDelivery ? (
                <span className="font-medium text-[#4A5D4E]">
                  You’ve unlocked complimentary standard delivery.
                </span>
              ) : (
                <span>
                  Add <strong className="text-[#2A211B]">{formatPrice(remainingForFree, currency)}</strong> more for free delivery (campus pickup is always free).
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E4DDD3]">
              <div
                className="h-full rounded-full bg-[#4A5D4E] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F2ECE3] text-[#85786C]">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <p className="mt-4 font-display text-2xl font-medium text-[#2A211B]">
                Your bag is currently empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#63564B]">
                Explore our locally sourced Cocoa-Shea Balm sizes or try a starter discovery sample.
              </p>
              <a
                href="#shop"
                onClick={onClose}
                className="mt-6 rounded-full bg-[#4A5D4E] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#394A3D]"
              >
                Browse Products
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#E4DDD3]">
              {items.map(({ product, quantity }) => {
                const unitPrice = getProductPrice(product, currency);
                return (
                  <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`h-20 w-20 shrink-0 rounded-xl border border-[#E4DDD3] object-cover ${
                        product.imagePosition || 'object-center'
                      }`}
                    />
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-[#2A211B]">{product.name}</h3>
                          <p className="text-xs text-[#85786C]">{product.size}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          className="text-[#85786C] transition-colors hover:text-[#2A211B]"
                          aria-label={`Remove ${product.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center rounded-full border border-[#E4DDD3] bg-[#FAF7F2]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                            className="flex h-7 w-7 items-center justify-center text-[#63564B] hover:text-[#2A211B]"
                            aria-label={`Decrease quantity of ${product.name}`}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold text-[#2A211B]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                            className="flex h-7 w-7 items-center justify-center text-[#63564B] hover:text-[#2A211B]"
                            aria-label={`Increase quantity of ${product.name}`}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-[#2A211B]">
                          {formatPrice(unitPrice * quantity, currency)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer / Totals */}
        {items.length > 0 && (
          <div className="border-t border-[#E4DDD3] bg-[#F2ECE3]/55 px-6 py-5">
            {/* Promo Code */}
            <form onSubmit={handlePromoSubmit} className="mb-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#85786C]" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Referral or student code (DERMA15)"
                    className="w-full rounded-full border border-[#E4DDD3] bg-[#FAF7F2] py-2 pl-8 pr-3 text-xs text-[#2A211B] placeholder:text-[#85786C] focus:border-[#4A5D4E] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full border border-[#2A211B]/20 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#2A211B] transition-colors hover:bg-[#2A211B] hover:text-[#FAF7F2]"
                >
                  Apply
                </button>
              </div>
              {appliedPromo && (
                <div className="mt-2 flex items-center justify-between rounded-lg bg-[#EBF0EC] px-3 py-1.5 text-xs text-[#4A5D4E]">
                  <span>
                    <strong>{appliedPromo.code}</strong> · {appliedPromo.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onApplyPromo(null);
                      setPromoMessage(null);
                    }}
                    className="font-semibold underline hover:text-[#2A211B]"
                  >
                    Remove
                  </button>
                </div>
              )}
              {promoMessage && !appliedPromo && (
                <p
                  className={`mt-1.5 text-xs ${
                    promoMessage.type === 'error' ? 'text-[#9B4437]' : 'text-[#4A5D4E]'
                  }`}
                >
                  {promoMessage.text}
                </p>
              )}
            </form>

            {/* Totals Breakdown */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#63564B]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal, currency)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#4A5D4E]">
                  <span>Discount ({appliedPromo?.discountPercent}%)</span>
                  <span>-{formatPrice(discount, currency)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#63564B]">
                <span>Estimated Delivery</span>
                <span>
                  {estimatedShipping === 0 ? 'Free' : formatPrice(estimatedShipping, currency)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E4DDD3] pt-2.5 text-base font-semibold text-[#2A211B]">
                <span>Total</span>
                <span>{formatPrice(total, currency)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="group mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#4A5D4E] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#394A3D] hover:shadow-[0_10px_22px_-10px_rgba(74,93,78,0.6)] active:translate-y-0"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
