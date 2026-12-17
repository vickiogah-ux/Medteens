import React, { useState } from 'react';
import { Wind, HeartHandshake, ShieldAlert, Users, Sparkles } from 'lucide-react';
import { SKIN_CONCERNS } from '../data/storeData';

const ICONS = {
  harmattan: Wind,
  rashes: HeartHandshake,
  fungal: ShieldAlert,
  everyday: Users,
};

export const HarmattanCareSection: React.FC = () => {
  const [activeId, setActiveId] = useState(SKIN_CONCERNS[0].id);
  const activeConcern = SKIN_CONCERNS.find((c) => c.id === activeId) ?? SKIN_CONCERNS[0];

  return (
    <section id="harmattan" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4A5D4E]">
            Targeted Skin Protection
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2A211B] sm:text-4xl">
            Created for everyday concerns — and built for Harmattan.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#63564B]">
            Explore how our cocoa-shea balm supports skin comfort across common concerns affecting people of all age groups and backgrounds.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive Selector List */}
          <div className="flex flex-col gap-2.5 lg:col-span-5" role="tablist" aria-label="Skin concerns">
            {SKIN_CONCERNS.map((concern) => {
              const Icon = ICONS[concern.id as keyof typeof ICONS];
              const isActive = concern.id === activeId;
              return (
                <button
                  key={concern.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(concern.id)}
                  className={`group flex items-center gap-3.5 rounded-2xl border px-5 py-4 text-left transition-all duration-200 ${
                    isActive
                      ? 'border-[#4A5D4E] bg-[#4A5D4E] text-[#FAF7F2] shadow-sm'
                      : 'border-[#E4DDD3] bg-[#FAF7F2] text-[#2A211B] hover:translate-x-1 hover:border-[#4A5D4E]/50 hover:bg-[#EBF0EC]/55 hover:shadow-xs'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#FAF7F2]/15 text-[#FAF7F2]'
                        : 'bg-[#F2ECE3] text-[#4A5D4E] group-hover:bg-[#4A5D4E] group-hover:text-[#FAF7F2]'
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{concern.label}</p>
                    <p
                      className={`mt-0.5 text-xs ${
                        isActive ? 'text-[#FAF7F2]/80' : 'text-[#85786C]'
                      }`}
                    >
                      {concern.suitability}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E4DDD3] bg-[#F2ECE3]/65 p-6 sm:p-9 lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#4A5D4E]">
                <Sparkles className="h-3.5 w-3.5" />
                {activeConcern.label}
              </span>

              <h3 className="mt-4 font-display text-3xl font-medium leading-snug text-[#2A211B]">
                {activeConcern.headline}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#63564B] sm:text-base">
                {activeConcern.summary}
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-[#E4DDD3] bg-[#FAF7F2] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D4E]">
                Recommended Application Ritual
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#2A211B]">{activeConcern.tip}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
