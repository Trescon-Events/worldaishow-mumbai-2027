import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ALL_PAST_SPEAKERS } from '../data/innerPagesData';
import { InnerHero } from '../components/inner/InnerPageShell';
import { ScrollReveal } from '../components/ScrollReveal';
import { SmartImage } from '../components/SmartImage';
import { AppLink } from '../router/Router';

const SPEAKER_AURAS = [
  'radial-gradient(120% 95% at 50% 42%, #FFFFFF 0%, #EEF9FF 36%, #9EE3FF 68%, #F4C542 100%)',
  'radial-gradient(120% 95% at 44% 38%, #FFFFFF 0%, #F2FAFF 34%, #82D8FF 66%, #F9C74F 100%)',
  'radial-gradient(120% 95% at 56% 40%, #FFFFFF 0%, #ECFAFF 36%, #7BE0F5 66%, #F4C542 100%)',
  'radial-gradient(120% 95% at 50% 36%, #FFFFFF 0%, #F0F9FF 34%, #8CD6FF 66%, #FAD161 100%)',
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
            Enterprise <span className="text-[#F4C542]">Speakers</span>
          </>
        }
        description="45+ CIOs, CAIOs, CTOs, CDOs, CISOs, COOs, and enterprise transformation leaders are being curated for Mumbai 2027 based on live production evidence: the original baseline, trade-offs made, exception rates, and verified business outcomes."
        ctas={[
          { label: 'Apply to Speak', href: '/speaker-enquiry', variant: 'primary' },
          { label: 'Call for Speakers', href: '/agenda/call-for-speakers', variant: 'secondary' },
        ]}
      />

      <section id="lineup" className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          {/* Mumbai 2027 Speaker Intake Banner */}
          <ScrollReveal y={24} className="mb-14">
            <div className="flex flex-col items-start justify-between gap-6 rounded-[10px] border border-[#F4C542]/45 bg-gradient-to-r from-[#061D4A] via-[#07142C] to-[#030814] p-7 sm:p-9 text-white shadow-[0_24px_56px_rgba(7,18,36,0.18)] lg:flex-row lg:items-center">
              <div className="max-w-[740px]">
                <span className="inline-flex items-center gap-2 rounded-[4px] bg-[#F4C542] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#071224]">
                  Mumbai 2027 Speaker Intake · Unannounced Slots Open
                </span>
                <h2 className="mt-3.5 font-display text-[22px] sm:text-[26px] font-bold leading-snug text-white">
                  If you have scaled AI in production, we want you on the stage
                </h2>
                <p className="mt-2 text-[14.5px] sm:text-[15px] leading-relaxed text-[#C2D0E3]">
                  Mumbai 2027 speaker announcements release in waves following steering committee review. Apply to join the 45+ enterprise speakers below, or browse past speakers from the global World AI Show series.
                </p>
              </div>
              <AppLink
                to="/speaker-enquiry"
                className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-[4px] bg-[#F4C542] px-7 text-[14.5px] font-semibold text-[#071224] shadow-[0_12px_28px_rgba(244,197,66,0.28)] transition-all hover:bg-[#FAD364]"
              >
                <span>Apply to Speak</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </AppLink>
            </div>
          </ScrollReveal>

          {/* Search & Header Bar */}
          <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-[#DCE4EE] pb-6 md:flex-row md:items-end">
            <div>
              <h2 className="type-h2 text-[#071224]">
                Global Series <span className="text-[#D49B00]">Past Speakers</span>
              </h2>
              <p className="mt-1.5 text-[14px] text-[#475569]">
                Showing {filteredSpeakers.length} of {ALL_PAST_SPEAKERS.length} global series alumni speakers
              </p>
            </div>

            <div className="relative w-full md:max-w-[360px]">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, designation, or company"
                className="h-11 w-full rounded-[6px] border border-[#CBD5E1] bg-white pl-10 pr-4 text-[14px] text-[#071224] placeholder:text-[#64748B] shadow-2xs focus:border-[#071224] focus:outline-none"
              />
            </div>
          </div>

          {/* 28-Speaker Editorial Grid */}
          {filteredSpeakers.length === 0 ? (
            <div className="rounded-[10px] border border-[#DCE4EE] bg-white px-6 py-14 text-center text-[15.5px] text-[#475569]">
              No speakers match your current search or filter criteria.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredSpeakers.map((speaker, idx) => (
                <article
                  key={speaker.id}
                  className="group flex flex-col overflow-hidden rounded-[8px] border border-[#DCE4EE] bg-white shadow-[0_10px_28px_rgba(7,18,36,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F4C542] hover:shadow-[0_20px_46px_rgba(7,18,36,0.11)]"
                >
                  <div
                    className="relative aspect-[4/4.35] w-full overflow-hidden border-b-[2px] border-[#F4C542]"
                    style={{ background: SPEAKER_AURAS[idx % SPEAKER_AURAS.length] }}
                  >
                    <SmartImage
                      src={speaker.image}
                      alt={`${speaker.name}, ${speaker.company}`}
                      fallbackText={speaker.initials}
                      fallbackClassName="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold text-[#093275]/45"
                      className="absolute bottom-0 left-1/2 h-auto w-[104%] max-w-none -translate-x-1/2 contrast-[1.03] saturate-[1.04] transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 text-center">
                    <h3 className="font-display text-[17.5px] font-bold leading-snug tracking-[-0.015em] text-[#071224]">
                      {speaker.name}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.48] text-[#475569]">
                      {speaker.designation}
                    </p>
                    <div className="mt-auto pt-3 font-company text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#0052A8]">
                      {speaker.company}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Dual-Card Speakers CTA Section */}
      <section id="cta" className="border-t border-white/10 bg-[#0B101B] py-16 sm:py-20 lg:py-24 text-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
            {/* Card 1: Delegate Pass */}
            <ScrollReveal y={26}>
              <article className="flex h-full flex-col justify-between rounded-[12px] border border-[#F4C542]/40 bg-gradient-to-br from-[#0F2142] via-[#071329] to-[#030814] p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4C542]">
                    EXECUTIVE DELEGATE ACCESS
                  </span>
                  <h2 className="mt-3 font-display text-[26px] sm:text-[34px] font-bold leading-[1.14] tracking-[-0.025em] text-white">
                    Be in the room where{' '}
                    <span className="text-[#F4C542]">the operating model gets decided</span>
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.68] text-[#C2D0E3]">
                    Delegate Pass — by invitation and qualification for senior enterprise technology, data, operations, and risk leaders.
                  </p>
                </div>
                <div className="mt-8 border-t border-white/10 pt-6">
                  <AppLink
                    to="/attend/delegate"
                    className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#F4C542] px-7 text-[14.5px] font-semibold text-[#060A12] transition-all hover:bg-[#FAD364]"
                  >
                    <span>Book tickets</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </AppLink>
                </div>
              </article>
            </ScrollReveal>

            {/* Card 2: Commercial Partnerships */}
            <ScrollReveal y={26} delay={0.08}>
              <article className="flex h-full flex-col justify-between rounded-[12px] border border-white/16 bg-gradient-to-br from-[#0B234A] via-[#071530] to-[#030814] p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#38BDF8]">
                    COMMERCIAL PARTNERSHIPS
                  </span>
                  <h2 className="mt-3 font-display text-[26px] sm:text-[34px] font-bold leading-[1.14] tracking-[-0.025em] text-white">
                    Put your solutions in front of{' '}
                    <span className="text-[#F4C542]">the cross-functional buying unit</span>
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.68] text-[#C2D0E3]">
                    Commercial partnerships are structured around standalone stage sessions, standardized exhibition spaces, and curated closed-door CXO boardrooms.
                  </p>
                </div>
                <div className="mt-8 border-t border-white/10 pt-6">
                  <AppLink
                    to="/sponsorship-enquiry"
                    className="group inline-flex h-12 items-center gap-2 rounded-[4px] border border-[#F4C542] bg-[#F4C542]/10 px-7 text-[14.5px] font-semibold text-[#F4C542] transition-all hover:bg-[#F4C542] hover:text-[#060A12]"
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
