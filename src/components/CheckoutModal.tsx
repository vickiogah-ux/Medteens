import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Copy, Check, Truck, MapPin, ShieldCheck } from 'lucide-react';
import { CartItem, Currency, OrderRecord, PromoCode } from '../types';
import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  formatPrice,
  getProductPrice,
} from '../data/storeData';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  currency: Currency;
  appliedPromo: PromoCode | null;
  onClose: () => void;
  onOrderComplete: (order: OrderRecord) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  currency,
  appliedPromo,
  onClose,
  onOrderComplete,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'campus-pickup'>('delivery');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'pay-on-delivery' | 'bank-transfer' | 'card'>(
    'pay-on-delivery'
  );
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const handleClose = () => {
    setConfirmedOrder(null);
    setError('');
    setCopiedReceipt(false);
    onClose();
  };

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + getProductPrice(item.product, currency) * item.quantity,
    0
  );
  const discount = appliedPromo ? (subtotal * appliedPromo.discountPercent) / 100 : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const qualifiesFreeDelivery =
    deliveryMethod === 'campus-pickup' || discountedSubtotal >= FREE_DELIVERY_THRESHOLD[currency];
  const shipping = qualifiesFreeDelivery ? 0 : DELIVERY_FEE[currency];
  const total = discountedSubtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.trim() || !phone.trim()) {
      setError('Please enter your full name, email address, and phone number.');
      return;
    }
    if (deliveryMethod === 'delivery' && !address.trim()) {
      setError('Please enter your delivery address or switch to free campus pickup.');
      return;
    }

    setError('');
    const reference = `MT-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: OrderRecord = {
      reference,
      createdAt: new Date().toLocaleString(),
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      deliveryMethod,
      address:
        deliveryMethod === 'campus-pickup'
          ? 'Medteens Campus Pickup Point'
          : address.trim(),
      paymentMethod,
      items: items.map((i) => ({
        name: i.product.name,
        size: i.product.size,
        quantity: i.quantity,
        unitPrice: getProductPrice(i.product, currency),
      })),
      currency,
      subtotal,
      discount,
      shipping,
      total,
      promoCode: appliedPromo?.code,
    };

    setConfirmedOrder(record);
    onOrderComplete(record);
  };

  const handleCopySummary = async () => {
    if (!confirmedOrder) return;
    const lines = [
      `Medteens — DermaCare Order Receipt (${confirmedOrder.reference})`,
      `Customer: ${confirmedOrder.customerName} (${confirmedOrder.phone})`,
      `Fulfillment: ${confirmedOrder.address}`,
      `Payment: ${confirmedOrder.paymentMethod.replace(/-/g, ' ')}`,
      `Items:`,
      ...confirmedOrder.items.map(
        (item) =>
          `- ${item.quantity}x ${item.name} (${item.size}) — ${formatPrice(
            item.unitPrice * item.quantity,
            confirmedOrder.currency
          )}`
      ),
      `Total: ${formatPrice(confirmedOrder.total, confirmedOrder.currency)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedReceipt(true);
      window.setTimeout(() => setCopiedReceipt(false), 2000);
    } catch {
      setCopiedReceipt(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211B]/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
      onClick={handleClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E4DDD3] bg-[#FAF7F2] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#E4DDD3] text-[#63564B] hover:bg-[#F2ECE3] hover:text-[#2A211B]"
          aria-label="Close checkout"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmedOrder ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EBF0EC] text-[#4A5D4E]">
              <CheckCircle2 className="h-8 w-8" strokeWidth={1.75} />
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#4A5D4E]">
              Order Confirmed
            </p>
            <h3
              id="checkout-title"
              className="mt-1 font-display text-3xl font-medium text-[#2A211B]"
            >
              Thank you, {confirmedOrder.customerName.split(' ')[0]}.
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#63564B]">
              We’ve recorded your Medteens order under reference{' '}
              <strong className="font-semibold text-[#2A211B]">{confirmedOrder.reference}</strong>.
              Our team will reach out shortly via {confirmedOrder.phone} to confirm
              dispatch.
            </p>

            {/* Receipt Summary Box */}
            <div className="mt-6 rounded-2xl border border-[#E4DDD3] bg-[#F2ECE3]/60 p-5 text-left text-sm">
              <div className="flex items-center justify-between border-b border-[#E4DDD3] pb-3 text-xs text-[#63564B]">
                <span>Ref: {confirmedOrder.reference}</span>
                <span>{confirmedOrder.createdAt}</span>
              </div>

              <ul className="my-3 space-y-2">
                {confirmedOrder.items.map((item) => (
                  <li key={`${item.name}-${item.size}`} className="flex justify-between text-xs">
                    <span className="text-[#2A211B]">
                      {item.quantity} × {item.name} ({item.size})
                    </span>
                    <span className="font-medium text-[#2A211B]">
                      {formatPrice(item.unitPrice * item.quantity, confirmedOrder.currency)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-1 border-t border-[#E4DDD3] pt-3 text-xs text-[#63564B]">
                <div className="flex justify-between">
                  <span>Fulfillment</span>
                  <span className="text-right text-[#2A211B]">{confirmedOrder.address}</span>
                </div>
                {confirmedOrder.discount > 0 && (
                  <div className="flex justify-between text-[#4A5D4E]">
                    <span>Promo ({confirmedOrder.promoCode})</span>
                    <span>-{formatPrice(confirmedOrder.discount, confirmedOrder.currency)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>
                    {confirmedOrder.shipping === 0
                      ? 'Free'
                      : formatPrice(confirmedOrder.shipping, confirmedOrder.currency)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 text-sm font-semibold text-[#2A211B]">
                  <span>Total</span>
                  <span>{formatPrice(confirmedOrder.total, confirmedOrder.currency)}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-2 rounded-full border border-[#E4DDD3] bg-[#FAF7F2] px-5 py-2.5 text-xs font-semibold text-[#2A211B] transition-colors hover:bg-[#F2ECE3]"
              >
                {copiedReceipt ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#4A5D4E]" />
                    Receipt Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Order Summary
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClose}
                className="rounded-full bg-[#4A5D4E] px-6 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#394A3D]"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4A5D4E]">
              Simple Checkout
            </p>
            <h3 id="checkout-title" className="mt-1 font-display text-3xl font-medium text-[#2A211B]">
              Complete Your Order
            </h3>
            <p className="mt-1 text-xs text-[#63564B]">
              Fast order placement with campus pickup or doorstep delivery.
            </p>

            {/* Fulfillment Mode */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDeliveryMethod('delivery')}
                className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-left transition-all ${
                  deliveryMethod === 'delivery'
                    ? 'border-[#4A5D4E] bg-[#EBF0EC]/65'
                    : 'border-[#E4DDD3] bg-[#FAF7F2] hover:border-[#C9BFAF]'
                }`}
              >
                <Truck className="h-4 w-4 shrink-0 text-[#4A5D4E]" />
                <div>
                  <p className="text-xs font-semibold text-[#2A211B]">Doorstep Delivery</p>
                  <p className="text-[11px] text-[#63564B]">
                    {discountedSubtotal >= FREE_DELIVERY_THRESHOLD[currency]
                      ? 'Free on this order'
                      : formatPrice(DELIVERY_FEE[currency], currency)}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryMethod('campus-pickup')}
                className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-left transition-all ${
                  deliveryMethod === 'campus-pickup'
                    ? 'border-[#4A5D4E] bg-[#EBF0EC]/65'
                    : 'border-[#E4DDD3] bg-[#FAF7F2] hover:border-[#C9BFAF]'
                }`}
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#4A5D4E]" />
                <div>
                  <p className="text-xs font-semibold text-[#2A211B]">Campus Pickup</p>
                  <p className="text-[11px] text-[#4A5D4E]">Always Free</p>
                </div>
              </button>
            </div>

            {/* Contact & Address Inputs */}
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-[#2A211B]" htmlFor="co-name">
                  Full Name
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Amara Okafor"
                  className="w-full rounded-xl border border-[#E4DDD3] bg-white px-3.5 py-2.5 text-sm text-[#2A211B] placeholder:text-[#9C9084] focus:border-[#4A5D4E] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#2A211B]" htmlFor="co-email">
                  Email Address
                </label>
                <input
                  id="co-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#E4DDD3] bg-white px-3.5 py-2.5 text-sm text-[#2A211B] placeholder:text-[#9C9084] focus:border-[#4A5D4E] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#2A211B]" htmlFor="co-phone">
                  Phone / WhatsApp
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full rounded-xl border border-[#E4DDD3] bg-white px-3.5 py-2.5 text-sm text-[#2A211B] placeholder:text-[#9C9084] focus:border-[#4A5D4E] focus:outline-none"
                />
              </div>

              {deliveryMethod === 'delivery' && (
                <div className="sm:col-span-2">
                  <label
                    className="mb-1 block text-xs font-medium text-[#2A211B]"
                    htmlFor="co-address"
                  >
                    Delivery Address & City
                  </label>
                  <input
                    id="co-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street address, hostel/hall, or neighborhood & city"
                    className="w-full rounded-xl border border-[#E4DDD3] bg-white px-3.5 py-2.5 text-sm text-[#2A211B] placeholder:text-[#9C9084] focus:border-[#4A5D4E] focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Payment Option */}
            <div className="mt-5">
              <p className="mb-2 text-xs font-medium text-[#2A211B]">Preferred Payment Method</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {[
                  { id: 'pay-on-delivery', label: 'Pay on Delivery' },
                  { id: 'bank-transfer', label: 'Bank Transfer' },
                  { id: 'card', label: 'Debit / Credit Card' },
                ].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      setPaymentMethod(option.id as 'pay-on-delivery' | 'bank-transfer' | 'card')
                    }
                    className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-all ${
                      paymentMethod === option.id
                        ? 'border-[#4A5D4E] bg-[#EBF0EC]/65 text-[#2A211B]'
                        : 'border-[#E4DDD3] bg-white text-[#63564B] hover:border-[#C9BFAF]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Order Summary Strip */}
            <div className="mt-5 rounded-2xl border border-[#E4DDD3] bg-[#F2ECE3]/65 p-4 text-xs">
              <div className="flex justify-between text-[#63564B]">
                <span>
                  {items.reduce((sum, i) => sum + i.quantity, 0)} item(s)
                  {appliedPromo ? ` · Code ${appliedPromo.code}` : ''}
                </span>
                <span>{formatPrice(discountedSubtotal, currency)}</span>
              </div>
              <div className="mt-1 flex justify-between text-[#63564B]">
                <span>
                  {deliveryMethod === 'campus-pickup' ? 'Campus Pickup' : 'Standard Delivery'}
                </span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping, currency)}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-[#E4DDD3] pt-2 text-sm font-semibold text-[#2A211B]">
                <span>Total to Pay</span>
                <span>{formatPrice(total, currency)}</span>
              </div>
            </div>

            {error && <p className="mt-3 text-xs font-medium text-[#9B4437]">{error}</p>}

            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#4A5D4E] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#394A3D] hover:shadow-[0_10px_22px_-10px_rgba(74,93,78,0.6)] active:translate-y-0"
            >
              <ShieldCheck className="h-4 w-4" />
              Place Order · {formatPrice(total, currency)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
