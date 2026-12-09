import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  EXHIBITION_FOOTPRINTS,
  getArchivedMediaPartners,
  INDIA_GOVERNMENT_PARTNERS,
  INDIA_PAST_SPONSORS_FULL,
  PARTNERS_SUBNAV,
  SPONSOR_BENEFITS_LIST,
  type PartnerLogoItem,
} from '../data/innerPagesData';
import {
  InnerHero,
  NumberedFeatureGrid,
  SubNavBar,
} from '../components/inner/InnerPageShell';
import { ScrollReveal } from '../components/ScrollReveal';
import { SmartImage } from '../components/SmartImage';
import { AppLink } from '../router/Router';
import { assetUrl } from '../utils/assetUrl';

const PartnerLogoTile: React.FC<{ item: PartnerLogoItem }> = ({ item }) => {
  const isLightLockup = item.name === 'Dell Technologies & Intel';
  const isCompactMark = item.name === 'SAP' || item.name === 'UiPath';
  const isHeavyMark = item.name === 'HCLTech';
  return (
    <div
      title={item.name}
      className="group flex h-[110px] sm:h-[124px] items-center justify-center overflow-hidden bg-white p-1.5 sm:p-3"
    >
      <SmartImage
        src={item.logo}
        alt={item.name}
        fallbackText={item.name}
        fallbackClassName="font-display text-xs font-semibold text-[#071224] text-center"
        className={`max-h-[88px] sm:max-h-[102px] max-w-[94%] w-auto h-auto object-contain mix-blend-multiply opacity-100 transition-transform duration-300 ${
          isLightLockup
            ? 'scale-[0.88] sm:scale-[0.86] group-hover:scale-[0.92] sm:group-hover:scale-[0.90] contrast-[1.06]'
            : isHeavyMark
            ? 'scale-[0.82] sm:scale-[0.80] group-hover:scale-[0.86] sm:group-hover:scale-[0.84] contrast-[1.06]'
            : isCompactMark
            ? 'scale-[1.20] group-hover:scale-[1.26] contrast-[1.08]'
            : 'group-hover:scale-[1.06] contrast-[1.06]'
        }`}
      />
    </div>
  );
};

const PastSponsorsAndPartnersGrid: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sponsors-exhibitors' | 'associations-media'>(
    'sponsors-exhibitors'
  );
  const mediaPartners = useMemo(() => getArchivedMediaPartners(), []);

  return (
    <section id="sponsors" className="border-t border-[#D2EAFC] bg-[#EBF6FE] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <ScrollReveal y={22} className="mb-10 text-center">
          <h2 className="type-h2 text-[#071224]">
            Past Sponsors &amp; <span className="text-[#D49B00]">Partners</span>
          </h2>
        </ScrollReveal>

        {/* Tab Switcher */}
        <div className="mb-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Past sponsors and institutional partners"
            className="inline-flex flex-wrap justify-center gap-1 rounded-[6px] border border-[#C7E4FA] bg-white p-1 shadow-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'sponsors-exhibitors'}
              onClick={() => setActiveTab('sponsors-exhibitors')}
              className={`rounded-[4px] px-4 sm:px-6 py-2.5 text-[12.5px] sm:text-[13.5px] font-semibold transition-all cursor-pointer ${
                activeTab === 'sponsors-exhibitors'
                  ? 'bg-[#071224] text-[#F4C542]'
                  : 'text-[#3D4F69] hover:text-[#071224]'
              }`}
            >
              Sponsors &amp; Exhibitors
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'associations-media'}
              onClick={() => setActiveTab('associations-media')}
              className={`rounded-[4px] px-4 sm:px-6 py-2.5 text-[12.5px] sm:text-[13.5px] font-semibold transition-all cursor-pointer ${
                activeTab === 'associations-media'
                  ? 'bg-[#071224] text-[#F4C542]'
                  : 'text-[#3D4F69] hover:text-[#071224]'
              }`}
            >
              Government, Association &amp; Media Partners
            </button>
          </div>
        </div>

        {/* Tab 1: 36 Past India Sponsors */}
        {activeTab === 'sponsors-exhibitors' && (
          <div className="overflow-hidden rounded-[8px] border border-[#DCE4EE] bg-[#DCE4EE] shadow-[0_14px_38px_rgba(7,18,36,0.06)]">
            <div className="grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-4">
              {INDIA_PAST_SPONSORS_FULL.map((item) => (
                <PartnerLogoTile key={item.name} item={item} />
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Governments + Media Partners */}
        {activeTab === 'associations-media' && (
          <div className="space-y-12">
            <div>
              <h3 className="mb-5 text-center font-display text-[20px] sm:text-[22px] font-bold text-[#071224]">
                Government &amp; Institutional Partners (India)
              </h3>
              <div className="overflow-hidden rounded-[8px] border border-[#DCE4EE] bg-[#DCE4EE] shadow-[0_12px_34px_rgba(7,18,36,0.05)]">
                <div className="grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-4">
                  {INDIA_GOVERNMENT_PARTNERS.map((item) => (
                    <PartnerLogoTile key={item.name} item={item} />
                  ))}
                </div>
              </div>
            </div>

            {mediaPartners.length > 0 && (
              <div>
                <h3 className="mb-5 text-center font-display text-[20px] sm:text-[22px] font-bold text-[#071224]">
                  Media Partners
                </h3>
                <div className="overflow-hidden rounded-[8px] border border-[#DCE4EE] bg-[#DCE4EE] shadow-[0_12px_34px_rgba(7,18,36,0.05)]">
                  <div className="grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-4">
                    {mediaPartners.map((item, idx) => (
                      <PartnerLogoTile key={`${item.name}-${idx}`} item={item} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

const PartnerShowcaseBand: React.FC = () => (
  <>
    {/* Split Showcase Intro */}
    <section id="showcase-benefits" className="border-t border-[#E2E8F0] bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <ScrollReveal y={26} className="lg:col-span-6">
            <h2 className="type-h2 text-[#071224]">
              Your buyers are redesigning workflows now,{' '}
              <span className="text-[#D49B00]">not after the pilot.</span>
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#3D4F69]">
              World AI Show: The Enterprise Edition | Mumbai 2027 convenes 300+ qualified enterprise CXOs across technology leadership, architecture &amp; data, operations &amp; transformation, and risk, security &amp; compliance.
            </p>
          </ScrollReveal>

          <ScrollReveal y={28} delay={0.08} className="lg:col-span-6">
            <div className="overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-[#071224] shadow-[0_22px_54px_rgba(7,18,36,0.14)]">
              <img
                src={assetUrl('/images/sponsors/Mumbai-partner-showcase.jpg')}
                alt="Enterprise AI Showcase at World AI Show"
                loading="lazy"
                className="aspect-[1.7/1] w-full object-cover object-[center_24%]"
              />
              <div className="h-[3px] w-full bg-[#F4C542]" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* 8-Card Sponsorship Benefits */}
    <NumberedFeatureGrid
      heading={
        <>
          Sponsorship <span className="text-[#D49B00]">Benefits</span>
        </>
      }
      items={SPONSOR_BENEFITS_LIST}
      columns={4}
      theme="offwhite"
    />

    {/* Commercial Presence CTA Banner — Light Corporate UI */}
    <section className="border-t border-[#DCE4EE] bg-[#F4F7FB] py-14 sm:py-16 lg:py-20 text-[#071224]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <ScrollReveal y={24}>
          <div className="relative overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-white shadow-[0_12px_36px_rgba(7,18,36,0.05)]">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#071224] via-[#0091F0] to-[#F4C542]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(560px circle at 100% 0%, rgba(0, 145, 240, 0.055), transparent 60%)',
              }}
            />
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 px-6 py-9 sm:px-10 sm:py-11 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-12">
              <div className="lg:col-span-7">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0052A8]">
                  Commercial Partnerships · Mumbai 2027
                </span>
                <h2 className="mt-2.5 font-display text-[26px] sm:text-[32px] lg:text-[36px] font-bold leading-[1.14] tracking-[-0.028em] text-[#071224]">
                  Put your solutions in front of{' '}
                  <span className="text-[#D49B00]">the cross-functional buying unit.</span>
                </h2>
                <p className="mt-3.5 max-w-[58ch] text-[15px] leading-[1.68] text-[#475569]">
                  Secure your enterprise presence for Mumbai 2027 (20–21 April 2027 · 2 Days) across Presenting, Powered by, Signature, Gold, Silver, Bronze, VIP Experiences, or Turnkey Exhibitor packages.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
                <AppLink
                  to="/sponsorship-enquiry"
                  className="group inline-flex h-11 sm:h-12 items-center gap-2 rounded-[4px] bg-[#F4C542] px-6 text-[14px] font-semibold text-[#071224] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
                >
                  <span>Enquire for Sponsorship</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </AppLink>
                <AppLink
                  to="/attend/sponsor"
                  className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-[4px] border border-[#CBD5E1] bg-white px-6 text-[14px] font-semibold text-[#071224] transition-colors hover:border-[#071224] hover:bg-[#F8FAFC]"
                >
                  <span>View Commercial Standards</span>
                </AppLink>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </>
);

/* ================= /partners — PARTNERS & SPONSORS HUB ================= */

export const PartnersPage: React.FC = () => (
  <div>
    <InnerHero
      eyebrow="Partners & Sponsors · Mumbai 2027"
      backgroundImage="/images/sponsors/Mumbai-partners-banner.jpg"
      backgroundPosition="center 17%"
      title={
        <>
          <span className="text-[#F4C542]">Partner</span> at World AI Show
        </>
      }
      description="Commercial partnerships are structured around stage thought leadership, standardized exhibition spaces, and curated closed-door CXO boardrooms."
      ctas={[
        { label: 'Enquire for Sponsorship', href: '/sponsorship-enquiry', variant: 'primary' },
        { label: 'Exhibition & Booth Footprints', href: '/exhibition', variant: 'secondary' },
      ]}
    />
    <SubNavBar items={PARTNERS_SUBNAV} />
    <PastSponsorsAndPartnersGrid />
    <PartnerShowcaseBand />
  </div>
);

/* ================= /exhibition — EXHIBITION & BOOTH FOOTPRINTS ================= */

export const ExhibitionPage: React.FC = () => (
  <div>
    <InnerHero
      eyebrow="Exhibition & Floorplan Specifications"
      backgroundImage="/images/sponsors/Mumbai-exhibition-banner.jpg"
      backgroundPosition="center 24%"
      title={
        <>
          Exhibition &amp;{' '}
          <span className="text-[#F4C542]">Standardized Footprints</span>
        </>
      }
      description="Commercial partnerships are structured around stage thought leadership, standardized 9 sqm and 12 sqm exhibition spaces, and curated closed-door CXO boardrooms."
      ctas={[
        { label: 'Enquire for Sponsorship', href: '/sponsorship-enquiry', variant: 'primary' },
        { label: 'View Commercial Standards', href: '/attend/sponsor', variant: 'secondary' },
      ]}
    />
    <SubNavBar items={PARTNERS_SUBNAV} />

    {/* Standardized Booth Footprints & Spaces — Light Corporate Grid */}
    <section className="border-b border-[#DCE4EE] bg-white py-14 sm:py-18 lg:py-20 text-[#071224]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <ScrollReveal y={24} className="mb-10 text-center">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0052A8]">
            Exhibition Floorplan Specifications
          </span>
          <h2 className="mt-2 type-h2 text-[#071224]">
            Standardized Booth{' '}
            <span className="text-[#D49B00]">Footprints &amp; Spaces</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[64ch] text-[15px] leading-relaxed text-[#475569]">
            360° Panorama Nodes: Main Plenary Stage · Exhibition Arena · VIP Boardroom Lounge.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXHIBITION_FOOTPRINTS.map((fp, idx) => (
            <ScrollReveal key={fp.title} y={24} delay={idx * 0.06}>
              <article className="flex h-full flex-col justify-between rounded-[10px] border border-[#DCE4EE] bg-[#F8FAFD] p-6 sm:p-7 shadow-[0_8px_24px_rgba(7,18,36,0.04)] transition-all hover:-translate-y-1 hover:border-[#F4C542] hover:bg-white hover:shadow-[0_16px_38px_rgba(7,18,36,0.08)]">
                <div>
                  <span className="inline-flex rounded-[4px] bg-[#F4C542] px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#071224]">
                    {fp.size}
                  </span>
                  <h3 className="mt-4 font-display text-[18.5px] font-bold leading-snug text-[#071224]">
                    {fp.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#475569]">
                    {fp.desc}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <PastSponsorsAndPartnersGrid />
    <PartnerShowcaseBand />
  </div>
);
