import React, { useState } from 'react';
import {
  Gift,
  Copy,
  Check,
  GraduationCap,
  MessageSquare,
  Send,
  Sparkles,
} from 'lucide-react';
import { PromoCode } from '../types';
import { PROMO_CODES } from '../data/storeData';

interface CommunityHubProps {
  onApplyReferralPromo: (promo: PromoCode) => void;
}

type FormTab = 'sample' | 'ambassador' | 'enquiry';

export const CommunityHub: React.FC<CommunityHubProps> = ({ onApplyReferralPromo }) => {
  const [activeTab, setActiveTab] = useState<FormTab>('sample');
  const [copiedCode, setCopiedCode] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [institution, setInstitution] = useState('');
  const [details, setDetails] = useState('');
  const [submittedTab, setSubmittedTab] = useState<FormTab | null>(null);

  const referralPromo = PROMO_CODES[0]; // DERMA15

  const handleCopyAndApply = async () => {
    try {
      await navigator.clipboard.writeText(referralPromo.code);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
    onApplyReferralPromo(referralPromo);
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmittedTab(activeTab);
    setName('');
    setEmail('');
    setPhone('');
    setInstitution('');
    setDetails('');
  };

  const tabMeta: Record<
    FormTab,
    { label: string; heading: string; subtext: string; buttonText: string; detailPlaceholder: string }
  > = {
    sample: {
      label: 'Free Sample',
      heading: 'Request a Complimentary 15g Sample',
      subtext:
        'Experience DermaCare Antimicrobial Cocoa-Shea Balm firsthand before buying a full jar. Available across partner campuses and local communities.',
      buttonText: 'Request Free Sample',
      detailPlaceholder: 'Share your main skin concern (e.g., Harmattan dryness, dry hands, rashes) and pickup area...',
    },
    ambassador: {
      label: 'Student Ambassador',
      heading: 'Join the Medteens Student Ambassador Network',
      subtext:
        'Help share affordable, student-researched skincare on your campus. Ambassadors receive DermaCare sample kits, referral rewards, and early access to research updates.',
      buttonText: 'Apply as Ambassador',
      detailPlaceholder: 'Tell us briefly about your campus community and why you would love to represent Medteens & DermaCare...',
    },
    enquiry: {
      label: 'Customer Enquiry',
      heading: 'Questions, Feedback, or Bulk Orders',
      subtext:
        'Have a question about ingredients, pricing, campus stockists, or wholesale orders? Send us a quick note and our team will respond promptly.',
      buttonText: 'Send Enquiry',
      detailPlaceholder: 'How can our team help you today?',
    },
  };

  const current = tabMeta[activeTab];

  return (
    <section id="community" className="scroll-mt-24 bg-[#F2ECE3]/65 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Referral & Growth Perks */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4A5D4E]">
                Community & Access
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2A211B] sm:text-4xl">
                Built with students, shared through community.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#63564B]">
                We grow through real people who trust our balm — offering free samples, student ambassador partnerships, and meaningful referral savings.
              </p>
            </div>

            {/* Referral Discount Card */}
            <div className="rounded-3xl border border-[#4A5D4E]/25 bg-[#4A5D4E] p-6 text-[#FAF7F2]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E7D9C4]">
                <Gift className="h-4 w-4" />
                Referral Discount · Save 15%
              </div>
              <h3 className="mt-2 font-display text-2xl font-medium">
                Share warmth this Harmattan, save on every order.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#FAF7F2]/85">
                Use or share code <strong className="font-semibold text-white">DERMA15</strong> at checkout for 15% off your order — or click below to copy and apply it straight to your bag.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[#FAF7F2]/30 bg-[#FAF7F2]/10 px-4 py-2 font-mono text-xs font-semibold tracking-widest text-white">
                  {referralPromo.code}
                </span>
                <button
                  type="button"
                  onClick={handleCopyAndApply}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#2A211B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7D9C4] hover:shadow-sm active:translate-y-0"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#4A5D4E]" />
                      Copied & Applied to Bag
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy & Apply Code
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Subtle Student Ambassador Highlight */}
            <div className="rounded-2xl border border-[#E4DDD3] bg-[#FAF7F2] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F6EDE0] text-[#8C6229]">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#2A211B]">
                    Student Discount Always Available
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#63564B]">
                    Use code <strong className="font-semibold text-[#2A211B]">STUDENT10</strong> anytime for 10% off, or apply to become a campus ambassador with free sample packs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3-Tab Form */}
          <div className="rounded-3xl border border-[#E4DDD3] bg-[#FAF7F2] p-6 shadow-xs sm:p-8 lg:col-span-7">
            {/* Tabs */}
            <div
              className="flex flex-wrap gap-2 border-b border-[#E4DDD3] pb-4"
              role="tablist"
              aria-label="Community requests"
            >
              {(
                [
                  { id: 'sample', icon: Sparkles, label: 'Request Free Sample' },
                  { id: 'ambassador', icon: GraduationCap, label: 'Student Ambassador' },
                  { id: 'enquiry', icon: MessageSquare, label: 'Customer Enquiry' },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSubmittedTab(null);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#2A211B] text-[#FAF7F2] shadow-xs'
                        : 'border border-transparent bg-[#F2ECE3] text-[#63564B] hover:-translate-y-0.5 hover:border-[#4A5D4E]/40 hover:bg-[#EBF0EC] hover:text-[#2A211B]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {submittedTab === activeTab ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EBF0EC] text-[#4A5D4E]">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium text-[#2A211B]">
                  Request Received
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#63564B]">
                  Thank you for connecting with Medteens. Our student team has logged your{' '}
                  {current.label.toLowerCase()} and will follow up within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedTab(null)}
                  className="mt-6 rounded-full border border-[#E4DDD3] px-5 py-2 text-xs font-semibold text-[#2A211B] hover:bg-[#F2ECE3]"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5">
                <h3 className="font-display text-2xl font-medium text-[#2A211B]">
                  {current.heading}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#63564B]">{current.subtext}</p>

                <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hub-name"
                      className="mb-1 block text-xs font-medium text-[#2A211B]"
                    >
                      Full Name
                    </label>
                    <input
                      id="hub-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#E4DDD3] bg-white px-3.5 py-2.5 text-sm text-[#2A211B] placeholder:text-[#9C9084] focus:border-[#4A5D4E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hub-email"
                      className="mb-1 block text-xs font-medium text-[#2A211B]"
                    >
                      Email Address
                    </label>
                    <input
                      id="hub-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#E4DDD3] bg-white px-3.5 py-2.5 text-sm text-[#2A211B] placeholder:text-[#9C9084] focus:border-[#4A5D4E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hub-phone"
                      className="mb-1 block text-xs font-medium text-[#2A211B]"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="hub-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234..."
                      className="w-full rounded-xl border border-[#E4DDD3] bg-white px-3.5 py-2.5 text-sm text-[#2A211B] placeholder:text-[#9C9084] focus:border-[#4A5D4E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hub-location"
                      className="mb-1 block text-xs font-medium text-[#2A211B]"
                    >
                      {activeTab === 'ambassador' ? 'University / Campus' : 'Campus or City'}
                    </label>
                    <input
                      id="hub-location"
                      type="text"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder={
                        activeTab === 'ambassador' ? 'e.g., Covenant University' : 'e.g., Lagos / Ota'
                      }
                      className="w-full rounded-xl border border-[#E4DDD3] bg-white px-3.5 py-2.5 text-sm text-[#2A211B] placeholder:text-[#9C9084] focus:border-[#4A5D4E] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="hub-details"
                      className="mb-1 block text-xs font-medium text-[#2A211B]"
                    >
                      Message
                    </label>
                    <textarea
                      id="hub-details"
                      rows={3}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder={current.detailPlaceholder}
                      className="w-full resize-none rounded-xl border border-[#E4DDD3] bg-white px-3.5 py-2.5 text-sm text-[#2A211B] placeholder:text-[#9C9084] focus:border-[#4A5D4E] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#4A5D4E] px-6 py-3 text-xs font-semibold text-[#FAF7F2] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#394A3D] hover:shadow-[0_10px_22px_-10px_rgba(74,93,78,0.6)] active:translate-y-0"
                >
                  <Send className="h-3.5 w-3.5" />
                  {current.buttonText}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
