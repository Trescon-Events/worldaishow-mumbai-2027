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
            <span className="text-[#F4C542]">By Design.</span>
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
      <section id="networking-ways" className="bg-[#F7F8FA] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-12 text-center">
            <h2 className="type-h2 text-[#071224]">
              Engineered for the{' '}
              <span className="text-[#D49B00]">Complete Buying Unit</span>
            </h2>
          </ScrollReveal>

          <div className="mx-auto grid max-w-[900px] grid-cols-1 gap-6 md:grid-cols-2">
            {NETWORKING_WAYS_TO_CONNECT.map((way, idx) => (
              <ScrollReveal key={way.title} y={24} delay={idx * 0.08}>
                <AppLink
                  to={way.href}
                  className="group flex h-full flex-col justify-between rounded-[10px] border border-[#DCE4EE] bg-white p-7 sm:p-8 shadow-[0_12px_36px_rgba(7,18,36,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F4C542] hover:shadow-[0_22px_50px_rgba(7,18,36,0.1)]"
                >
                  <div>
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[6px] border border-[#D2E4F8] bg-[#EBF5FE] transition-colors group-hover:border-[#F4C542] group-hover:bg-[#F4C542]">
                      <img
                        src={assetUrl('/images/networking/Icon.webp')}
                        alt=""
                        className="h-5 w-5 object-contain brightness-0 opacity-80 transition-all group-hover:opacity-100"
                      />
                    </div>
                    <h3 className="font-display text-[22px] font-bold text-[#071224]">
                      {way.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.68] text-[#475569]">
                      {way.desc}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-[#E2E8F0] pt-4">
                    <span className="inline-flex items-center gap-2 text-[14px] font-bold text-[#0052A8] transition-colors group-hover:text-[#071224]">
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
      <section className="border-t border-[#E2E8F0] bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Roles */}
            <ScrollReveal y={26} className="lg:col-span-6">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0052A8]">
                Who Is In The Room
              </span>
              <h2 className="type-h2 mt-2 text-[#071224]">
                300+ Qualified CXOs.
                <br />
                <span className="text-[#D49B00]">The Buying Unit.</span>
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {NETWORKING_ROLES.map((role) => (
                  <div
                    key={role}
                    className="flex items-center gap-3 rounded-[6px] border border-[#DCE4EE] bg-[#F7F8FA] px-4 py-3.5 text-[14px] font-semibold text-[#071224] transition-colors hover:border-[#F4C542] hover:bg-[#FFFDF5]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D49B00]" aria-hidden="true" />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Right Column: Industries & Starts Before Day One */}
            <ScrollReveal y={28} delay={0.08} className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div>
                <h3 className="font-display text-[20px] font-bold text-[#071224]">
                  Industries Represented
                </h3>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {NETWORKING_INDUSTRIES.map((ind) => (
                    <span
                      key={ind}
                      className="rounded-[4px] border border-[#C7E4FA] bg-[#EBF6FE] px-4 py-2 text-[13.5px] font-semibold text-[#071224]"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[10px] border border-[#F4C542]/45 bg-gradient-to-br from-[#0F2142] via-[#071329] to-[#030814] p-7 sm:p-8 text-white shadow-[0_20px_50px_rgba(7,18,36,0.16)]">
                <h3 className="font-display text-[21px] font-bold text-white">
                  Your Network Starts{' '}
                  <span className="text-[#F4C542]">Before Day One</span>
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#C2D0E3]">
                  Qualified delegates and commercial partners receive early access to pre-schedule 20-minute 1-on-1 meetings ahead of 20–21 April 2027.
                </p>
                <div className="mt-6">
                  <AppLink
                    to="/networking/attendee-app"
                    className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#F4C542] hover:underline"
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
            <span className="text-[#F4C542]">Every Time.</span>
          </>
        }
        description="Set your goals once. Our AI reads your role, interests, and intent — then surfaces the connections most likely to matter. No cold introductions. No wasted handshakes."
      >
        <div className="mt-8">
          <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A8BEDB]">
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
                      ? 'bg-[#F4C542] text-[#030814] shadow-[0_6px_18px_rgba(244,197,66,0.3)]'
                      : 'border border-white/22 bg-white/[0.06] text-[#D4DCE8] hover:border-[#F4C542]/60 hover:text-white'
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

      <section className="bg-[#F7F8FA] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-12 text-center">
            <span className="mb-3 inline-flex rounded-[4px] border border-[#C7E4FA] bg-[#EBF6FE] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#0052A8]">
              AI Powered Platform · KonfHub
            </span>
            <h2 className="type-h2 text-[#071224]">
              Right People. <span className="text-[#D49B00]">Real Connections.</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* For Attendees */}
            <ScrollReveal y={26}>
              <div className="h-full rounded-[12px] border border-[#DCE4EE] bg-white p-7 sm:p-10 shadow-[0_16px_42px_rgba(7,18,36,0.06)]">
                <span className="inline-flex items-center gap-2 rounded-[4px] bg-[#F4C542] px-3.5 py-1.5 text-[12px] font-bold text-[#071224]">
                  <img
                    src={assetUrl('/images/networking/Icon.webp')}
                    alt=""
                    className="h-3.5 w-3.5 object-contain"
                  />
                  <span>For Attendees</span>
                </span>
                <h3 className="mt-5 font-display text-[26px] font-bold leading-snug text-[#071224]">
                  Meet the right people, not just more people
                </h3>
                <ul className="mt-7 space-y-5">
                  {[
                    'Get personalized recommendations based on interests, role, and goals',
                    'Have meaningful, high-quality conversations instead of random networking',
                    'Leave with valuable connections and real opportunities',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#334155]">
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
              <div className="h-full rounded-[12px] border border-[#071224]/15 bg-[#071224] p-7 sm:p-10 text-white shadow-[0_20px_50px_rgba(7,18,36,0.18)]">
                <span className="inline-flex items-center gap-2 rounded-[4px] bg-white/12 px-3.5 py-1.5 text-[12px] font-bold text-[#F4C542]">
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
                    <li key={item} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#C2D0E3]">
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
            <span className="text-[#F4C542]">Fully in Hand</span>
          </>
        }
        description="The World AI Show Event App is your command centre on the ground. Agenda, speakers, sponsors, live networking — all unified in one AI-powered platform so nothing slips through."
        ctas={[
          { label: 'Enquire for Sponsorship', href: '/sponsorship-enquiry', variant: 'primary' },
        ]}
      />
      <SubNavBar items={NETWORKING_SUBNAV} />

      {/* Horizontal Feature Badges Strip */}
      <section className="border-b border-[#E2E8F0] bg-[#E2F2FE] py-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {ATTENDEE_APP_BADGES.map((feat) => (
              <div
                key={feat.label}
                className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-[#BFDFF9] bg-white px-4 text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#071224] shadow-2xs"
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
      <section className="bg-[#F7F8FA] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-12 text-center">
            <h2 className="type-h2 text-[#071224]">
              Built for Every <span className="text-[#D49B00]">Role in the Room</span>
            </h2>
            <p className="mx-auto mt-3 max-w-[60ch] text-[15.5px] leading-relaxed text-[#475569]">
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
                className={`group/role relative h-full overflow-hidden rounded-[12px] border p-7 sm:p-10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4C542] focus-visible:outline-offset-2 ${
                  attendeesHighlighted
                    ? '-translate-y-1.5 border-[#F4C542] bg-[#071224] text-white ring-2 ring-[#F4C542]/35 shadow-[0_28px_64px_rgba(7,18,36,0.28),0_0_0_1px_rgba(244,197,66,0.3)]'
                    : sponsorsHighlighted
                      ? 'border-[#DCE4EE] bg-white text-[#071224] opacity-85 shadow-[0_12px_32px_rgba(7,18,36,0.05)]'
                      : 'border-[#DCE4EE] bg-white text-[#071224] shadow-[0_16px_42px_rgba(7,18,36,0.06)]'
                }`}
              >
                {/* Top Executive Gold Highlight Bar */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[3.5px] bg-gradient-to-r from-[#F4C542] via-[#FFE082] to-[#0091F0] transition-all duration-300 ${
                    attendeesHighlighted ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
                {/* Ambient Executive Gold Glow */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                    attendeesHighlighted ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background:
                      'radial-gradient(620px circle at 12% 0%, rgba(244, 197, 66, 0.16), transparent 56%)',
                  }}
                />

                <div className="relative z-10">
                  <span
                    className={`inline-flex items-center gap-2 rounded-[4px] px-3.5 py-1.5 text-[12px] font-bold transition-all duration-300 ${
                      attendeesHighlighted
                        ? 'bg-[#F4C542] text-[#071224] shadow-[0_0_20px_rgba(244,197,66,0.35)]'
                        : 'bg-[#F4C542] text-[#071224]'
                    }`}
                  >
                    <img
                      src={assetUrl('/images/networking/Icon.webp')}
                      alt=""
                      className="h-3.5 w-3.5 object-contain"
                    />
                    <span>For Attendees</span>
                  </span>
                  <h3
                    className={`mt-5 font-display text-[26px] font-bold transition-colors duration-300 ${
                      attendeesDark ? 'text-white' : 'text-[#071224]'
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
                            : 'hover:bg-[#F2F7FC]'
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] border transition-all duration-300 ${
                            attendeesDark
                              ? 'border-[#F4C542]/55 bg-[#F4C542]/20 shadow-[0_0_16px_rgba(244,197,66,0.18)]'
                              : 'border-[#D2E4F8] bg-[#EBF5FE]'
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
                              attendeesDark ? 'text-white' : 'text-[#071224]'
                            }`}
                          >
                            {item.title}
                          </h4>
                          <p
                            className={`mt-1 text-[14px] leading-relaxed transition-colors duration-300 ${
                              attendeesDark ? 'text-[#B8CAE0]' : 'text-[#475569]'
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
                className={`group/role relative h-full overflow-hidden rounded-[12px] border p-7 sm:p-10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4C542] focus-visible:outline-offset-2 ${
                  sponsorsHighlighted
                    ? '-translate-y-1.5 border-[#F4C542] bg-[#071224] text-white ring-2 ring-[#F4C542]/35 shadow-[0_28px_64px_rgba(7,18,36,0.28),0_0_0_1px_rgba(244,197,66,0.3)]'
                    : attendeesHighlighted
                      ? 'border-[#DCE4EE] bg-white text-[#071224] opacity-85 shadow-[0_12px_32px_rgba(7,18,36,0.05)]'
                      : 'border-[#071224]/15 bg-[#071224] text-white shadow-[0_20px_50px_rgba(7,18,36,0.18)]'
                }`}
              >
                {/* Top Executive Gold Highlight Bar */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[3.5px] bg-gradient-to-r from-[#F4C542] via-[#FFE082] to-[#0091F0] transition-all duration-300 ${
                    sponsorsHighlighted ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
                {/* Ambient Executive Gold Glow */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                    sponsorsHighlighted ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background:
                      'radial-gradient(620px circle at 12% 0%, rgba(244, 197, 66, 0.16), transparent 56%)',
                  }}
                />

                <div className="relative z-10">
                  <span
                    className={`inline-flex items-center gap-2 rounded-[4px] px-3.5 py-1.5 text-[12px] font-bold transition-all duration-300 ${
                      sponsorsHighlighted
                        ? 'bg-[#F4C542] text-[#071224] shadow-[0_0_20px_rgba(244,197,66,0.35)]'
                        : sponsorsDark
                          ? 'bg-white/12 text-[#F4C542]'
                          : 'border border-[#071224]/15 bg-[#071224]/8 text-[#071224]'
                    }`}
                  >
                    <img
                      src={assetUrl('/icons/attendee-app/exhibitor.webp')}
                      alt=""
                      className={`h-3.5 w-3.5 object-contain transition-all duration-300 ${
                        sponsorsHighlighted || !sponsorsDark
                          ? 'brightness-0'
                          : 'brightness-0 invert'
                      }`}
                    />
                    <span>For Sponsors &amp; Exhibitors</span>
                  </span>
                  <h3
                    className={`mt-5 font-display text-[26px] font-bold transition-colors duration-300 ${
                      sponsorsDark ? 'text-white' : 'text-[#071224]'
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
                            : 'hover:bg-[#F2F7FC]'
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] border transition-all duration-300 ${
                            sponsorsHighlighted
                              ? 'border-[#F4C542]/60 bg-[#F4C542]/24 shadow-[0_0_16px_rgba(244,197,66,0.22)]'
                              : sponsorsDark
                                ? 'border-[#F4C542]/35 bg-[#F4C542]/14'
                                : 'border-[#D2E4F8] bg-[#EBF5FE]'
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
                              sponsorsDark ? 'text-white' : 'text-[#071224]'
                            }`}
                          >
                            {item.title}
                          </h4>
                          <p
                            className={`mt-1 text-[14px] leading-relaxed transition-colors duration-300 ${
                              sponsorsDark ? 'text-[#B8CAE0]' : 'text-[#475569]'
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
      <section className="relative overflow-hidden bg-[#060A12] pt-[124px] sm:pt-[144px] pb-16 sm:pb-20 text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{ backgroundImage: `url("${assetUrl('/images/agenda/Mumbai-agenda-overview-banner.jpg')}")` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030814]/92 via-[#06152D]/88 to-[#030814]" />
          <div className="hero-cinema-grain absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & Steps */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#F4C542]" aria-hidden="true" />
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#F4C542]">
                  AI Photo Gallery · KonfHub
                </span>
              </div>
              <h1 className="font-display text-[34px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Find Your Event
                <br />
                <span className="text-[#F4C542]">Photos Instantly</span>
              </h1>
              <p className="mt-5 max-w-[58ch] text-[16px] sm:text-[17.5px] leading-[1.66] text-[#D4DCE8]">
                Upload a photo or take a selfie. Our AI scans the full event library and finds every moment featuring you — no scrolling, no searching.
              </p>

              <div className="mt-8 space-y-3.5 max-w-[560px]">
                {steps.map((step) => {
                  const Icon = step.Icon;
                  return (
                    <div
                      key={step.num}
                      className="flex items-start gap-4 rounded-[8px] border border-white/12 bg-white/[0.04] p-4 backdrop-blur-sm transition-colors hover:border-[#F4C542]/50"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[#F4C542]/16 text-[#F4C542]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#F4C542]">
                          {step.num}
                        </span>
                        <h3 className="mt-0.5 font-display text-[16px] font-bold text-white">
                          {step.title}
                        </h3>
                        <p className="mt-0.5 text-[13.5px] leading-relaxed text-[#B8CAE0]">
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
                  <div className="flex h-2 w-4 items-center rounded-[2px] border border-[#071224]/30 p-[1px]">
                    <div className="h-full w-3/4 rounded-[1px] bg-[#D49B00]" />
                  </div>
                </div>
                <div className="net-phone-screen">
                  <div className="mb-2.5 inline-flex items-center gap-1 rounded-full border border-[#D49B00]/40 bg-[#F4C542]/15 px-2.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] text-[#8A6700]">
                    AI Photo Gallery
                  </div>
                  <div className="text-[13px] font-bold text-[#071224]">Find Your Photos</div>
                  <div className="mb-2.5 text-[9px] text-[#475569]">
                    Upload a selfie to instantly find your event moments
                  </div>

                  <div className="net-scan-wrap">
                    <div className="net-scan-corner tl" />
                    <div className="net-scan-corner tr" />
                    <div className="net-scan-corner bl" />
                    <div className="net-scan-corner br" />
                    <div className="net-scan-line" />
                    <svg className="text-[#071224]/35" width="60" height="72" viewBox="0 0 60 72" fill="none">
                      <ellipse cx="30" cy="26" rx="18" ry="22" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M12 60c0-10 8-16 18-16s18 6 18 16" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="22" cy="24" r="3" fill="currentColor" opacity="0.5" />
                      <circle cx="38" cy="24" r="3" fill="currentColor" opacity="0.5" />
                      <path d="M24 32c1.5 2 4.5 2 6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>

                  <div className="mt-2.5 rounded-full bg-[#071224] py-2 text-center text-[10px] font-bold tracking-[0.05em] text-[#F4C542]">
                    Find My Photos
                  </div>

                  <div className="mt-3">
                    <div className="mb-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                      Your Gallery
                    </div>
                    <div className="net-photo-grid">
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className="net-photo-cell flex items-center justify-center bg-[#E2F2FE]"
                        >
                          <Image className="h-3.5 w-3.5 text-[#0052A8]/55" aria-hidden="true" />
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
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#F4C542]/70 via-[#F4C542]/20 to-transparent" />
      </section>

      <SubNavBar items={NETWORKING_SUBNAV} />

      {/* Smart AI. Seamless Experience. */}
      <section className="bg-[#F7F8FA] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-12 text-center">
            <h2 className="type-h2 text-[#071224]">
              Smart AI. <span className="text-[#D49B00]">Seamless Experience.</span>
            </h2>
            <p className="mt-3 text-[15.5px] font-medium text-[#475569]">
              Your photos, instantly yours • KonfHub
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            <ScrollReveal y={26}>
              <div className="h-full rounded-[12px] border border-[#DCE4EE] bg-white p-7 sm:p-10 shadow-[0_16px_42px_rgba(7,18,36,0.06)]">
                <span className="inline-flex items-center gap-2 rounded-[4px] bg-[#F4C542] px-3.5 py-1.5 text-[12px] font-bold text-[#071224]">
                  <img src={assetUrl('/images/networking/Icon.webp')} alt="" className="h-3.5 w-3.5 object-contain" />
                  <span>For Attendees</span>
                </span>
                <h3 className="mt-5 font-display text-[26px] font-bold text-[#071224]">
                  Your photos, instantly yours
                </h3>
                <ul className="mt-7 space-y-5">
                  {[
                    'Find your photos instantly with AI face recognition',
                    'No more scrolling through hundreds of images',
                    'Get a personalized gallery of your moments',
                    'View, download, and share in real-time',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#334155]">
                      <img src={assetUrl('/icons/attendee-app/tick-1.webp')} alt="" className="mt-0.5 h-6 w-6 shrink-0 object-contain" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal y={26} delay={0.08}>
              <div className="h-full rounded-[12px] border border-[#071224]/15 bg-[#071224] p-7 sm:p-10 text-white shadow-[0_20px_50px_rgba(7,18,36,0.18)]">
                <span className="inline-flex items-center gap-2 rounded-[4px] bg-white/12 px-3.5 py-1.5 text-[12px] font-bold text-[#F4C542]">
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
                    <li key={item} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#C2D0E3]">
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
