import React from 'react';
import { ArrowRight, FlaskConical, ShieldCheck, Sprout, Sparkles } from 'lucide-react';
import { Currency } from '../types';
import { formatPrice, PRODUCTS, getProductPrice } from '../data/storeData';

interface HeroProps {
  currency: Currency;
  onQuickAddFlagship: () => void;
}

const TRUST_PILLARS = [
  {
    icon: Sprout,
    title: 'Locally Sourced',
    subtitle: 'Cocoa, shea, coconut & honey',
  },
  {
    icon: FlaskConical,
    title: 'Student-Researched',
    subtitle: 'Scientifically investigated',
  },
  {
    icon: ShieldCheck,
    title: 'Harmattan Barrier',
    subtitle: 'Built for dry, harsh weather',
  },
  {
    icon: Sparkles,
    title: 'Honest Pricing',
    subtitle: 'Accessible daily skincare',
  },
];

export const Hero: React.FC<HeroProps> = ({ currency, onQuickAddFlagship }) => {
  const flagship = PRODUCTS[0];

  return (
    <section className="relative overflow-hidden border-b border-[#E4DDD3]/70 bg-[#FAF7F2]">
      {/* Subtle organic radial glow */}
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#E7D9C4]/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-[320px] w-[320px] rounded-full bg-[#EBF0EC]/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy */}
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E4DDD3] bg-[#F2ECE3]/80 px-3.5 py-1.5 text-xs font-medium text-[#63564B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4A5D4E]" />
              Medteens · Student-Initiated Natural Skincare Innovation
            </div>

            <h1 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-[#2A211B] sm:text-5xl lg:text-[3.5rem]">
              Nature-inspired care,{' '}
              <span className="italic text-[#4A5D4E]">researched with purpose</span>, created for everyone.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#63564B] sm:text-[1.05rem]">
              Created by <strong className="font-semibold text-[#2A211B]">Medteens</strong>,{' '}
              <strong className="font-semibold text-[#2A211B]">DermaCare Antimicrobial Cocoa-Shea Balm</strong> is an
              affordable, skin-friendly balm made from locally sourced cocoa butter, shea butter, coconut oil, and honey
              extract to soothe dry skin, rashes, and protect against the harsh Harmattan season.
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#shop"
                className="group inline-flex items-center gap-2 rounded-full bg-[#4A5D4E] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#394A3D] hover:shadow-[0_12px_26px_-10px_rgba(74,93,78,0.55)] active:translate-y-0 active:scale-[0.98]"
              >
                Shop the Balm
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={onQuickAddFlagship}
                className="inline-flex items-center gap-2 rounded-full border border-[#2A211B]/25 bg-[#FAF7F2] px-6 py-3.5 text-sm font-semibold text-[#2A211B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A5D4E] hover:bg-[#EBF0EC]/80 hover:text-[#2A211B] hover:shadow-xs active:translate-y-0 active:scale-[0.98]"
              >
                Quick Add 100g · {formatPrice(getProductPrice(flagship, currency), currency)}
              </button>
            </div>

            {/* Secondary link */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#85786C]">
              <a
                href="#community"
                className="rounded-md px-1.5 py-0.5 underline decoration-[#C9BFAF] underline-offset-4 transition-all duration-200 hover:bg-[#F2ECE3] hover:text-[#4A5D4E] hover:decoration-[#4A5D4E]"
              >
                Request a free sample
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="#research"
                className="rounded-md px-1.5 py-0.5 underline decoration-[#C9BFAF] underline-offset-4 transition-all duration-200 hover:bg-[#F2ECE3] hover:text-[#4A5D4E] hover:decoration-[#4A5D4E]"
              >
                Explore our scientific testing
              </a>
            </div>
          </div>

          {/* Studio Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-[#E4DDD3] bg-[#F2ECE3] shadow-[0_24px_60px_-28px_rgba(42,33,27,0.18)]">
                <img
                  src="/images/hero-balm.jpg"
                  alt="DermaCare Antimicrobial Cocoa-Shea Balm frosted amber glass jar alongside raw shea butter, cocoa butter, and honey"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              {/* Subtle Floating Formulation Card */}
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#E4DDD3] bg-[#FAF7F2]/95 px-4 py-3 backdrop-blur-sm sm:absolute sm:-bottom-5 sm:left-5 sm:right-5 sm:mt-0 sm:shadow-sm">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5D4E]">
                    4 Pure Local Botanicals
                  </p>
                  <p className="mt-0.5 text-xs text-[#63564B]">
                    Cocoa Butter · Shea Butter · Coconut Oil · Honey Extract
                  </p>
                </div>
                <span className="hidden rounded-full bg-[#F6EDE0] px-3 py-1 text-xs font-medium text-[#8C6229] sm:inline-block">
                  From {formatPrice(currency === 'NGN' ? 500 : 0.75, currency)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle 4-Pillar Trust Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-[#E4DDD3] pt-8 sm:mt-16 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F2ECE3] text-[#4A5D4E]">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#2A211B]">{pillar.title}</p>
                  <p className="mt-0.5 text-xs text-[#85786C]">{pillar.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
