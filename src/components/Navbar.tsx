import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Leaf } from 'lucide-react';
import { Currency } from '../types';

interface NavbarProps {
  cartCount: number;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Shop', href: '#shop' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'Harmattan Care', href: '#harmattan' },
  { label: 'Research', href: '#research' },
  { label: 'Community', href: '#community' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  currency,
  onCurrencyChange,
  onOpenCart,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DDD3]/80 bg-[#FAF7F2]/92 backdrop-blur-md">
      {/* Subtle Announcement Bar */}
      <div className="bg-[#4A5D4E] px-4 py-2 text-center text-xs tracking-wide text-[#FAF7F2]">
        <span className="font-medium">Harmattan Season Care</span>
        <span className="mx-2 opacity-60">·</span>
        <span>
          Use code <strong className="font-semibold underline underline-offset-2">DERMA15</strong> for 15% referral savings
        </span>
        <span className="hidden sm:inline">
          <span className="mx-2 opacity-60">·</span>
          Free delivery over {currency === 'NGN' ? '₦6,000' : '$8.50'}
        </span>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-[#2A211B] transition-opacity hover:opacity-85"
          aria-label="Medteens Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBF0EC] text-[#4A5D4E] transition-colors group-hover:bg-[#4A5D4E] group-hover:text-[#FAF7F2]">
            <Leaf className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl font-semibold tracking-tight text-[#2A211B]">
              Medteens
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#85786C]">
              DermaCare Skincare
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-hover rounded-full px-3.5 py-2 text-sm font-medium text-[#63564B] transition-all duration-200 hover:bg-[#F2ECE3]/85 hover:text-[#2A211B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Subtle Currency Toggle */}
          <div
            className="flex items-center rounded-full border border-[#E4DDD3] bg-[#F2ECE3]/70 p-0.5 text-xs transition-colors hover:border-[#C9BFAF]"
            role="group"
            aria-label="Select currency"
          >
            <button
              type="button"
              onClick={() => onCurrencyChange('NGN')}
              className={`rounded-full px-2.5 py-1 font-medium transition-all duration-200 ${
                currency === 'NGN'
                  ? 'bg-[#FAF7F2] text-[#2A211B] shadow-xs'
                  : 'text-[#63564B] hover:bg-[#FAF7F2]/60 hover:text-[#2A211B]'
              }`}
            >
              ₦ NGN
            </button>
            <button
              type="button"
              onClick={() => onCurrencyChange('USD')}
              className={`rounded-full px-2.5 py-1 font-medium transition-all duration-200 ${
                currency === 'USD'
                  ? 'bg-[#FAF7F2] text-[#2A211B] shadow-xs'
                  : 'text-[#63564B] hover:bg-[#FAF7F2]/60 hover:text-[#2A211B]'
              }`}
            >
              $ USD
            </button>
          </div>

          {/* Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            className="group relative flex items-center gap-2 rounded-full border border-[#E4DDD3] bg-[#FAF7F2] px-3.5 py-2 text-sm font-medium text-[#2A211B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A5D4E] hover:bg-[#F2ECE3] hover:shadow-xs active:translate-y-0"
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            <ShoppingBag
              className="h-4 w-4 text-[#4A5D4E] transition-transform duration-200 group-hover:scale-110"
              strokeWidth={1.8}
            />
            <span className="hidden sm:inline">Bag</span>
            <span
              className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold transition-colors ${
                cartCount > 0
                  ? 'bg-[#4A5D4E] text-[#FAF7F2] group-hover:bg-[#394A3D]'
                  : 'bg-[#E4DDD3] text-[#63564B] group-hover:bg-[#4A5D4E]/15 group-hover:text-[#4A5D4E]'
              }`}
            >
              {cartCount}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4DDD3] text-[#2A211B] transition-colors hover:border-[#4A5D4E] hover:bg-[#F2ECE3] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E4DDD3] bg-[#FAF7F2] px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#2A211B] transition-colors hover:bg-[#F2ECE3]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
