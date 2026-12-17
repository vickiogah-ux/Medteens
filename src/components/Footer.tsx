import React, { useState } from 'react';
import { Leaf, ArrowRight, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-[#E4DDD3] bg-[#261E19] text-[#E7D9C4]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4A5D4E] text-[#FAF7F2]">
                <Leaf className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-medium text-[#FAF7F2]">Medteens</span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#A99B8C]">
                  Makers of DermaCare
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-sm font-display text-xl italic leading-snug text-[#FAF7F2]/90">
              “DermaCare – Nature-inspired care, researched with purpose, created for everyone.”
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#C7BBAE]">
              Medteens is a student-initiated skincare venture crafting DermaCare Antimicrobial Cocoa-Shea Balm from locally sourced cocoa butter, shea butter, coconut oil, and honey extract.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:col-span-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]">
                Explore
              </p>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#C7BBAE]">
                <li>
                  <a
                    href="#shop"
                    className="inline-block underline decoration-transparent underline-offset-4 transition-all duration-200 hover:translate-x-0.5 hover:text-[#FAF7F2] hover:decoration-[#E7D9C4]/60"
                  >
                    Shop Balm
                  </a>
                </li>
                <li>
                  <a
                    href="#ingredients"
                    className="inline-block underline decoration-transparent underline-offset-4 transition-all duration-200 hover:translate-x-0.5 hover:text-[#FAF7F2] hover:decoration-[#E7D9C4]/60"
                  >
                    Ingredients
                  </a>
                </li>
                <li>
                  <a
                    href="#harmattan"
                    className="inline-block underline decoration-transparent underline-offset-4 transition-all duration-200 hover:translate-x-0.5 hover:text-[#FAF7F2] hover:decoration-[#E7D9C4]/60"
                  >
                    Harmattan Care
                  </a>
                </li>
                <li>
                  <a
                    href="#research"
                    className="inline-block underline decoration-transparent underline-offset-4 transition-all duration-200 hover:translate-x-0.5 hover:text-[#FAF7F2] hover:decoration-[#E7D9C4]/60"
                  >
                    Student Research
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]">
                Community
              </p>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#C7BBAE]">
                <li>
                  <a
                    href="#community"
                    className="inline-block underline decoration-transparent underline-offset-4 transition-all duration-200 hover:translate-x-0.5 hover:text-[#FAF7F2] hover:decoration-[#E7D9C4]/60"
                  >
                    Free Samples
                  </a>
                </li>
                <li>
                  <a
                    href="#community"
                    className="inline-block underline decoration-transparent underline-offset-4 transition-all duration-200 hover:translate-x-0.5 hover:text-[#FAF7F2] hover:decoration-[#E7D9C4]/60"
                  >
                    Student Ambassadors
                  </a>
                </li>
                <li>
                  <a
                    href="#community"
                    className="inline-block underline decoration-transparent underline-offset-4 transition-all duration-200 hover:translate-x-0.5 hover:text-[#FAF7F2] hover:decoration-[#E7D9C4]/60"
                  >
                    Referral Discount
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="inline-block underline decoration-transparent underline-offset-4 transition-all duration-200 hover:translate-x-0.5 hover:text-[#FAF7F2] hover:decoration-[#E7D9C4]/60"
                  >
                    FAQ & Care Guide
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Updates Signup */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]">
              Research & Harmattan Updates
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#C7BBAE]">
              Receive antimicrobial testing updates, campus sample drops, and seasonal skincare tips.
            </p>

            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#4A5D4E]/35 px-4 py-2 text-xs text-[#FAF7F2]">
                <Check className="h-3.5 w-3.5 text-[#A5C0AA]" />
                You’re on the Medteens list.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address for updates"
                  className="flex-1 rounded-full border border-[#FAF7F2]/15 bg-[#FAF7F2]/8 px-4 py-2.5 text-xs text-[#FAF7F2] placeholder:text-[#A99B8C] focus:border-[#E7D9C4] focus:outline-none"
                />
                <button
                  type="submit"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4A5D4E] text-[#FAF7F2] transition-colors hover:bg-[#5A705E]"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal & Transparency Strip */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#FAF7F2]/10 pt-6 text-[11px] text-[#9E9183] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Medteens · DermaCare Skincare Initiative. All rights reserved.</p>
          <p className="max-w-md sm:text-right">
            Cosmetic skincare formulation. Potential antimicrobial properties are under scientific evaluation. Consult a clinician for persistent dermatological conditions.
          </p>
        </div>
      </div>
    </footer>
  );
};
