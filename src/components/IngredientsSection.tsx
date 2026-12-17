import React from 'react';
import { INGREDIENTS_DATA } from '../data/storeData';

export const IngredientsSection: React.FC = () => {
  return (
    <section
      id="ingredients"
      className="scroll-mt-24 border-y border-[#E4DDD3]/80 bg-[#F2ECE3]/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Botanical Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#E4DDD3] bg-[#FAF7F2] shadow-[0_18px_48px_-28px_rgba(42,33,27,0.2)]">
              <img
                src="/images/ingredients-flatlay.jpg"
                alt="Locally sourced raw shea butter, cocoa butter, cold-pressed coconut oil, and golden honey extract"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#85786C]">
              Every ingredient is locally sourced to preserve natural potency while keeping DermaCare accessible and affordable for everyday communities.
            </p>
          </div>

          {/* 4 Ingredients Details */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4A5D4E]">
              Pure Local Formulation
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2A211B] sm:text-4xl">
              Four locally sourced ingredients, each chosen with purpose.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#63564B]">
              No unnecessary fillers or inflated cosmetic claims. Just a thoughtfully balanced blend selected for moisturising, skin-protective, and potential antimicrobial properties.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {INGREDIENTS_DATA.map((item, idx) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-[#E4DDD3] bg-[#FAF7F2] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A5D4E]">
                      0{idx + 1} · {item.role}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-medium text-[#2A211B]">
                    {item.name}
                  </h3>
                  <p className="text-xs italic text-[#85786C]">{item.latin}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#63564B]">
                    {item.description}
                  </p>
                  <p className="mt-3 border-t border-[#E4DDD3]/70 pt-2.5 text-[11px] text-[#85786C]">
                    Origin: {item.origin}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
