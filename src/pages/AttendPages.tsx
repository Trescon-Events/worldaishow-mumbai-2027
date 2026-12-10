import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ASSOCIATION_BENEFITS,
  ATTEND_STATS,
  ATTEND_SUBNAV,
  ATTEND_VALUE_CARDS,
  DELEGATE_GATEWAY_CARDS,
  MEDIA_BENEFITS,
  SPONSOR_BENEFITS_LIST,
} from '../data/innerPagesData';
import {
  InnerClosingCta,
  InnerHero,
  InnerSplitSection,
  NumberedFeatureGrid,
  SubNavBar,
} from '../components/inner/InnerPageShell';
import { AnimatedCounter, ScrollReveal } from '../components/ScrollReveal';
import { AppLink } from '../router/Router';
import { OFFICIAL_LINKS } from '../data/siteData';

/* ================= 1. /attend — ATTEND OVERVIEW ================= */

export const AttendOverviewPage: React.FC = () => {
  return (
    <div>
      <InnerHero
        eyebrow="Attend · Mumbai 2027"
        backgroundImage="/images/Attend/Mumbai-attend-overview-banner.jpg"
        backgroundPosition="center 36%"
        title={
          <>
            Where AI becomes{' '}
            <span className="text-[#F4C542]">the operating model.</span>
          </>
        }
        description="This is a two-day executive conference featuring 300+ CIOs, CTOs, Chief AI Officers, CDOs, CISOs, COOs, and enterprise transformation leaders turning AI pilots into governed, measurable enterprise performance."
        ctas={[
          { label: 'Book tickets', href: OFFICIAL_LINKS.delegate, variant: 'primary' },
          { label: 'Enquire for Sponsorship', href: '/sponsorship-enquiry', variant: 'secondary' },
        ]}
      />
      <SubNavBar items={ATTEND_SUBNAV} />

      {/* The Scale — Swiss 4-Column Counter Ledger */}
      <section className="border-b border-[#E2E8F0] bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={22} className="mb-10 text-center">
            <h2 className="type-h2 text-[#071224]">
              The <span className="text-[#D49B00]">Scale</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal y={26} delay={0.06}>
            <div className="overflow-hidden rounded-[6px] border border-[#DCE4EE] bg-[#DCE4EE]">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-px">
                {ATTEND_STATS.map((stat) => (
                  <article
                    key={stat.label}
                    className="group relative flex flex-col justify-center bg-white px-5 py-7 text-center transition-colors hover:bg-[#F2F9FF]"
                  >
                    <strong className="font-display text-[32px] sm:text-[38px] font-bold leading-none tracking-[-0.03em] text-[#071224] tabular-nums">
                      <AnimatedCounter value={stat.value} />
                    </strong>
                    <span className="mt-2.5 text-[12px] sm:text-[12.5px] font-semibold uppercase tracking-[0.09em] text-[#3D4F69]">
                      {stat.label}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#F4C542] transition-transform duration-300 group-hover:scale-x-100" />
                  </article>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Executive Programme Design — Where AI Decision-Makers and Enablers Scale What Works */}
      <InnerSplitSection
        eyebrow="Executive Programme Design"
        title={
          <>
            Where AI Decision-Makers and Enablers{' '}
            <span className="text-[#D49B00]">Scale What Works</span>
          </>
        }
        imageSrc="/images/agenda/Mumbai-agenda-about.jpg"
        imageAlt="Executives networking at World AI Show"
        ctaLabel="Explore 2-Day Schedule"
        ctaHref="/agenda/agenda"
        theme="white"
      >
        <p>
          World AI Show: Government &amp; Enterprise Edition is a two-day executive conference for the leaders who own AI infrastructure, governance, adoption and investment.
        </p>
        <p>
          Government and industry decision-makers meet to take AI past pilots, scale it across the organisation and deliver measurable outcomes. Technology partners get direct access to the people who set those priorities and own those budgets.
        </p>
        <p>
          The India series focuses on operational ownership rather than demos, with regional chapters coming soon.
        </p>
      </InnerSplitSection>

      {/* Key Focus Areas */}
      <NumberedFeatureGrid
        heading={
          <>
            The Key Focus Areas of <span className="text-[#D49B00]">This Event</span>
          </>
        }
        items={ATTEND_VALUE_CARDS}
        columns={3}
        theme="offwhite"
      />

      {/* Your Access Pathway — Light Corporate Executive Credential Card */}
      <section
        id="pass-matrix"
        className="border-y border-[#DCE4EE] bg-[#F1F6FC] py-9 sm:py-11 lg:py-12 text-[#071224]"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-10 text-center">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0052A8]">
              Mumbai 2027 · Executive Credential
            </span>
            <h2 className="mt-2 type-h2 text-[#071224]">
              Your <span className="text-[#D49B00]">access pathway</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal y={26} delay={0.05} className="mx-auto max-w-[920px]">
            <div className="relative overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-white text-[#071224] shadow-[0_14px_40px_rgba(7,18,36,0.06)]">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#071224] via-[#0091F0] to-[#F4C542]"
                aria-hidden="true"
              />
              <div className="border-b border-[#E6ECF4] bg-[#F8FAFD] px-6 py-3.5 sm:px-9">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0052A8]">
                  QUALIFICATION &amp; ACCESS · MUMBAI 2027
                </span>
              </div>
              <div className="p-6 sm:p-9 lg:p-10">
                <h3 className="font-display text-[23px] sm:text-[28px] font-bold leading-tight tracking-[-0.025em] text-[#071224]">
                  Delegate Pass — By qualification
                </h3>
                <p className="mt-3.5 text-[15px] leading-[1.68] text-[#475569]">
                  For enterprise technology, operations, and risk leaders. Senior enterprise technology, data, operations, and risk leaders attend by qualification based on an active mandate to deploy enterprise AI.
                </p>

                <ul className="mt-6 space-y-3 border-y border-[#E6ECF4] py-6 text-[14.5px] text-[#1E293B]">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#BFDFF9] bg-[#EBF5FE] text-[#0052A8]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      Target Audience: CIOs, CAIOs, CTOs, CDOs, CISOs, COOs, Transformation Heads, VPs, Directors and Senior IT Decision-Makers.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#BFDFF9] bg-[#EBF5FE] text-[#0052A8]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      Inclusions: 2-day plenary access, executive case studies, networking lounges
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#BFDFF9] bg-[#EBF5FE] text-[#0052A8]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      Privacy: Mandatory separate unbundled consent checkboxes for name/title and contact details
                    </span>
                  </li>
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <AppLink
                    to={OFFICIAL_LINKS.delegate}
                    className="group inline-flex h-11 sm:h-12 items-center gap-2 rounded-[4px] bg-[#F4C542] px-7 text-[14.5px] font-semibold text-[#071224] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
                  >
                    <span>Book tickets</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </AppLink>
                  <AppLink
                    to="/attend/sponsor"
                    className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-[4px] border border-[#CBD5E1] bg-white px-6 text-[14px] font-semibold text-[#071224] transition-colors hover:border-[#071224] hover:bg-[#F8FAFC]"
                  >
                    <span>Explore Sponsor Packages</span>
                  </AppLink>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Previous Edition Video Showcase */}
      <section className="bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ScrollReveal y={24} className="mb-10 text-center">
            <h2 className="type-h2 mx-auto max-w-[820px] text-[#071224]">
              Look Back at the Previous Edition of{' '}
              <span className="text-[#D49B00]">World AI Show.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal y={28} delay={0.08}>
            <div className="relative mx-auto aspect-video w-full max-w-[920px] overflow-hidden rounded-[12px] border-2 border-[#071224]/15 bg-[#030814] shadow-[0_28px_70px_rgba(7,18,36,0.18)]">
              <iframe
                src="https://www.youtube.com/embed/rIHUrmsdY2U?rel=0&modestbranding=1"
                title="World AI Show India Aftermovie"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <InnerClosingCta />
    </div>
  );
};

/* ================= 2. /attend/delegate — DELEGATE PASS ================= */

export const AttendDelegatePage: React.FC = () => {
  return (
    <div>
      <InnerHero
        eyebrow="Delegate Pass · By Qualification"
        backgroundImage="/images/Attend/Mumbai-delegates-banner.jpg"
        backgroundPosition="center 27%"
        title={
          <>
            Built for <span className="text-[#F4C542]">Enterprise CXOs.</span>
          </>
        }
        description="Join an exclusive cohort of 300+ pre-qualified enterprise peers, from CIOs to CISOs and Transformation Heads. Access is by qualification, strictly validated to ensure every seat represents active deployment authority."
        ctas={[
          { label: 'Book tickets', href: OFFICIAL_LINKS.delegate, variant: 'primary' },
          { label: 'View 2-Day Programme', href: '/agenda', variant: 'secondary' },
        ]}
      />
      <SubNavBar items={ATTEND_SUBNAV} />

      <InnerSplitSection
        id="delegate-qualification"
        eyebrow="Qualification & Consent Governance"
        title={
          <>
            2-Day Plenary Access &amp;{' '}
            <span className="text-[#D49B00]">Executive Networking</span>
          </>
        }
        ctaLabel="Book tickets"
        ctaHref={OFFICIAL_LINKS.delegate}
        imageSrc="/images/Attend/AI-decision-maker.webp"
        imageAlt="Invited Enterprise CXOs at World AI Show"
        theme="white"
      >
        <p>
          <strong className="text-[#071224]">Target Audience:</strong> CIOs, CAIOs, CTOs, CDOs, CISOs, COOs, Transformation Heads, VPs, Directors and Senior IT Decision-Makers.
        </p>
        <p>
          <strong className="text-[#071224]">Inclusions:</strong> 2-day plenary access, executive case studies, and VIP networking lounges.
        </p>
        <p>
          <strong className="text-[#071224]">Privacy &amp; Consent Qualifier:</strong> Mandatory separate unbundled consent checkboxes for name/title and contact details. Delegate contact details are shared only where consented.
        </p>
      </InnerSplitSection>

      <NumberedFeatureGrid
        id="delegate-inclusions"
        heading={
          <>
            Delegate Pass <span className="text-[#D49B00]">Inclusions &amp; Standards</span>
          </>
        }
        items={DELEGATE_GATEWAY_CARDS}
        columns={4}
        theme="offwhite"
      />

      <InnerClosingCta />
    </div>
  );
};

/* ================= 3. /attend/sponsor — COMMERCIAL PACKAGES ================= */

export const AttendSponsorPage: React.FC = () => {
  return (
    <div>
      <InnerHero
        eyebrow="Commercial Partnerships & Booth Standards"
        backgroundImage="/images/Attend/Mumbai-sponsor-banner.jpg"
        backgroundPosition="center 22%"
        title={
          <>
            Your buyers are redesigning workflows now,{' '}
            <span className="text-[#F4C542]">not after the pilot.</span>
          </>
        }
        description="Enterprise AI decisions involve up to 39 cross-functional stakeholders (Foundry, 2026). Engage active buying units directly through plenary stage thought leadership, standardized exhibition spaces, and closed-door curated boardrooms."
        ctas={[
          { label: 'Enquire for Sponsorship', href: '/sponsorship-enquiry', variant: 'primary' },
          { label: 'Explore Exhibition Booths', href: '/exhibition', variant: 'secondary' },
        ]}
      />
      <SubNavBar items={ATTEND_SUBNAV} />

      <InnerSplitSection
        id="sponsor"
        eyebrow="Standardized Speaking & Booth Framework"
        title={
          <>
            Put Your Solutions in Front of the{' '}
            <span className="text-[#D49B00]">Cross-Functional Buying Unit</span>
          </>
        }
        ctaLabel="Enquire for Sponsorship"
        ctaHref="/sponsorship-enquiry"
        imageSrc="/images/Attend/Mumbai-sponsor-booth.jpg"
        imageAlt="Standardized Speaking and Booth Framework"
        theme="white"
      >
        <p>
          Enterprise AI decisions involve complete cross-functional committees across technology, operations, and risk governance. World AI Show: The Enterprise Edition puts your leadership directly in front of these active buying teams across two focused days in Mumbai.
        </p>
        <p>
          From plenary speaking sessions and turnkey exhibition spaces to closed-door, boardrooms curated around your target accounts, our partnership packages deliver substantive pipeline acceleration and undisputed domain authority.
        </p>
      </InnerSplitSection>

      <NumberedFeatureGrid
        id="sponsor-benefits"
        heading={
          <>
            Sponsorship Benefits &amp; <span className="text-[#D49B00]">Deliverables</span>
          </>
        }
        items={SPONSOR_BENEFITS_LIST}
        columns={4}
        theme="offwhite"
      />

      <InnerClosingCta />
    </div>
  );
};

/* ================= 4. /attend/media-partner — PRESS ACCREDITATION ================= */

export const AttendMediaPartnerPage: React.FC = () => {
  return (
    <div>
      <InnerHero
        eyebrow="Media Partner · Press Accreditation"
        backgroundImage="/images/Attend/Media-banner.webp"
        backgroundPosition="right 46%"
        title={
          <>
            Cover the Launch of the{' '}
            <span className="text-[#F4C542]">World AI Show Series in India</span>
          </>
        }
        description="Secure accredited press credentials, dedicated broadcast suite access, and 1-on-1 briefings with CXOs, AI and transformation heads, setting the standard for India’s AI race."
        ctas={[
          { label: 'Apply for Media Accreditation', href: '/media-enquiry', variant: 'primary' },
        ]}
      />
      <SubNavBar items={ATTEND_SUBNAV} />

      <InnerSplitSection
        id="media-partner"
        eyebrow="Editorial & Broadcast Access"
        title={
          <>
            Press Credentials &amp;{' '}
            <span className="text-[#D49B00]">Executive Interview Access</span>
          </>
        }
        ctaLabel="Apply for Media Accreditation"
        ctaHref="/media-enquiry"
        imageSrc="/images/Attend/Mumbai-media-interview.jpg"
        imageAlt="Executive briefing and media interview at World AI Show Mumbai"
        theme="white"
      >
        <p>
          World AI Show: The Enterprise Edition | Mumbai 2027 convenes 300+ qualified enterprise CXOs and 45+ speakers and panellists across 2 Days.
        </p>
        <p>
          Accredited journalists, editors, and research analysts receive press credentials, executive interview room access, and editorial distribution opportunities across the World AI Show Series in India.
        </p>
      </InnerSplitSection>

      <NumberedFeatureGrid
        id="media-benefits"
        heading={
          <>
            Media Partner <span className="text-[#D49B00]">Privileges</span>
          </>
        }
        items={MEDIA_BENEFITS}
        columns={4}
        theme="offwhite"
      />

      <InnerClosingCta />
    </div>
  );
};

/* ================= 5. /attend/association-partner — TRADE BODIES ================= */

export const AttendAssociationPartnerPage: React.FC = () => {
  return (
    <div>
      <InnerHero
        eyebrow="Association Partner · Trade Bodies & Alliances"
        backgroundImage="/images/Attend/Mumbai-association-partner-banner.jpg"
        backgroundPosition="center 32%"
        title={
          <>
            Partner with the{' '}
            <span className="text-[#F4C542]">World AI Show Series</span>
          </>
        }
        description="Connect and collaborate with regional associations, federations, and regulatory bodies to foster and influence bilateral delegations across the India."
        ctas={[
          { label: 'Partner with the Series', href: '/association-enquiry', variant: 'primary' },
        ]}
      />
      <SubNavBar items={ATTEND_SUBNAV} />

      <InnerSplitSection
        id="association-partner"
        eyebrow="Supporting Ecosystem Alliances"
        title={
          <>
            Industry Councils, Trade Chambers &amp;{' '}
            <span className="text-[#D49B00]">Professional AI Bodies</span>
          </>
        }
        ctaLabel="Partner with the World AI Show Series"
        ctaHref="/association-enquiry"
        imageSrc="/images/Attend/strengthening-ai-ecosystem.webp"
        imageAlt="Strengthening the AI Ecosystem Together"
        theme="white"
      >
        <p>
          World AI Show: The Enterprise Edition welcomes industry councils, trade chambers, and professional AI bodies to join as official supporting alliances for the launch of the World AI Show Series in India.
        </p>
        <p>
          Connect your enterprise leadership members with 300+ qualified CXOs, nominate speakers with live production evidence, and collaborate across the full 2027 India Series trajectory.
        </p>
      </InnerSplitSection>

      <NumberedFeatureGrid
        id="association-benefits"
        heading={
          <>
            Association Alliance <span className="text-[#D49B00]">Deliverables</span>
          </>
        }
        items={ASSOCIATION_BENEFITS}
        columns={4}
        theme="offwhite"
      />

      <InnerClosingCta />
    </div>
  );
};
