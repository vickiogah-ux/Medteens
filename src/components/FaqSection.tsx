import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/storeData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4A5D4E]">
            Questions Answered
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2A211B] sm:text-4xl">
            Honest answers, clear care.
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E4DDD3] rounded-3xl border border-[#E4DDD3] bg-[#FAF7F2] px-3 sm:px-5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-2">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="group flex w-full items-center justify-between gap-4 rounded-2xl px-3 py-3.5 text-left transition-colors duration-200 hover:bg-[#F2ECE3]/75"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-[#2A211B] transition-colors group-hover:text-[#4A5D4E] sm:text-base">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isOpen
                        ? 'bg-[#EBF0EC] text-[#4A5D4E]'
                        : 'text-[#63564B] group-hover:bg-[#EBF0EC] group-hover:text-[#4A5D4E]'
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>
                {isOpen && (
                  <p className="px-3 pb-3.5 pt-1 pr-10 text-sm leading-relaxed text-[#63564B]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
