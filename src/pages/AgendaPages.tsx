import React, { useMemo, useState } from 'react';
import { ArrowRight, Clock, MapPin, Search, X } from 'lucide-react';
import {
  AGENDA_DAY_TABS,
  AGENDA_FORMATS,
  AGENDA_SUBNAV,
  ALL_PAST_SPEAKERS,
  ENTERPRISE_SCHEDULE,
  INDIA_SERIES_ROADMAP,
  VISION_CARDS,
} from '../data/innerPagesData';
import { TALKING_POINTS } from '../data/siteData';
import {
  InnerClosingCta,
  InnerHero,
  InnerSplitSection,
  NumberedFeatureGrid,
  SubNavBar,
} from '../components/inner/InnerPageShell';
import { ScrollReveal } from '../components/ScrollReveal';
import { SmartImage } from '../components/SmartImage';
import { AnimatedVortex } from '../components/AnimatedVortex';
import { AppLink } from '../router/Router';
import { assetUrl } from '../utils/assetUrl';

/* ================= SHARED FIVE PILLARS EDITORIAL GRID ================= */

const FivePillarsEditorialBand: React.FC = () => (
  <section className="border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20 lg:py-24">
    <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
      <ScrollReveal y={24} className="mb-12 text-center">
        <span className="mb-2.5 inline-block text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0052A8]">
          Curated Agenda
        </span>
        <h2 className="type-h2 text-[#071224]">
          Five Talking Points.{' '}
          <span className="text-[#D49B00]">Two Days.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[60ch] text-[15.5px] leading-relaxed text-[#475569]">
          Workforce restructuring, operating-model change, and verified ROI run across all five.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TALKING_POINTS.map((pillar, idx) => (
          <ScrollReveal
            key={pillar.index}
            y={24}
            delay={idx * 0.05}
            className={idx === 3 ? 'lg:col-span-2' : ''}
          >
            <article className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-white shadow-[0_10px_32px_rgba(7,18,36,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F4C542] hover:shadow-[0_20px_48px_rgba(7,18,36,0.1)]">
              <div className="relative h-48 sm:h-52 w-full overflow-hidden border-b-[3px] border-[#F4C542] bg-[#071224]">
                <img
                  src={assetUrl(pillar.image)}
                  alt={pillar.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030814]/80 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center rounded-[3px] bg-[#F4C542] px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#071224]">
                  Pillar {pillar.index}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-[20px] font-bold leading-snug tracking-[-0.02em] text-[#071224]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-4">
                  {pillar.keyFocus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[4px] border border-[#DCE4EE] bg-[#F6F8FC] px-2.5 py-1 text-[11.5px] font-semibold text-[#2C4766]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

/* ================= 1. /agenda — AGENDA OVERVIEW ================= */

export const AgendaOverviewPage: React.FC = () => {
  return (
    <div>
      <InnerHero
        eyebrow="Executive Programme · Mumbai 2027"
        backgroundImage="/images/agenda/Agenda-bg.webp"
        title={
          <>
            Two days,
            <br />
            <span className="text-[#F4C542]">five operational decisions.</span>
          </>
        }
        ctas={[
          { label: 'View Full 2-Day Schedule', href: '/agenda/agenda', variant: 'primary' },
          { label: 'Explore 5 Content Pillars', href: '/agenda/themes', variant: 'secondary' },
        ]}
      />
      <SubNavBar items={AGENDA_SUBNAV} />

      <InnerSplitSection
        eyebrow="Executive Programme Design"
        title={
          <>
            Operational ownership over{' '}
            <span className="text-[#D49B00]">technology demonstrations.</span>
          </>
        }
        imageSrc="/images/agenda/About.webp"
        imageAlt="Executives networking at World AI Show"
        ctaLabel="Explore 2-Day Schedule"
        ctaHref="/agenda/agenda"
        theme="white"
      >
        <p>
          World AI Show: The Enterprise Edition | Mumbai 2027 is a two-day executive conference for 300+ CIOs, CTOs, Chief AI Officers, CDOs, CISOs, COOs, and enterprise transformation leaders turning AI pilots into governed, measurable enterprise performance.
        </p>
        <p>
          As Edition 1 of the World AI Show Series in India, the programme is built around five operational decisions that every cross-functional enterprise buying group must resolve across strategy, production workflow redesign, agentic autonomy, data context, and proportionate trust.
        </p>
      </InnerSplitSection>

      {/* Formats Driving Execution */}
      <section className="border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-12 text-center">
            <h2 className="type-h2 text-[#071224]">
              The formats <span className="text-[#D49B00]">driving execution.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-[60ch] text-[15.5px] leading-relaxed text-[#475569]">
              A working executive programme across 2 Days — every session structured for production evidence.
            </p>
          </ScrollReveal>

          {/* 2-Column Day 1 & Day 2 Focus Table */}
          <ScrollReveal y={24} delay={0.05} className="mb-12">
            <div className="grid grid-cols-1 overflow-hidden rounded-[10px] border border-[#071224]/14 bg-[#071224] text-white shadow-[0_20px_54px_rgba(7,18,36,0.14)] md:grid-cols-2">
              <div className="border-b border-white/12 p-7 sm:p-9 md:border-b-0 md:border-r">
                <span className="inline-block text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#F4C542]">
                  Day 01 · Enterprise Execution
                </span>
                <p className="mt-3 text-[16.5px] font-medium leading-relaxed text-[#E2E8F0]">
                  Day 1 focuses on enterprise execution, architectures, and agentic autonomy.
                </p>
              </div>
              <div className="p-7 sm:p-9">
                <span className="inline-block text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#38BDF8]">
                  Day 02 · Strategy to Scale
                </span>
                <p className="mt-3 text-[16.5px] font-medium leading-relaxed text-[#E2E8F0]">
                  Day 2 focuses on repeatable delivery, operating models, governance, and measuring enterprise business value.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* 3 Format Cards */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {AGENDA_FORMATS.map((item, idx) => (
              <ScrollReveal key={item.title} y={24} delay={idx * 0.06}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-white shadow-[0_12px_36px_rgba(7,18,36,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F4C542]">
                  <div className="h-56 w-full overflow-hidden border-b-[3px] border-[#F4C542] bg-[#071224]">
                    <img
                      src={assetUrl(item.image)}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-[20px] font-bold leading-snug text-[#071224]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.68] text-[#475569]">
                      {item.text}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <InnerClosingCta seriesLabel="Edition 1 · India Series Launch" />
    </div>
  );
};

/* ================= 2. /agenda/agenda — FULL 2-DAY SCHEDULE ================= */

export const AgendaSchedulePage: React.FC = () => {
  const [activeDay, setActiveDay] = useState('2027-04-20');
  const [activeTrack, setActiveTrack] = useState('all');
  const [activeSessionType, setActiveSessionType] = useState('');
  const [query, setQuery] = useState('');

  const sessionTypes = useMemo(
    () => Array.from(new Set(ENTERPRISE_SCHEDULE.map((s) => s.typeTitle))),
    []
  );

  const trackTabs = useMemo(() => {
    const sessionsForDay = ENTERPRISE_SCHEDULE.filter((s) => s.dayKey === activeDay);
    return Array.from(new Map(sessionsForDay.map((s) => [s.trackId, s.trackTitle])).entries()).map(
      ([id, title]) => ({ id, title })
    );
  }, [activeDay]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENTERPRISE_SCHEDULE.filter((session) => {
      const dayMatches = session.dayKey === activeDay;
      const trackMatches = activeTrack === 'all' || session.trackId === activeTrack;
      const typeMatches = !activeSessionType || session.typeTitle === activeSessionType;
      const searchMatches =
        !q ||
        session.title.toLowerCase().includes(q) ||
        session.description.toLowerCase().includes(q) ||
        session.typeTitle.toLowerCase().includes(q);
      return dayMatches && trackMatches && typeMatches && searchMatches;
    });
  }, [activeDay, activeTrack, activeSessionType, query]);

  const activeDayObj = AGENDA_DAY_TABS.find((d) => d.key === activeDay) || AGENDA_DAY_TABS[0];
  const hasActiveFilters = activeTrack !== 'all' || Boolean(activeSessionType) || Boolean(query);

  return (
    <div>
      <InnerHero
        eyebrow="Full 2-Day Timeline · 20–21 April 2027"
        backgroundImage="/images/agenda/mumbai-agenda-hero.jpg"
        title={
          <>
            Event <span className="text-[#F4C542]">Agenda</span>
          </>
        }
        description="Explore the complete Day 1 (Enterprise Execution) and Day 2 (Strategy to Scale) schedule across Main Plenary Stage sessions and Closed-Door CXO Boardrooms."
        compact
      />
      <SubNavBar items={AGENDA_SUBNAV} />

      <section id="agenda-timeline" className="bg-[#F7F8FA] py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={22} className="mb-10 text-center">
            <h2 className="type-h2 text-[#071224]">
              Two days,{' '}
              <span className="text-[#D49B00]">five operational decisions.</span>
            </h2>
          </ScrollReveal>

          {/* Day Selector Cards */}
          <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2" role="tablist" aria-label="Agenda days">
            {AGENDA_DAY_TABS.map((day) => {
              const isSelected = activeDay === day.key;
              return (
                <button
                  key={day.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveDay(day.key);
                    setActiveTrack('all');
                  }}
                  className={`flex flex-col items-start rounded-[8px] border p-5 sm:p-6 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#F4C542] bg-[#071224] text-white shadow-[0_18px_40px_rgba(7,18,36,0.18)]'
                      : 'border-[#DCE4EE] bg-white text-[#071224] hover:border-[#071224]/35'
                  }`}
                >
                  <span
                    className={`text-[11.5px] font-bold uppercase tracking-[0.14em] ${
                      isSelected ? 'text-[#F4C542]' : 'text-[#0052A8]'
                    }`}
                  >
                    {day.dateFormatted}
                  </span>
                  <strong className="mt-1.5 font-display text-[20px] sm:text-[22px] font-bold leading-snug">
                    {day.dayNumber} · {day.theme}
                  </strong>
                  <small
                    className={`mt-1 text-[13.5px] ${
                      isSelected ? 'text-[#C2D0E3]' : 'text-[#475569]'
                    }`}
                  >
                    {day.subtheme}
                  </small>
                </button>
              );
            })}
          </div>

          {/* Filter Toolbar */}
          <div className="mb-6 flex flex-col gap-4 rounded-[8px] border border-[#DCE4EE] bg-white p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Track Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTrack('all')}
                className={`rounded-[4px] px-3.5 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                  activeTrack === 'all'
                    ? 'bg-[#071224] text-[#F4C542]'
                    : 'bg-[#F2F6FC] text-[#3D4F69] hover:text-[#071224]'
                }`}
              >
                All Tracks
              </button>
              {trackTabs.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrack(track.id)}
                  className={`rounded-[4px] px-3.5 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    activeTrack === track.id
                      ? 'bg-[#071224] text-[#F4C542]'
                      : 'bg-[#F2F6FC] text-[#3D4F69] hover:text-[#071224]'
                  }`}
                >
                  {track.title}
                </button>
              ))}
            </div>

            {/* Search + Format Dropdown */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px] sm:w-[270px]">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sessions, topics, or formats"
                  className="h-10 w-full rounded-[4px] border border-[#CBD5E1] bg-[#FAFBFD] pl-10 pr-3 text-[13.5px] text-[#071224] placeholder:text-[#64748B] focus:border-[#071224] focus:outline-none"
                />
              </div>

              <select
                value={activeSessionType}
                onChange={(e) => setActiveSessionType(e.target.value)}
                aria-label="Filter by session type"
                className="h-10 rounded-[4px] border border-[#CBD5E1] bg-[#FAFBFD] px-3 text-[13.5px] font-medium text-[#071224] focus:border-[#071224] focus:outline-none"
              >
                <option value="">All Formats</option>
                {sessionTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTrack('all');
                    setActiveSessionType('');
                    setQuery('');
                  }}
                  className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-[#CBD5E1] px-3 text-[12.5px] font-semibold text-[#3D4F69] hover:border-[#071224] hover:text-[#071224] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* Schedule Table Container */}
          <div className="overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-white shadow-[0_14px_40px_rgba(7,18,36,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4C542]/40 bg-[#071224] px-5 py-4 sm:px-7 text-white">
              <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#F4C542]">
                {activeDayObj.headLabel}
              </span>
              <span className="text-[12.5px] font-semibold text-[#C2D0E3]">
                Mumbai, India · 2 Days
              </span>
            </div>

            {filteredItems.length === 0 ? (
              <div className="px-6 py-14 text-center text-[15px] text-[#475569]">
                No sessions match the selected filters.
              </div>
            ) : (
              <div className="divide-y divide-[#E2E8F0]">
                {filteredItems.map((session) => {
                  const isBoardroom = session.trackId === 'boardroom';
                  return (
                    <article
                      key={session.id}
                      className={`grid grid-cols-1 gap-4 px-5 py-6 sm:px-7 lg:grid-cols-[170px_180px_minmax(0,1fr)] lg:items-start transition-colors ${
                        isBoardroom ? 'bg-[#FFFDF5] hover:bg-[#FEF8E2]' : 'bg-white hover:bg-[#F8FAFD]'
                      }`}
                    >
                      {/* Time */}
                      <div className="flex flex-col">
                        <div className="inline-flex items-center gap-1.5 font-display text-[15.5px] font-bold text-[#071224] tabular-nums">
                          <Clock className="h-3.5 w-3.5 text-[#D49B00]" aria-hidden="true" />
                          <span>
                            {session.startTime} – {session.endTime}
                          </span>
                        </div>
                        <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                          IST (UTC+5:30)
                        </span>
                      </div>

                      {/* Format Pill */}
                      <div>
                        <span
                          className={`inline-flex items-center rounded-[4px] px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] ${
                            isBoardroom
                              ? 'bg-[#F4C542] text-[#071224]'
                              : session.typeTitle === 'Keynote'
                                ? 'bg-[#071224] text-[#F4C542]'
                                : 'border border-[#DCE4EE] bg-[#F2F6FC] text-[#0052A8]'
                          }`}
                        >
                          {session.typeTitle}
                        </span>
                      </div>

                      {/* Title, Description, Location */}
                      <div>
                        <h3 className="font-display text-[18px] sm:text-[19.5px] font-bold leading-snug text-[#071224]">
                          {session.title}
                        </h3>
                        {session.description && (
                          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#475569]">
                            {session.description}
                          </p>
                        )}
                        {session.location && (
                          <div className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0052A8]">
                            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{session.location}</span>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <InnerClosingCta seriesLabel="Edition 1 · India Series Launch" />
    </div>
  );
};

/* ================= 3. /agenda/the-2030-vision — VISION & TRAJECTORY ================= */

export const AgendaVisionPage: React.FC = () => {
  const [activeCard, setActiveCard] = useState(0);

  return (
    <div>
      <InnerHero
        eyebrow="The 2030 Vision · India Series Trajectory"
        backgroundImage="/images/agenda/Vision-2030-bg.webp"
        title={
          <>
            Enterprise AI Value &amp;
            <br />
            <span className="text-[#F4C542]">The India Series Trajectory.</span>
          </>
        }
      />
      <SubNavBar items={AGENDA_SUBNAV} />

      <section id="the-2030-vision" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left Image */}
            <ScrollReveal y={26} className="lg:col-span-6">
              <div className="h-full min-h-[360px] overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-[#071224] shadow-[0_20px_54px_rgba(7,18,36,0.12)]">
                <img
                  src={assetUrl('/images/agenda/India-enterprise-2030Vision.jpg')}
                  alt="Executive panel discussion at World AI Show"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </ScrollReveal>

            {/* Right Interactive Cards */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-6">
              {VISION_CARDS.map((card, idx) => {
                const isSelected = idx === activeCard;
                return (
                  <div
                    key={card.title}
                    onMouseEnter={() => setActiveCard(idx)}
                    onClick={() => setActiveCard(idx)}
                    className={`flex flex-1 cursor-pointer flex-col justify-center rounded-[10px] border p-6 sm:p-8 transition-all duration-300 ${
                      isSelected
                        ? 'border-[#F4C542] bg-[#071224] text-white shadow-[0_20px_50px_rgba(7,18,36,0.2)]'
                        : 'border-[#DCE4EE] bg-[#F7F8FA] text-[#071224] hover:border-[#F4C542]/70'
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h3
                        className={`font-display text-[20px] sm:text-[22px] font-bold leading-snug ${
                          isSelected ? 'text-[#F4C542]' : 'text-[#071224]'
                        }`}
                      >
                        {card.title}
                      </h3>
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] font-display text-[12px] font-bold ${
                          isSelected
                            ? 'bg-[#F4C542] text-[#071224]'
                            : 'bg-[#DCE4EE] text-[#071224]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <p
                      className={`text-[15px] leading-[1.68] ${
                        isSelected ? 'text-[#C2D0E3]' : 'text-[#475569]'
                      }`}
                    >
                      {card.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Deloitte Research Blockquote */}
          <ScrollReveal y={26} delay={0.08} className="mt-10">
            <blockquote className="rounded-[10px] border border-[#F4C542]/45 bg-gradient-to-br from-[#0D2145] via-[#07142C] to-[#030814] px-6 py-9 sm:px-12 sm:py-11 text-center text-white shadow-[0_24px_60px_rgba(7,18,36,0.18)]">
              <p className="mx-auto max-w-[820px] font-display text-[20px] sm:text-[25px] font-bold leading-[1.45] tracking-[-0.015em]">
                &ldquo;Nearly 97% expect AI to improve productivity; about 73% already track productivity using expanded or comprehensive KPIs.&rdquo;
              </p>
              <cite className="mt-4 block text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#F4C542] not-italic">
                — SOURCE: DELOITTE, STATE OF AI IN THE ENTERPRISE: INDIA INSIGHTS
              </cite>
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      <NumberedFeatureGrid
        heading={
          <>
            The 3-Stage <span className="text-[#D49B00]">India Series Roadmap.</span>
          </>
        }
        subheading="How Edition 1 in Mumbai initiates a nationwide executive dialogue culminating in the Q4 Series Finale."
        items={INDIA_SERIES_ROADMAP}
        columns={3}
        theme="ice"
      />

      <FivePillarsEditorialBand />
      <InnerClosingCta seriesLabel="Edition 1 · India Series Launch" />
    </div>
  );
};

/* ================= 4. /agenda/themes — FIVE MASTER CONTENT PILLARS ================= */

export const AgendaThemesPage: React.FC = () => {
  return (
    <div>
      <InnerHero
        eyebrow="The 5 Master Content Pillars · Mumbai 2027"
        backgroundImage="/images/agenda/mumbai-agenda-themes.jpg"
        title={
          <>
            Five Talking Points.
            <br />
            <span className="text-[#F4C542]">Two Days.</span>
          </>
        }
        description="Workforce restructuring, operating-model change, and verified ROI run across all five content pillars."
      />
      <SubNavBar items={AGENDA_SUBNAV} />

      <FivePillarsEditorialBand />

      {/* Commercial Partnership Prospectus Callout */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24}>
            <div className="flex flex-col items-start justify-between gap-6 rounded-[10px] border border-[#DCE4EE] bg-[#E2F2FE] p-7 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-[740px]">
                <h3 className="font-display text-[24px] sm:text-[28px] font-bold leading-snug text-[#071224]">
                  Get the commercial partnership prospectus.
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#2C4766]">
                  Full 2-day session architecture, 30-minute stage sessions, standardized 9 sqm and 12 sqm booth specifications, and closed-door CXO boardrooms.
                </p>
              </div>
              <AppLink
                to="/sponsorship-enquiry"
                className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-[4px] bg-[#071224] px-7 text-[14.5px] font-semibold text-[#F4C542] transition-all hover:bg-[#15284B] active:scale-[0.98]"
              >
                <span>Enquire for Sponsorship</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </AppLink>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <InnerClosingCta seriesLabel="Edition 1 · India Series Launch" />
    </div>
  );
};

/* ================= 5. /agenda/call-for-speakers — CALL FOR SPEAKERS ================= */

export const AgendaCallForSpeakersPage: React.FC = () => {
  const alumniPreview = ALL_PAST_SPEAKERS.slice(0, 8);

  return (
    <div>
      <InnerHero
        eyebrow="Call for Enterprise Speakers · Mumbai 2027"
        backgroundImage="/images/agenda/Call-speakers-bg.webp"
        title={
          <>
            If You Have Scaled AI in Production,{' '}
            <span className="text-[#F4C542]">Join us on the Stage</span>
          </>
        }
        ctas={[{ label: 'Apply to Speak', href: '/speaker-enquiry', variant: 'primary' }]}
      />
      <SubNavBar items={AGENDA_SUBNAV} />

      {/* Take the Stage Section */}
      <section id="call-for-speakers" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-12 text-center">
            <h2 className="type-h2 text-[#071224]">
              Take the Stage at{' '}
              <span className="text-[#D49B00]">World AI Show: The Enterprise Edition</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <ScrollReveal y={26} className="lg:col-span-7">
              <h3 className="font-display text-[24px] sm:text-[28px] font-bold leading-tight text-[#071224]">
                Call for Enterprise Speakers: Live Production Evidence
              </h3>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3D4F69]">
                We are looking for enterprise leaders — CIOs, CAIOs, CTOs, CDOs, CISOs, COOs, and Transformation Leaders — with real deployment evidence: the original baseline, trade-offs made, exception rates, and verified business outcomes.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3D4F69]">
                As Edition 1 of the World AI Show Series in India, Mumbai 2027 prioritises operational ownership and measurable business value over technology demonstrations across five content pillars.
              </p>

              {/* Value Highlights Card */}
              <div className="mt-8 rounded-[10px] border border-[#DCE4EE] bg-[#F7F8FA] p-6 sm:p-7">
                <strong className="block text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0052A8]">
                  Why join the Enterprise Speakers in Mumbai:
                </strong>
                <ul className="mt-5 space-y-4">
                  <li className="flex items-start gap-3.5 text-[14.5px] leading-relaxed text-[#334155]">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-[#0B1933]">
                      <img
                        src={assetUrl('/images/agenda/icon-global.webp')}
                        alt=""
                        className="h-4 w-4 object-contain brightness-0 invert opacity-95"
                      />
                    </span>
                    <span>
                      <strong className="text-[#071224]">India Series Launch Authority:</strong> Shape the inaugural Mumbai edition of the World AI Show Series in India, backed by 46 global editions of proven authority.
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5 text-[14.5px] leading-relaxed text-[#334155]">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-[#0B1933]">
                      <img
                        src={assetUrl('/images/agenda/icon-speaker.webp')}
                        alt=""
                        className="h-4 w-4 object-contain brightness-0 invert opacity-95"
                      />
                    </span>
                    <span>
                      <strong className="text-[#071224]">300+ Qualified CXOs in the Room:</strong> Engage directly with the cross-functional enterprise buying unit across technology, data, operations, and risk.
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5 text-[14.5px] leading-relaxed text-[#334155]">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-[#0B1933]">
                      <img
                        src={assetUrl('/images/agenda/icon-lightning.webp')}
                        alt=""
                        className="h-4 w-4 object-contain brightness-0 invert opacity-95"
                      />
                    </span>
                    <span>
                      <strong className="text-[#071224]">Verified Operational Rigor:</strong> Interrogate real enterprise baselines, workflow redesigns, and boardroom ROI metrics alongside peers.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <AppLink
                  to="/speaker-enquiry"
                  className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#F4C542] px-8 text-[14.5px] font-semibold text-[#071224] shadow-[0_12px_32px_rgba(244,197,66,0.28)] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
                >
                  <span>Apply to speak</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </AppLink>
              </div>
            </ScrollReveal>

            <ScrollReveal y={30} delay={0.08} className="lg:col-span-5">
              <div className="overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-[#071224] shadow-[0_24px_60px_rgba(7,18,36,0.16)]">
                <img
                  src={assetUrl('/images/agenda/take-the-stage.webp')}
                  alt="Speaker presenting on stage at World AI Show"
                  loading="lazy"
                  className="h-[380px] sm:h-[480px] w-full object-cover object-top"
                />
                <div className="h-[3px] w-full bg-[#F4C542]" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Growing Alumni of Enterprise Speakers Band */}
      <section className="relative overflow-hidden border-t border-[#1A4B9C]/50 bg-[#061D4A] py-16 sm:py-20 lg:py-24 text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <AnimatedVortex
            theme="dark"
            speed={1.4}
            className="ml-auto w-[75%] max-w-[840px] translate-x-[10%] -translate-y-[8%]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-12 text-center">
            <h2 className="type-h2 text-white">
              Join Our Growing Alumni of{' '}
              <span className="text-[#F4C542]">Enterprise Speakers at World AI Show</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {alumniPreview.map((speaker) => (
              <article
                key={speaker.id}
                className="group flex flex-col overflow-hidden rounded-[8px] border border-white/18 bg-[#041436]/90 transition-all duration-300 hover:-translate-y-1 hover:border-[#F4C542]"
              >
                <div
                  className="relative aspect-[4/4.3] w-full overflow-hidden"
                  style={{
                    background:
                      'radial-gradient(120% 95% at 50% 42%, #FFFFFF 0%, #EEF9FF 36%, #9EE3FF 68%, #F4C542 100%)',
                  }}
                >
                  <SmartImage
                    src={speaker.image}
                    alt={`${speaker.name}, ${speaker.company}`}
                    fallbackText={speaker.initials}
                    fallbackClassName="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold text-[#093275]/45"
                    className="absolute bottom-0 left-1/2 h-auto w-[104%] max-w-none -translate-x-1/2 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4 text-center">
                  <h3 className="font-display text-[17px] font-bold leading-snug text-white">
                    {speaker.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-[#C4DBF8]">
                    {speaker.designation}
                  </p>
                  <div className="mt-auto pt-2.5 font-company text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#F4C542]">
                    {speaker.company}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <AppLink
              to="/speakers"
              className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#F4C542] px-7 text-[14.5px] font-semibold text-[#06183D] transition-all hover:bg-[#FAD364]"
            >
              <span>Explore All 28 Past Speakers</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </AppLink>
            <AppLink
              to="/speaker-enquiry"
              className="inline-flex h-12 items-center gap-2 rounded-[4px] border border-white/26 bg-white/[0.06] px-7 text-[14.5px] font-semibold text-white transition-colors hover:border-[#F4C542] hover:text-[#F4C542]"
            >
              <span>Apply to Speak</span>
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
};
