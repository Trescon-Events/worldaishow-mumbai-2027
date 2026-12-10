import React from 'react';
import { ArrowRight } from 'lucide-react';
import { OFFICIAL_LINKS, SITE_META } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';
import { DigitalPulsePatternBg, DigitalPulseRings, VortexElement } from './BrandElements';

const PASS_DETAILS = [
  { label: 'Dates', value: '20–21 April 2027 (Two Days)' },
  { label: 'Location', value: 'Mumbai, India' },
  { label: 'Access', value: 'All 5 Content Pillars & Executive Roundtables' },
  {
    label: 'Eligibility',
    value:
      'CIOs, CAIOs, CTOs, CDOs, CISOs, COOs, Transformation Heads, VPs, Directors and Senior IT Decision-Makers.',
  },
];

export const TicketsSection: React.FC = () => {
  return (
    <section
      id="tickets"
      className="relative overflow-hidden border-t border-[#0069B8]/35 bg-[#08121E] py-10 sm:py-12 lg:py-14"
    >
      {/* Official Digital Pulse Pattern + Digital-Pulse & Vortex-Element Accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <DigitalPulsePatternBg theme="dark" className="opacity-[0.14]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(65% 70% at 88% 18%, rgba(0, 105, 184, 0.24), transparent 68%), radial-gradient(45% 55% at 12% 85%, rgba(0, 158, 173, 0.14), transparent 64%)',
          }}
        />
        <DigitalPulseRings
          theme="dark"
          className="hidden md:block absolute -left-24 -top-24 w-[360px] opacity-[0.16]"
        />
        <VortexElement
          theme="dark"
          className="hidden lg:block absolute -right-28 -bottom-28 w-[460px] opacity-[0.16]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 4 Columns: Calm Institutional Editorial Context */}
          <ScrollReveal y={28} className="lg:col-span-4">
            <h2 className="type-h2 text-white">Tickets</h2>
            <p className="mt-3 font-display text-[22px] sm:text-[24px] font-semibold leading-snug tracking-[-0.015em] text-[#33B1BD]">
              Curated rooms, not open doors.
            </p>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#CCE1F1]">
              Every enterprise delegate seat in Mumbai is reviewed to preserve candid peer-level dialogue among leaders actively funding and deploying AI in production.
            </p>

            <div className="mt-8 border-t border-white/12 pt-6">
              <p className="text-[13px] text-[#99C3E3]">
                Representing a technology vendor or solution provider?
              </p>
              <a
                href={OFFICIAL_LINKS.sponsor}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[14px] font-semibold text-white transition-colors hover:border-[#33B1BD] hover:text-[#33B1BD]"
              >
                <span>Solution Provider / Sponsor Access</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>

          {/* Right 8 Columns: Tactile Brand Book Credential Pass (Cloud White + Sovereign Blue + Signal Teal + Pulse Orange Tag) */}
          <ScrollReveal y={38} scale={0.96} duration={0.7} delay={0.1} className="lg:col-span-8">
            <div className="relative flex flex-col overflow-hidden rounded-[12px] shadow-[0_32px_80px_rgba(0,0,0,0.58)] md:flex-row">
              {/* Main Credential Body — Cloud White (#F7F9FC) */}
              <div className="relative flex-1 bg-[#F7F9FC] p-5 sm:p-8 xl:p-10 text-[#08121E]">
                {/* Top Credential Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CCE1F1] pb-5">
                  <SmartImage
                    src={SITE_META.logos.headerDark}
                    fallbackSrc={SITE_META.logos.remoteHeaderDark}
                    alt="World AI Show: The Enterprise Edition — Mumbai"
                    fallbackText="WORLD AI SHOW"
                    fallbackClassName="font-display text-xs font-bold text-[#08121E]"
                    width={145}
                    height={50}
                    className="h-9 sm:h-11 w-auto object-contain"
                  />

                  <span className="inline-flex items-center rounded-[3px] bg-[#F15928] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white">
                    ADMIT ONE
                  </span>
                </div>

                {/* Pass Title & Exact Approved Copy */}
                <div className="mt-6 sm:mt-7">
                  <h3 className="font-display text-[28px] sm:text-[38px] font-bold leading-none tracking-[-0.03em] text-[#08121E]">
                    Delegate Pass
                  </h3>
                  <p className="mt-3 sm:mt-3.5 max-w-[46ch] text-[14.5px] sm:text-[15.5px] leading-[1.62] text-[#334A63]">
                    By qualification, for senior leaders with an active mandate to deploy enterprise AI.
                  </p>
                </div>

                {/* Swiss Tabular Metadata Rows */}
                <dl className="mt-7 divide-y divide-[#CCE1F1] border-y border-[#CCE1F1] text-[13.5px]">
                  {PASS_DETAILS.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[104px_minmax(0,1fr)] sm:items-baseline sm:gap-x-4"
                    >
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0069B8]">
                        {row.label}
                      </dt>
                      <dd className="font-semibold text-[#08121E]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Perforated Ticket Tear-Line with Scalloped Half-Notches */}
              <div className="relative flex h-7 md:h-auto items-center justify-center bg-gradient-to-b from-[#F7F9FC] from-50% to-[#0069B8] to-50% md:bg-none md:bg-[#F7F9FC] md:w-0">
                {/* Desktop vertical notches (top & bottom) */}
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -top-3.5 left-0 z-20 h-7 w-7 -translate-x-1/2 rounded-full bg-[#08121E]"
                />
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -bottom-3.5 left-0 z-20 h-7 w-7 -translate-x-1/2 rounded-full bg-[#08121E]"
                />
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute inset-y-4 left-0 z-10 border-l-2 border-dashed border-[#08121E]/25"
                />

                {/* Mobile horizontal notches (left & right) */}
                <span
                  aria-hidden="true"
                  className="md:hidden absolute -left-3.5 top-1/2 z-20 h-7 w-7 -translate-y-1/2 rounded-full bg-[#08121E]"
                />
                <span
                  aria-hidden="true"
                  className="md:hidden absolute -right-3.5 top-1/2 z-20 h-7 w-7 -translate-y-1/2 rounded-full bg-[#08121E]"
                />
                <span
                  aria-hidden="true"
                  className="md:hidden mx-5 w-full border-t-2 border-dashed border-[#08121E]/25"
                />
              </div>

              {/* Detachable Right Ticket Stub — Sovereign Blue (#0069B8 -> #003F6E) + Signal Teal Bottom Trim (Brand Book Event Badge Grammar) */}
              <div className="relative flex flex-col justify-between bg-gradient-to-b from-[#0069B8] to-[#003F6E] p-5 sm:p-7 xl:p-8 text-white md:w-[235px] xl:w-[265px] shrink-0">
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#CCECEF]">
                    EXECUTIVE CREDENTIAL
                  </div>
                  <div className="mt-2 font-display text-[22px] font-bold leading-tight tracking-[-0.02em] text-white">
                    By Qualification
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#E5F0F8]">
                    Subject to rapid executive verification by the Mumbai 2027 committee.
                  </p>
                </div>

                {/* Minimal Graphic Pass Barcode */}
                <div className="my-6 py-3 border-y border-white/20">
                  <div
                    className="flex h-9 w-full items-stretch justify-between gap-[2px]"
                    aria-hidden="true"
                  >
                    {[3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2].map(
                      (weight, idx) => (
                        <span
                          key={idx}
                          style={{ flexGrow: weight }}
                          className={`rounded-[0.5px] ${
                            idx % 2 === 0 ? 'bg-white' : 'bg-transparent'
                          }`}
                        />
                      )
                    )}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2 font-sans text-[9.5px] xl:text-[10.5px] font-bold tracking-[0.06em] xl:tracking-[0.12em] text-[#CCECEF]">
                    <span className="whitespace-nowrap">WAIS · MUM</span>
                    <span className="whitespace-nowrap">APR 20–21, 2027</span>
                  </div>
                </div>

                {/* Primary Pulse Orange CTA on Sovereign Blue Stub */}
                <a
                  href={OFFICIAL_LINKS.delegate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#F15928] px-5 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(241,89,40,0.34)] transition-all hover:bg-[#C14720] active:scale-[0.98]"
                >
                  <span>Book Tickets</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>

                {/* Brand Book Event Badge Signal Teal Footer Bar */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[4px] bg-[#009EAD]" aria-hidden="true" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
