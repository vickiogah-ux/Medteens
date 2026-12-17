import React from 'react';
import { FlaskConical, CheckCircle2, Clock } from 'lucide-react';
import { RESEARCH_STAGES } from '../data/storeData';

export const ScienceSection: React.FC = () => {
  return (
    <section
      id="research"
      className="scroll-mt-24 border-y border-[#E4DDD3]/80 bg-[#FAF7F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative Left */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EBF0EC] px-3.5 py-1.5 text-xs font-semibold text-[#4A5D4E]">
              <FlaskConical className="h-3.5 w-3.5" />
              Medteens Student-Led Initiative
            </div>

            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-[#2A211B] sm:text-4xl">
              Bridging affordability and effective skincare through research.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#63564B]">
              Medteens created DermaCare as a student-initiated project after observing how dry skin, rashes, and superficial fungal issues frequently go unaddressed — often because reliable skincare feels either overly harsh or too expensive.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#63564B]">
              Our goal goes beyond crafting a gentle natural balm: we are committed to scientifically investigating its potential antimicrobial effectiveness through appropriate laboratory testing, keeping our communication honest and evidence-minded.
            </p>

            {/* Transparent Research Note */}
            <div className="mt-6 rounded-2xl border border-[#E4DDD3] bg-[#F2ECE3]/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2A211B]">
                Our Scientific Transparency Pledge
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#63564B]">
                We formulate with locally sourced botanicals known for skin-protective and potential antimicrobial qualities, and we publish results only as laboratory evaluations are completed. DermaCare is a cosmetic skincare balm and is not a replacement for prescribed medical treatment.
              </p>
            </div>
          </div>

          {/* 4-Stage Research Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {RESEARCH_STAGES.map((stage) => {
              const isCompleted = stage.status === 'Completed';
              return (
                <div
                  key={stage.step}
                  className="flex flex-col justify-between rounded-2xl border border-[#E4DDD3] bg-[#FAF7F2] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl font-medium text-[#B8843F]">
                        {stage.step}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          isCompleted
                            ? 'bg-[#EBF0EC] text-[#4A5D4E]'
                            : 'bg-[#F6EDE0] text-[#8C6229]'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {stage.status}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-medium text-[#2A211B]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#63564B]">
                      {stage.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
