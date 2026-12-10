import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ALL_PAST_SPEAKERS } from '../data/innerPagesData';
import { InnerHero } from '../components/inner/InnerPageShell';
import { ScrollReveal } from '../components/ScrollReveal';
import { SmartImage } from '../components/SmartImage';
import { AppLink } from '../router/Router';
import { OFFICIAL_LINKS } from '../data/siteData';

const SPEAKER_AURAS = [
  'radial-gradient(120% 95% at 50% 40%, #FFFFFF 0%, #F2F7FB 36%, #99C3E3 72%, #0069B8 100%)',
  'radial-gradient(120% 95% at 44% 38%, #FFFFFF 0%, #E5F5F7 34%, #66C5CE 70%, #009EAD 100%)',
  'radial-gradient(120% 95% at 56% 40%, #FFFFFF 0%, #E5F0F8 36%, #66A5D4 72%, #005493 100%)',
  'radial-gradient(120% 95% at 50% 36%, #FFFFFF 0%, #E5F5F7 36%, #99D8DE 70%, #007E8A 100%)',
];

export const SpeakersPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSpeakers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_PAST_SPEAKERS.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.designation.toLowerCase().includes(q) ||
        s.company.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div>
      <InnerHero
        eyebrow="Speakers Hub · Mumbai 2027"
        backgroundImage="/images/speakers/Mumbai-speakers-banner.jpg"
        backgroundPosition="center 32%"
        title={
          <>
            Enterprise <span className="text-[#33B1BD]">Speakers</span>
          </>
        }
        description="45+ CIOs, CAIOs, CTOs, CDOs, CISOs, COOs, and enterprise transformation leaders are being curated for Mumbai 2027 based on live production evidence: the original baseline, trade-offs made, exception rates, and verified business outcomes."
        ctas={[
          { label: 'Apply to Speak', href: '/speaker-enquiry', variant: 'primary' },
          { label: 'Call for Speakers', href: '/agenda/call-for-speakers', variant: 'secondary' },
        ]}
      />

      <section id="lineup" className="relative overflow-hidden bg-[#F7F9FC] py-10 sm:py-12 lg:py-14">
        <div className="brand-micro-texture-light pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          {/* Search & Header Bar */}
          <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-[#CCE1F1] pb-6 md:flex-row md:items-end">
            <div>
              <h2 className="type-h2 text-[#08121E]">
                Global Series <span className="text-[#0069B8]">Past Speakers</span>
              </h2>
              <p className="mt-1.5 text-[14px] text-[#334A63]">
                Showing {filteredSpeakers.length} of {ALL_PAST_SPEAKERS.length} global series alumni speakers
              </p>
            </div>

            <div className="relative w-full md:max-w-[360px]">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475D75]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, designation, or company"
                className="h-11 w-full rounded-[6px] border border-[#99C3E3] bg-white pl-10 pr-4 text-[14px] text-[#08121E] placeholder:text-[#475D75] shadow-2xs focus:border-[#0069B8] focus:outline-none"
              />
            </div>
          </div>

          {/* 28-Speaker Editorial Grid */}
          {filteredSpeakers.length === 0 ? (
            <div className="rounded-[10px] border border-[#CCE1F1] bg-white px-6 py-14 text-center text-[15.5px] text-[#334A63]">
              No speakers match your current search or filter criteria.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredSpeakers.map((speaker, idx) => (
                <article
                  key={speaker.id}
                  className="group flex flex-col overflow-hidden rounded-[8px] border border-[#CCE1F1] bg-white shadow-[0_10px_28px_rgba(8,18,30,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0069B8] hover:shadow-[0_20px_46px_rgba(0,105,184,0.12)]"
                >
                  <div
                    className="relative aspect-[4/4.35] w-full overflow-hidden border-b-[3px] border-[#0069B8]"
                    style={{ background: SPEAKER_AURAS[idx % SPEAKER_AURAS.length] }}
                  >
                    <SmartImage
                      src={speaker.image}
                      alt={`${speaker.name}, ${speaker.company}`}
                      fallbackText={speaker.initials}
                      fallbackClassName="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold text-[#003F6E]/45"
                      className="absolute bottom-0 left-1/2 h-auto w-[104%] max-w-none -translate-x-1/2 contrast-[1.03] saturate-[1.04] transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 text-center">
                    <h3 className="font-display text-[17.5px] font-bold leading-snug tracking-[-0.015em] text-[#08121E]">
                      {speaker.name}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.48] text-[#334A63]">
                      {speaker.designation}
                    </p>
                    <div className="mt-auto pt-3 font-display text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#0069B8]">
                      {speaker.company}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Dual-Card Speakers CTA Section — Brand Book Light Editorial UI */}
      <section
        id="cta"
        className="border-t border-[#CCE1F1] bg-[#E5F0F8] py-9 sm:py-11 lg:py-12 text-[#08121E]"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
            {/* Card 1: Delegate Pass */}
            <ScrollReveal y={24}>
              <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[10px] border border-[#CCE1F1] bg-white p-7 sm:p-9 shadow-[0_12px_34px_rgba(8,18,30,0.05)]">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0069B8] via-[#009EAD] to-[#F15928]"
                  aria-hidden="true"
                />
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0069B8]">
                    EXECUTIVE DELEGATE ACCESS
                  </span>
                  <h2 className="mt-2.5 font-display text-[25px] sm:text-[30px] font-bold leading-[1.16] tracking-[-0.025em] text-[#08121E]">
                    Be in the room where{' '}
                    <span className="text-[#0069B8]">the operating model gets decided</span>
                  </h2>
                  <p className="mt-3.5 text-[15px] leading-[1.68] text-[#334A63]">
                    Delegate Pass — by qualification for senior enterprise technology, data, operations, and risk leaders.
                  </p>
                </div>
                <div className="mt-7 border-t border-[#CCE1F1] pt-6">
                  <AppLink
                    to={OFFICIAL_LINKS.delegate}
                    className="group inline-flex h-11 sm:h-12 items-center gap-2 rounded-[4px] bg-[#F15928] px-6 text-[14px] font-semibold text-white transition-all hover:bg-[#C14720] active:scale-[0.98]"
                  >
                    <span>Book tickets</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </AppLink>
                </div>
              </article>
            </ScrollReveal>

            {/* Card 2: Commercial Partnerships */}
            <ScrollReveal y={24} delay={0.08}>
              <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[10px] border border-[#CCE1F1] bg-white p-7 sm:p-9 shadow-[0_12px_34px_rgba(8,18,30,0.05)]">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0069B8] to-[#009EAD]"
                  aria-hidden="true"
                />
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0069B8]">
                    COMMERCIAL PARTNERSHIPS
                  </span>
                  <h2 className="mt-2.5 font-display text-[25px] sm:text-[30px] font-bold leading-[1.16] tracking-[-0.025em] text-[#08121E]">
                    Put your solutions in front of{' '}
                    <span className="text-[#0069B8]">the cross-functional buying unit</span>
                  </h2>
                  <p className="mt-3.5 text-[15px] leading-[1.68] text-[#334A63]">
                    Commercial partnerships are structured around standalone stage sessions, standardized exhibition spaces, and curated closed-door CXO boardrooms.
                  </p>
                </div>
                <div className="mt-7 border-t border-[#CCE1F1] pt-6">
                  <AppLink
                    to="/sponsorship-enquiry"
                    className="group inline-flex h-11 sm:h-12 items-center gap-2 rounded-[4px] border border-[#0069B8] bg-white px-6 text-[14px] font-semibold text-[#0069B8] transition-all hover:bg-[#E5F0F8] active:scale-[0.98]"
                  >
                    <span>Enquire for Sponsorship</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </AppLink>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
