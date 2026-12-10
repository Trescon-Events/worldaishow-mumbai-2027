import React, { useState } from 'react';
import { ArrowRight, Camera, Image, Share2 } from 'lucide-react';
import {
  AI_MATCHMAKING_FOCUS_AREAS,
  ATTENDEE_APP_BADGES,
  NETWORKING_INDUSTRIES,
  NETWORKING_ROLES,
  NETWORKING_SUBNAV,
  NETWORKING_WAYS_TO_CONNECT,
} from '../data/innerPagesData';
import {
  InnerClosingCta,
  InnerHero,
  SubNavBar,
} from '../components/inner/InnerPageShell';
import { ScrollReveal } from '../components/ScrollReveal';
import { AppLink } from '../router/Router';
import { OFFICIAL_LINKS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

/* ================= 1. /networking — NETWORKING OVERVIEW ================= */

export const NetworkingOverviewPage: React.FC = () => {
  return (
    <div>
      <InnerHero
        eyebrow="Networking Suite · Mumbai 2027"
        backgroundImage="/images/networking/Mumbai-networking-banner.jpg"
        backgroundPosition="center 24%"
        title={
          <>
            Every Conversation.
            <br />
            <span className="text-[#33B1BD]">By Design.</span>
          </>
        }
        description="300+ qualified enterprise CXOs across 2 Days in Mumbai (20–21 April 2027). Algorithmic pre-scheduled 20-minute 1-on-1 meetings, closed-door 15-CXO roundtables, and a personalized 2-day agenda builder."
        ctas={[
          { label: 'Book tickets', href: OFFICIAL_LINKS.delegate, variant: 'primary' },
          { label: 'Enquire for Sponsorship', href: '/sponsorship-enquiry', variant: 'secondary' },
        ]}
      />
      <SubNavBar items={NETWORKING_SUBNAV} />

      {/* Ways to Connect */}
      <section id="networking-ways" className="bg-[#F7F9FC] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-12 text-center">
            <h2 className="type-h2 text-[#08121E]">
              Engineered for the{' '}
              <span className="text-[#0069B8]">Complete Buying Unit</span>
            </h2>
          </ScrollReveal>

          <div className="mx-auto grid max-w-[900px] grid-cols-1 gap-6 md:grid-cols-2">
            {NETWORKING_WAYS_TO_CONNECT.map((way, idx) => (
              <ScrollReveal key={way.title} y={24} delay={idx * 0.08}>
                <AppLink
                  to={way.href}
                  className="group flex h-full flex-col justify-between rounded-[10px] border border-[#CCE1F1] bg-white p-7 sm:p-8 shadow-[0_12px_36px_rgba(8,18,30,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0069B8] hover:shadow-[0_22px_50px_rgba(0,105,184,0.12)]"
                >
                  <div>
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[6px] border border-[#CCE1F1] bg-[#E5F0F8] transition-colors group-hover:border-[#0069B8] group-hover:bg-[#0069B8]">
                      <img
                        src={assetUrl('/images/networking/Icon.webp')}
                        alt=""
                        className="h-5 w-5 object-contain brightness-0 opacity-80 transition-all group-hover:invert group-hover:opacity-100"
                      />
                    </div>
                    <h3 className="font-display text-[22px] font-bold text-[#08121E]">
                      {way.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.68] text-[#334A63]">
                      {way.desc}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-[#CCE1F1] pt-4">
                    <span className="inline-flex items-center gap-2 text-[14px] font-bold text-[#0069B8] transition-colors group-hover:text-[#005493]">
                      <span>{way.action}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </AppLink>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 300+ Qualified CXOs — Buying Unit & Industries */}
      <section className="border-t border-[#CCE1F1] bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Roles */}
            <ScrollReveal y={26} className="lg:col-span-6">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0069B8]">
                Who Is In The Room
              </span>
              <h2 className="type-h2 mt-2 text-[#08121E]">
                300+ Qualified CXOs.
                <br />
                <span className="text-[#0069B8]">The Buying Unit.</span>
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {NETWORKING_ROLES.map((role) => (
                  <div
                    key={role}
                    className="flex items-center gap-3 rounded-[6px] border border-[#CCE1F1] bg-[#F7F9FC] px-4 py-3.5 text-[14px] font-semibold text-[#08121E] transition-colors hover:border-[#009EAD] hover:bg-[#E5F0F8]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#009EAD]" aria-hidden="true" />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Right Column: Industries & Starts Before Day One */}
            <ScrollReveal y={28} delay={0.08} className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div>
                <h3 className="font-display text-[20px] font-bold text-[#08121E]">
                  Industries Represented
                </h3>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {NETWORKING_INDUSTRIES.map((ind) => (
                    <span
                      key={ind}
                      className="rounded-[4px] border border-[#CCE1F1] bg-[#E5F0F8] px-4 py-2 text-[13.5px] font-semibold text-[#005493]"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[10px] border border-[#009EAD]/40 bg-gradient-to-br from-[#003F6E] via-[#002A4A] to-[#08121E] p-7 sm:p-8 text-white shadow-[0_20px_50px_rgba(8,18,30,0.18)]">
                <h3 className="font-display text-[21px] font-bold text-white">
                  Your Network Starts{' '}
                  <span className="text-[#33B1BD]">Before Day One</span>
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#CCE1F1]">
                  Qualified delegates and commercial partners receive early access to pre-schedule 20-minute 1-on-1 meetings ahead of 20–21 April 2027.
                </p>
                <div className="mt-6">
                  <AppLink
                    to="/networking/attendee-app"
                    className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#33B1BD] hover:underline"
                  >
                    <span>Explore the Event App</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </AppLink>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <InnerClosingCta
        description="Apply for a Delegate Pass (By qualification) or enquire about commercial sponsorship for Mumbai 2027 (20–21 April 2027 · 2 Days)."
      />
    </div>
  );
};

/* ================= 2. /networking/ai-matchmaking ================= */

export const AIMatchmakingPage: React.FC = () => {
  const [selectedFocus, setSelectedFocus] = useState<string>('AI & Data');

  return (
    <div>
      <InnerHero
        eyebrow="AI-Powered Matchmaking"
        backgroundImage="/images/networking/ai-matchmaking-bg.webp"
        backgroundPosition="right center"
        backgroundSize="contain"
        title={
          <>
            Meet the Right People.
            <br />
            <span className="text-[#33B1BD]">Every Time.</span>
          </>
        }
        description="Set your goals once. Our AI reads your role, interests, and intent — then surfaces the connections most likely to matter. No cold introductions. No wasted handshakes."
      >
        <div className="mt-8">
          <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#99C3E3]">
            Pick your focus areas — AI does the rest
          </span>
          <div className="flex max-w-[660px] flex-wrap gap-2">
            {AI_MATCHMAKING_FOCUS_AREAS.map((area) => {
              const isSelected = selectedFocus === area;
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => setSelectedFocus(area)}
                  className={`h-9 rounded-[4px] px-3.5 text-[11.5px] font-bold uppercase tracking-[0.08em] transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#009EAD] text-white shadow-[0_6px_18px_rgba(0,158,173,0.34)]'
                      : 'border border-[#66A5D4]/35 bg-[#002A4A]/55 text-[#CCE1F1] hover:border-[#009EAD] hover:text-white'
                  }`}
                >
                  {area}
                </button>
              );
            })}
          </div>
        </div>
      </InnerHero>
      <SubNavBar items={NETWORKING_SUBNAV} />

      <section className="bg-[#F7F9FC] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-12 text-center">
            <span className="mb-3 inline-flex rounded-[4px] border border-[#CCE1F1] bg-[#E5F0F8] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#0069B8]">
              AI Powered Platform · KonfHub
            </span>
            <h2 className="type-h2 text-[#08121E]">
              Right People. <span className="text-[#0069B8]">Real Connections.</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* For Attendees */}
            <ScrollReveal y={26}>
              <div className="h-full rounded-[12px] border border-[#CCE1F1] bg-white p-7 sm:p-10 shadow-[0_16px_42px_rgba(8,18,30,0.06)]">
                <span className="inline-flex items-center gap-2 rounded-[4px] bg-[#F15928] px-3.5 py-1.5 text-[12px] font-bold text-white">
                  <img
                    src={assetUrl('/images/networking/Icon.webp')}
                    alt=""
                    className="h-3.5 w-3.5 object-contain brightness-0 invert"
                  />
                  <span>For Attendees</span>
                </span>
                <h3 className="mt-5 font-display text-[26px] font-bold leading-snug text-[#08121E]">
                  Meet the right people, not just more people
                </h3>
                <ul className="mt-7 space-y-5">
                  {[
                    'Get personalized recommendations based on interests, role, and goals',
                    'Have meaningful, high-quality conversations instead of random networking',
                    'Leave with valuable connections and real opportunities',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#334A63]">
                      <img
                        src={assetUrl('/icons/attendee-app/tick-1.webp')}
                        alt=""
                        className="mt-0.5 h-6 w-6 shrink-0 object-contain"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* For Sponsors & Exhibitors */}
            <ScrollReveal y={26} delay={0.08}>
              <div className="h-full rounded-[12px] border border-[#0069B8]/35 bg-[#08121E] p-7 sm:p-10 text-white shadow-[0_20px_50px_rgba(8,18,30,0.2)]">
                <span className="inline-flex items-center gap-2 rounded-[4px] bg-[#0069B8] px-3.5 py-1.5 text-[12px] font-bold text-white">
                  <img
                    src={assetUrl('/icons/attendee-app/exhibitor.webp')}
                    alt=""
                    className="h-3.5 w-3.5 object-contain brightness-0 invert"
                  />
                  <span>For Sponsors &amp; Exhibitors</span>
                </span>
                <h3 className="mt-5 font-display text-[26px] font-bold leading-snug text-white">
                  Connect with high-intent, relevant prospects
                </h3>
                <ul className="mt-7 space-y-5">
                  {[
                    'Focus on quality leads, not just volume',
                    'Maximize ROI through meaningful interactions',
                    'Increase booth engagement via targeted attendee recommendations',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#CCE1F1]">
                      <img
                        src={assetUrl('/icons/attendee-app/tick-2.webp')}
                        alt=""
                        className="mt-0.5 h-6 w-6 shrink-0 object-contain"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <InnerClosingCta />
    </div>
  );
};

/* ================= 3. /networking/attendee-app ================= */

export const AttendeeAppPage: React.FC = () => {
  const [hoveredRole, setHoveredRole] = useState<'attendees' | 'sponsors' | null>(null);

  const attendeesHighlighted = hoveredRole === 'attendees';
  const sponsorsHighlighted = hoveredRole === 'sponsors';
  const attendeesDark = attendeesHighlighted;
  const sponsorsDark = hoveredRole !== 'attendees';

  const attendeeItems = [
    {
      icon: '/icons/attendee-app/calendar-lines-pen.webp',
      title: 'Personalised Agenda',
      desc: 'Your schedule, built around your interests. Sessions curated to what matters most to you.',
    },
    {
      icon: '/icons/attendee-app/everything-in-one-place.webp',
      title: 'Everything in One Place',
      desc: 'Schedule, speakers, sessions, sponsors - all accessible from a single app, no juggling required.',
    },
    {
      icon: '/icons/attendee-app/network-user.webp',
      title: 'Seamless Networking',
      desc: 'Browse attendee profiles, send connection requests, and schedule 1:1 meetings - before you even arrive.',
    },
    {
      icon: '/icons/attendee-app/real-time-notifications.webp',
      title: 'Real-Time Notifications',
      desc: 'Stay updated on session changes, meeting reminders, and announcements the moment they happen.',
    },
    {
      icon: '/icons/attendee-app/ai-powered-matchmaking.webp',
      title: 'AI-Powered Matchmaking',
      desc: 'Our AI analyses your goals, role, and interests to suggest the connections that will matter most.',
    },
  ];

  const sponsorItems = [
    {
      icon: '/icons/attendee-app/connect-with-high-intent-attendees.webp',
      title: 'Connect with High-Intent Attendees',
      desc: 'Every delegate in the app is a qualified AI decision-maker. No noise — just relevant, high-value connections.',
    },
    {
      icon: '/icons/attendee-app/drive-booth-traffic.webp',
      title: 'Drive Booth Traffic',
      desc: 'Targeted in-app visibility pushes attendees to your exhibition space at the right moments throughout the day.',
    },
    {
      icon: '/icons/attendee-app/direct-in-app-interactions.webp',
      title: 'Direct In-App Interactions',
      desc: 'Message delegates, schedule meetings, and share resources directly via the app — no middleman needed.',
    },
    {
      icon: '/icons/attendee-app/capture-meaningful-leads.webp',
      title: 'Capture Meaningful Leads',
      desc: 'QR-based lead capture with full delegate profiles — not just names, but roles, interests, and buying intent.',
    },
  ];

  return (
    <div>
      <InnerHero
        eyebrow="Powered by KonfHub"
        backgroundImage="/images/networking/attendee-app-hero-bg.webp"
        backgroundPosition="right center"
        backgroundSize="contain"
        title={
          <>
            Your Day,
            <br />
            <span className="text-[#33B1BD]">Fully in Hand</span>
          </>
        }
        description="The World AI Show Event App is your command centre on the ground. Agenda, speakers, sponsors, live networking — all unified in one AI-powered platform so nothing slips through."
        ctas={[
          { label: 'Enquire for Sponsorship', href: '/sponsorship-enquiry', variant: 'primary' },
        ]}
      />
      <SubNavBar items={NETWORKING_SUBNAV} />

      {/* Horizontal Feature Badges Strip */}
      <section className="border-b border-[#CCE1F1] bg-[#E5F0F8] py-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {ATTENDEE_APP_BADGES.map((feat) => (
              <div
                key={feat.label}
                className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-[#CCE1F1] bg-white px-4 text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#08121E] shadow-2xs"
              >
                <img
                  src={assetUrl(feat.icon)}
                  alt=""
                  className="h-4 w-4 object-contain"
                />
                <span>{feat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for Every Role in the Room */}
      <section className="bg-[#F7F9FC] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-12 text-center">
            <h2 className="type-h2 text-[#08121E]">
              Built for Every <span className="text-[#0069B8]">Role in the Room</span>
            </h2>
            <p className="mx-auto mt-3 max-w-[60ch] text-[15.5px] leading-relaxed text-[#334A63]">
              Whether you&apos;re a delegate, sponsor, or exhibitor — the app is designed to give you a different and better experience.
            </p>
          </ScrollReveal>

          <div
            className="grid grid-cols-1 gap-7 lg:grid-cols-2"
            onMouseLeave={() => setHoveredRole(null)}
          >
            <ScrollReveal y={26} className="h-full">
              <div
                tabIndex={0}
                onMouseEnter={() => setHoveredRole('attendees')}
                onFocus={() => setHoveredRole('attendees')}
                onBlur={() => setHoveredRole(null)}
                onClick={() =>
                  setHoveredRole((prev) => (prev === 'attendees' ? null : 'attendees'))
                }
                className={`group/role relative h-full overflow-hidden rounded-[12px] border p-7 sm:p-10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#009EAD] focus-visible:outline-offset-2 ${
                  attendeesHighlighted
                    ? '-translate-y-1.5 border-[#009EAD] bg-[#08121E] text-white ring-2 ring-[#009EAD]/35 shadow-[0_28px_64px_rgba(8,18,30,0.3),0_0_0_1px_rgba(0,158,173,0.35)]'
                    : sponsorsHighlighted
                      ? 'border-[#CCE1F1] bg-white text-[#08121E] opacity-85 shadow-[0_12px_32px_rgba(8,18,30,0.05)]'
                      : 'border-[#CCE1F1] bg-white text-[#08121E] shadow-[0_16px_42px_rgba(8,18,30,0.06)]'
                }`}
              >
                {/* Top Sovereign Blue -> Signal Teal Highlight Bar */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[3.5px] bg-gradient-to-r from-[#0069B8] via-[#009EAD] to-[#F15928] transition-all duration-300 ${
                    attendeesHighlighted ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
                {/* Ambient Signal Teal Glow */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                    attendeesHighlighted ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background:
                      'radial-gradient(620px circle at 12% 0%, rgba(0, 158, 173, 0.18), transparent 56%)',
                  }}
                />

                <div className="relative z-10">
                  <span
                    className={`inline-flex items-center gap-2 rounded-[4px] px-3.5 py-1.5 text-[12px] font-bold transition-all duration-300 ${
                      attendeesHighlighted
                        ? 'bg-[#F15928] text-white shadow-[0_0_20px_rgba(241,89,40,0.35)]'
                        : 'bg-[#F15928] text-white'
                    }`}
                  >
                    <img
                      src={assetUrl('/images/networking/Icon.webp')}
                      alt=""
                      className="h-3.5 w-3.5 object-contain brightness-0 invert"
                    />
                    <span>For Attendees</span>
                  </span>
                  <h3
                    className={`mt-5 font-display text-[26px] font-bold transition-colors duration-300 ${
                      attendeesDark ? 'text-white' : 'text-[#08121E]'
                    }`}
                  >
                    Make every hour count
                  </h3>
                  <div className="mt-6 space-y-3">
                    {attendeeItems.map((item) => (
                      <div
                        key={item.title}
                        className={`-mx-3 flex items-start gap-4 rounded-[8px] px-3 py-2.5 transition-colors duration-200 ${
                          attendeesDark
                            ? 'hover:bg-white/[0.06]'
                            : 'hover:bg-[#F2F7FB]'
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] border transition-all duration-300 ${
                            attendeesDark
                              ? 'border-[#009EAD]/55 bg-[#009EAD]/20 shadow-[0_0_16px_rgba(0,158,173,0.18)]'
                              : 'border-[#CCE1F1] bg-[#E5F0F8]'
                          }`}
                        >
                          <img
                            src={assetUrl(item.icon)}
                            alt=""
                            className={`h-5 w-5 object-contain transition-all duration-300 ${
                              attendeesDark
                                ? 'brightness-0 invert opacity-95'
                                : 'brightness-0 opacity-80'
                            }`}
                          />
                        </div>
                        <div>
                          <h4
                            className={`font-display text-[16px] font-bold transition-colors duration-300 ${
                              attendeesDark ? 'text-white' : 'text-[#08121E]'
                            }`}
                          >
                            {item.title}
                          </h4>
                          <p
                            className={`mt-1 text-[14px] leading-relaxed transition-colors duration-300 ${
                              attendeesDark ? 'text-[#CCE1F1]' : 'text-[#334A63]'
                            }`}
                          >
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal y={26} delay={0.08} className="h-full">
              <div
                tabIndex={0}
                onMouseEnter={() => setHoveredRole('sponsors')}
                onFocus={() => setHoveredRole('sponsors')}
                onBlur={() => setHoveredRole(null)}
                onClick={() =>
                  setHoveredRole((prev) => (prev === 'sponsors' ? null : 'sponsors'))
                }
                className={`group/role relative h-full overflow-hidden rounded-[12px] border p-7 sm:p-10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#009EAD] focus-visible:outline-offset-2 ${
                  sponsorsHighlighted
                    ? '-translate-y-1.5 border-[#009EAD] bg-[#08121E] text-white ring-2 ring-[#009EAD]/35 shadow-[0_28px_64px_rgba(8,18,30,0.3),0_0_0_1px_rgba(0,158,173,0.35)]'
                    : attendeesHighlighted
                      ? 'border-[#CCE1F1] bg-white text-[#08121E] opacity-85 shadow-[0_12px_32px_rgba(8,18,30,0.05)]'
                      : 'border-[#0069B8]/35 bg-[#08121E] text-white shadow-[0_20px_50px_rgba(8,18,30,0.2)]'
                }`}
              >
                {/* Top Sovereign Blue -> Signal Teal Highlight Bar */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[3.5px] bg-gradient-to-r from-[#0069B8] via-[#009EAD] to-[#F15928] transition-all duration-300 ${
                    sponsorsHighlighted ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
                {/* Ambient Signal Teal Glow */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                    sponsorsHighlighted ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background:
                      'radial-gradient(620px circle at 12% 0%, rgba(0, 158, 173, 0.18), transparent 56%)',
                  }}
                />

                <div className="relative z-10">
                  <span
                    className={`inline-flex items-center gap-2 rounded-[4px] px-3.5 py-1.5 text-[12px] font-bold transition-all duration-300 ${
                      sponsorsHighlighted
                        ? 'bg-[#0069B8] text-white shadow-[0_0_20px_rgba(0,105,184,0.35)]'
                        : sponsorsDark
                          ? 'bg-[#0069B8] text-white'
                          : 'border border-[#CCE1F1] bg-[#E5F0F8] text-[#0069B8]'
                    }`}
                  >
                    <img
                      src={assetUrl('/icons/attendee-app/exhibitor.webp')}
                      alt=""
                      className={`h-3.5 w-3.5 object-contain transition-all duration-300 ${
                        sponsorsDark
                          ? 'brightness-0 invert'
                          : 'brightness-0'
                      }`}
                    />
                    <span>For Sponsors &amp; Exhibitors</span>
                  </span>
                  <h3
                    className={`mt-5 font-display text-[26px] font-bold transition-colors duration-300 ${
                      sponsorsDark ? 'text-white' : 'text-[#08121E]'
                    }`}
                  >
                    Turn visibility into pipeline
                  </h3>
                  <div className="mt-6 space-y-3">
                    {sponsorItems.map((item) => (
                      <div
                        key={item.title}
                        className={`-mx-3 flex items-start gap-4 rounded-[8px] px-3 py-2.5 transition-colors duration-200 ${
                          sponsorsDark
                            ? 'hover:bg-white/[0.06]'
                            : 'hover:bg-[#F2F7FB]'
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] border transition-all duration-300 ${
                            sponsorsHighlighted
                              ? 'border-[#009EAD]/60 bg-[#009EAD]/24 shadow-[0_0_16px_rgba(0,158,173,0.22)]'
                              : sponsorsDark
                                ? 'border-[#009EAD]/40 bg-[#009EAD]/16'
                                : 'border-[#CCE1F1] bg-[#E5F0F8]'
                          }`}
                        >
                          <img
                            src={assetUrl(item.icon)}
                            alt=""
                            className={`h-5 w-5 object-contain transition-all duration-300 ${
                              sponsorsDark
                                ? 'brightness-0 invert opacity-95'
                                : 'brightness-0 opacity-80'
                            }`}
                          />
                        </div>
                        <div>
                          <h4
                            className={`font-display text-[16px] font-bold transition-colors duration-300 ${
                              sponsorsDark ? 'text-white' : 'text-[#08121E]'
                            }`}
                          >
                            {item.title}
                          </h4>
                          <p
                            className={`mt-1 text-[14px] leading-relaxed transition-colors duration-300 ${
                              sponsorsDark ? 'text-[#CCE1F1]' : 'text-[#334A63]'
                            }`}
                          >
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <InnerClosingCta />
    </div>
  );
};

/* ================= 4. /networking/photo-gallery ================= */

export const PhotoGalleryPage: React.FC = () => {
  const steps = [
    {
      num: 'Step 1',
      title: 'Scan Your Face',
      desc: 'Simply capture a quick selfie or upload a photo directly to the secure gallery portal.',
      Icon: Camera,
    },
    {
      num: 'Step 2',
      title: 'Get Your Photos',
      desc: 'Our AI immediately scans the entire event repository to find every photo featuring you.',
      Icon: Image,
    },
    {
      num: 'Step 3',
      title: 'Share Your Photos',
      desc: 'Instantly view, download in high resolution, or share directly to your social media channels.',
      Icon: Share2,
    },
  ];

  return (
    <div>
      {/* Custom Split Hero with Interactive Phone Mockup */}
      <section className="relative overflow-hidden bg-[#08121E] pt-[124px] sm:pt-[144px] pb-16 sm:pb-20 text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{ backgroundImage: `url("${assetUrl('/images/agenda/Mumbai-agenda-overview-banner.jpg')}")` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08121E]/92 via-[#002A4A]/86 to-[#08121E]" />
          <div className="brand-micro-texture-dark absolute inset-0 opacity-40" />
          <div className="hero-cinema-grain absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & Steps */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#009EAD]" aria-hidden="true" />
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#33B1BD]">
                  AI Photo Gallery · KonfHub
                </span>
              </div>
              <h1 className="font-display text-[34px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.1] tracking-[-0.025em] text-white">
                Find Your Event
                <br />
                <span className="text-[#33B1BD]">Photos Instantly</span>
              </h1>
              <p className="mt-5 max-w-[58ch] text-[16px] sm:text-[17.5px] leading-[1.66] text-[#CCE1F1]">
                Upload a photo or take a selfie. Our AI scans the full event library and finds every moment featuring you — no scrolling, no searching.
              </p>

              <div className="mt-8 space-y-3.5 max-w-[560px]">
                {steps.map((step) => {
                  const Icon = step.Icon;
                  return (
                    <div
                      key={step.num}
                      className="flex items-start gap-4 rounded-[8px] border border-[#0069B8]/35 bg-[#002A4A]/40 p-4 backdrop-blur-sm transition-colors hover:border-[#009EAD]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[#009EAD]/20 text-[#33B1BD]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#33B1BD]">
                          {step.num}
                        </span>
                        <h3 className="mt-0.5 font-display text-[16px] font-bold text-white">
                          {step.title}
                        </h3>
                        <p className="mt-0.5 text-[13.5px] leading-relaxed text-[#CCE1F1]">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive Phone Mockup */}
            <div className="flex justify-center lg:col-span-5">
              <div className="net-phone">
                <div className="net-phone-notch">
                  <div className="net-phone-notch-pill" />
                </div>
                <div className="net-phone-status">
                  <span>9:41</span>
                  <div className="flex h-2 w-4 items-center rounded-[2px] border border-[#08121E]/30 p-[1px]">
                    <div className="h-full w-3/4 rounded-[1px] bg-[#0069B8]" />
                  </div>
                </div>
                <div className="net-phone-screen">
                  <div className="mb-2.5 inline-flex items-center gap-1 rounded-full border border-[#CCE1F1] bg-[#E5F0F8] px-2.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] text-[#0069B8]">
                    AI Photo Gallery
                  </div>
                  <div className="text-[13px] font-bold text-[#08121E]">Find Your Photos</div>
                  <div className="mb-2.5 text-[9px] text-[#334A63]">
                    Upload a selfie to instantly find your event moments
                  </div>

                  <div className="net-scan-wrap">
                    <div className="net-scan-corner tl" />
                    <div className="net-scan-corner tr" />
                    <div className="net-scan-corner bl" />
                    <div className="net-scan-corner br" />
                    <div className="net-scan-line" />
                    <svg className="text-[#0069B8]/40" width="60" height="72" viewBox="0 0 60 72" fill="none">
                      <ellipse cx="30" cy="26" rx="18" ry="22" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M12 60c0-10 8-16 18-16s18 6 18 16" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="22" cy="24" r="3" fill="currentColor" opacity="0.5" />
                      <circle cx="38" cy="24" r="3" fill="currentColor" opacity="0.5" />
                      <path d="M24 32c1.5 2 4.5 2 6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>

                  <div className="mt-2.5 rounded-full bg-[#0069B8] py-2 text-center text-[10px] font-bold tracking-[0.05em] text-white">
                    Find My Photos
                  </div>

                  <div className="mt-3">
                    <div className="mb-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-[#475D75]">
                      Your Gallery
                    </div>
                    <div className="net-photo-grid">
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className="net-photo-cell flex items-center justify-center bg-[#E5F0F8]"
                        >
                          <Image className="h-3.5 w-3.5 text-[#0069B8]/60" aria-hidden="true" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="net-phone-home" />
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#0069B8] via-[#009EAD]/65 to-transparent" />
      </section>

      <SubNavBar items={NETWORKING_SUBNAV} />

      {/* Smart AI. Seamless Experience. */}
      <section className="bg-[#F7F9FC] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-12 text-center">
            <h2 className="type-h2 text-[#08121E]">
              Smart AI. <span className="text-[#0069B8]">Seamless Experience.</span>
            </h2>
            <p className="mt-3 text-[15.5px] font-medium text-[#334A63]">
              Your photos, instantly yours • KonfHub
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            <ScrollReveal y={26}>
              <div className="h-full rounded-[12px] border border-[#CCE1F1] bg-white p-7 sm:p-10 shadow-[0_16px_42px_rgba(8,18,30,0.06)]">
                <span className="inline-flex items-center gap-2 rounded-[4px] bg-[#F15928] px-3.5 py-1.5 text-[12px] font-bold text-white">
                  <img src={assetUrl('/images/networking/Icon.webp')} alt="" className="h-3.5 w-3.5 object-contain brightness-0 invert" />
                  <span>For Attendees</span>
                </span>
                <h3 className="mt-5 font-display text-[26px] font-bold text-[#08121E]">
                  Your photos, instantly yours
                </h3>
                <ul className="mt-7 space-y-5">
                  {[
                    'Find your photos instantly with AI face recognition',
                    'No more scrolling through hundreds of images',
                    'Get a personalized gallery of your moments',
                    'View, download, and share in real-time',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#334A63]">
                      <img src={assetUrl('/icons/attendee-app/tick-1.webp')} alt="" className="mt-0.5 h-6 w-6 shrink-0 object-contain" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal y={26} delay={0.08}>
              <div className="h-full rounded-[12px] border border-[#0069B8]/35 bg-[#08121E] p-7 sm:p-10 text-white shadow-[0_20px_50px_rgba(8,18,30,0.2)]">
                <span className="inline-flex items-center gap-2 rounded-[4px] bg-[#0069B8] px-3.5 py-1.5 text-[12px] font-bold text-white">
                  <img
                    src={assetUrl('/icons/attendee-app/exhibitor.webp')}
                    alt=""
                    className="h-3.5 w-3.5 object-contain brightness-0 invert"
                  />
                  <span>For Sponsors &amp; Exhibitors</span>
                </span>
                <h3 className="mt-5 font-display text-[26px] font-bold text-white">
                  Stay visible beyond the event
                </h3>
                <ul className="mt-7 space-y-5">
                  {[
                    'Branded photo experiences with logos and frames',
                    'Drive social visibility through attendee sharing',
                    'Stay visible beyond the event',
                    'Turn photos into a subtle lead engagement channel',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#CCE1F1]">
                      <img src={assetUrl('/icons/attendee-app/tick-2.webp')} alt="" className="mt-0.5 h-6 w-6 shrink-0 object-contain" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <InnerClosingCta />
    </div>
  );
};
