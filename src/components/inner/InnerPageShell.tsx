import React from 'react';
import { ArrowRight, Calendar, MapPin, Award } from 'lucide-react';
import { AppLink, useRouter } from '../../router/Router';
import { assetUrl } from '../../utils/assetUrl';
import { ScrollReveal } from '../ScrollReveal';
import {
  DataVortexTileBg,
  DigitalPulseRings,
  IsometricDataVortex,
  VortexElement,
} from '../BrandElements';
import { OFFICIAL_LINKS } from '../../data/siteData';
import type { InnerCardItem, SubNavTab } from '../../data/innerPagesData';

/* ================= SHARED SUB-NAVIGATION STRIP ================= */

export const SubNavBar: React.FC<{ items: SubNavTab[] }> = ({ items }) => {
  const { pathname } = useRouter();

  return (
    <div className="sticky top-[52px] sm:top-14 xl:top-[60px] 2xl:top-16 z-30 border-b border-[#CCE1F1] bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <nav aria-label="Section sub-navigation" className="-mb-px flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5 no-scrollbar">
          {items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <AppLink
                key={item.href}
                to={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap rounded-[4px] px-3.5 sm:px-4 py-2 text-[12.5px] sm:text-[13px] font-semibold tracking-[0.02em] transition-all ${
                  isActive
                    ? 'bg-[#0069B8] text-white shadow-xs'
                    : 'text-[#334A63] hover:bg-[#E5F0F8] hover:text-[#08121E]'
                }`}
              >
                {item.label}
              </AppLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

/* ================= CINEMATIC EDITORIAL INNER HERO ================= */

interface HeroCta {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary';
}

interface InnerHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  backgroundImage: string;
  backgroundPosition?: string;
  backgroundSize?: 'cover' | 'contain';
  flipBackground?: boolean;
  ctas?: HeroCta[];
  children?: React.ReactNode;
  compact?: boolean;
}

export const InnerHero: React.FC<InnerHeroProps> = ({
  eyebrow,
  title,
  description,
  backgroundImage,
  backgroundPosition = 'center 28%',
  backgroundSize = 'cover',
  flipBackground = false,
  ctas,
  children,
  compact = false,
}) => {
  const isContain = backgroundSize === 'contain';

  return (
    <section
      className={`relative mt-[60px] sm:mt-16 xl:mt-[68px] 2xl:mt-[72px] flex items-center overflow-hidden ${
        isContain ? 'bg-[#002A4A]' : 'bg-[#08121E]'
      } ${
        compact
          ? 'min-h-[340px] sm:min-h-[400px] py-8 sm:py-10'
          : 'min-h-[360px] sm:min-h-[400px] py-8 sm:py-10'
      }`}
    >
      {/* Full-Bleed Background Photo + Directional Midnight Core Readability Scrim + Sovereign/Teal Spotlight */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className={`absolute inset-0 bg-no-repeat ${
            isContain ? 'bg-contain' : 'bg-cover'
          } ${flipBackground ? '-scale-x-100' : ''}`}
          style={{
            backgroundImage: `url("${assetUrl(backgroundImage)}")`,
            backgroundPosition,
          }}
        />
        <div className="absolute inset-0 bg-[#002A4A]/24 mix-blend-multiply" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(94deg, rgba(8, 18, 30, 0.90) 0%, rgba(8, 18, 30, 0.74) 44%, rgba(0, 42, 74, 0.28) 76%, rgba(8, 18, 30, 0.16) 100%), linear-gradient(180deg, rgba(8, 18, 30, 0.36) 0%, rgba(8, 18, 30, 0.05) 28%, rgba(8, 18, 30, 0.08) 72%, rgba(8, 18, 30, 0.52) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(640px circle at 78% 36%, rgba(0, 158, 173, 0.16), rgba(0, 105, 184, 0.14) 46%, transparent 74%)',
          }}
        />
        <div className="brand-micro-texture-dark absolute inset-0 opacity-30" />
        <VortexElement
          theme="dark"
          className="hidden md:block absolute -right-28 top-1/2 w-[420px] lg:w-[500px] -translate-y-1/2 opacity-[0.16]"
          style={{
            WebkitMaskImage:
              'linear-gradient(95deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,1) 100%)',
            maskImage:
              'linear-gradient(95deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,1) 100%)',
          }}
        />
        <div className="hero-cinema-grain absolute inset-0" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[780px]">
          {eyebrow && (
            <div className="mb-3 inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#009EAD]" aria-hidden="true" />
              <span className="font-sans text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.16em] text-[#33B1BD]">
                {eyebrow}
              </span>
            </div>
          )}

          <h1 className="font-display text-[28px] sm:text-[38px] lg:text-[48px] font-bold leading-[1.12] tracking-[-0.028em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
            {title}
          </h1>

          {description && (
            <p className="mt-3.5 max-w-[64ch] text-[14.5px] sm:text-[16px] leading-[1.6] text-[#CCE1F1]">
              {description}
            </p>
          )}

          {ctas && ctas.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:gap-4">
              {ctas.map((cta) =>
                cta.variant === 'secondary' ? (
                  <AppLink
                    key={cta.label}
                    to={cta.href}
                    className="group inline-flex h-11 items-center gap-2 rounded-[4px] border border-[#66A5D4]/45 bg-[#002A4A]/50 px-6 text-[14px] font-semibold text-white backdrop-blur-sm transition-all hover:border-[#33B1BD] hover:text-[#33B1BD] active:scale-[0.98]"
                  >
                    <span>{cta.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </AppLink>
                ) : (
                  <AppLink
                    key={cta.label}
                    to={cta.href}
                    className="group inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#F15928] px-6 text-[14px] font-semibold text-white shadow-[0_12px_32px_rgba(241,89,40,0.32)] transition-all hover:bg-[#C14720] active:scale-[0.98]"
                  >
                    <span>{cta.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </AppLink>
                )
              )}
            </div>
          )}

          {children}
        </div>
      </div>

      {/* Sovereign Blue -> Signal Teal hairline bottom accent */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#0069B8] via-[#009EAD]/65 to-transparent" />
    </section>
  );
};

/* ================= SPLIT EDITORIAL SECTION ================= */

interface InnerSplitSectionProps {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  children: React.ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
  theme?: 'white' | 'offwhite' | 'dark';
}

export const InnerSplitSection: React.FC<InnerSplitSectionProps> = ({
  id,
  eyebrow,
  title,
  children,
  ctaLabel,
  ctaHref,
  imageSrc,
  imageAlt,
  reverse = false,
  theme = 'white',
}) => {
  const isDark = theme === 'dark';
  const bgClass =
    theme === 'dark'
      ? 'border-t border-[#0069B8]/35 bg-[#08121E] text-white'
      : theme === 'offwhite'
        ? 'border-t border-[#CCE1F1] bg-[#F7F9FC] text-[#08121E]'
        : 'border-t border-[#CCE1F1] bg-white text-[#08121E]';

  return (
    <section id={id} className={`relative overflow-hidden py-10 sm:py-12 lg:py-14 ${bgClass}`}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Copy Column */}
          <ScrollReveal y={26} className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
            {eyebrow && (
              <span
                className={`mb-3 inline-block font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] ${
                  isDark ? 'text-[#33B1BD]' : 'text-[#0069B8]'
                }`}
              >
                {eyebrow}
              </span>
            )}
            <h2 className={`type-h2 ${isDark ? 'text-white' : 'text-[#08121E]'}`}>{title}</h2>
            <div
              className={`mt-5 space-y-4 text-[15.5px] leading-[1.72] ${
                isDark ? 'text-[#CCE1F1]' : 'text-[#334A63]'
              }`}
            >
              {children}
            </div>
            {ctaLabel && ctaHref && (
              <div className="mt-8">
                <AppLink
                  to={ctaHref}
                  className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#0069B8] px-7 text-[14.5px] font-semibold text-white shadow-[0_10px_28px_rgba(0,105,184,0.24)] transition-all hover:bg-[#005493] active:scale-[0.98]"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </AppLink>
              </div>
            )}
          </ScrollReveal>

          {/* Photography Column */}
          <ScrollReveal
            y={30}
            delay={0.08}
            className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}
          >
            <div
              className={`group relative overflow-hidden rounded-[10px] border shadow-[0_24px_60px_rgba(8,18,30,0.16)] ${
                isDark ? 'border-[#009EAD]/30 bg-[#08121E]' : 'border-[#CCE1F1] bg-[#08121E]'
              }`}
            >
              <img
                src={assetUrl(imageSrc)}
                alt={imageAlt}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="h-[3px] w-full bg-gradient-to-r from-[#0069B8] to-[#009EAD]" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

/* ================= NUMBERED FEATURE / BENEFIT GRID ================= */

interface NumberedFeatureGridProps {
  id?: string;
  heading?: React.ReactNode;
  subheading?: string;
  items: InnerCardItem[];
  columns?: 3 | 4;
  theme?: 'white' | 'offwhite' | 'ice' | 'dark';
}

export const NumberedFeatureGrid: React.FC<NumberedFeatureGridProps> = ({
  id,
  heading,
  subheading,
  items,
  columns = 4,
  theme = 'offwhite',
}) => {
  const isDark = theme === 'dark';
  const bgClass =
    theme === 'dark'
      ? 'border-t border-[#0069B8]/35 bg-[#08121E] text-white'
      : theme === 'ice'
        ? 'border-t border-[#CCE1F1] bg-[#E5F0F8] text-[#08121E]'
        : theme === 'white'
          ? 'border-t border-[#CCE1F1] bg-white text-[#08121E]'
          : 'border-t border-[#CCE1F1] bg-[#F7F9FC] text-[#08121E]';

  const gridCols =
    columns === 3
      ? 'grid-cols-1 md:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section id={id} className={`relative overflow-hidden py-10 sm:py-12 lg:py-14 ${bgClass}`}>
      {theme === 'offwhite' && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <DataVortexTileBg theme="light" className="opacity-[0.08]" />
          <IsometricDataVortex
            theme="light"
            className="hidden sm:block absolute -right-14 -top-10 w-[400px] lg:w-[480px] opacity-[0.14]"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {(heading || subheading) && (
          <ScrollReveal y={24} className="mb-12 text-center">
            {heading && (
              <h2 className={`type-h2 ${isDark ? 'text-white' : 'text-[#08121E]'}`}>{heading}</h2>
            )}
            {subheading && (
              <p
                className={`mx-auto mt-3 max-w-[60ch] text-[15.5px] leading-relaxed ${
                  isDark ? 'text-[#CCE1F1]' : 'text-[#334A63]'
                }`}
              >
                {subheading}
              </p>
            )}
          </ScrollReveal>
        )}

        <div className={`grid gap-5 ${gridCols}`}>
          {items.map((item, idx) => (
            <ScrollReveal key={item.title} y={24} delay={(idx % 4) * 0.05}>
              <article
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[8px] border p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? 'border-[#0069B8]/40 bg-[#002A4A]/50 text-white hover:border-[#009EAD] hover:shadow-[0_20px_48px_rgba(0,0,0,0.45)]'
                    : 'border-[#CCE1F1] bg-white text-[#08121E] shadow-[0_8px_28px_rgba(8,18,30,0.04)] hover:border-[#0069B8] hover:shadow-[0_18px_42px_rgba(0,105,184,0.1)]'
                }`}
              >
                <div>
                  <div
                    className={`mb-6 flex h-11 w-11 items-center justify-center rounded-[5px] border transition-colors ${
                      isDark
                        ? 'border-[#009EAD]/45 bg-[#009EAD]/18 group-hover:bg-[#009EAD]'
                        : 'border-[#CCE1F1] bg-[#E5F0F8] group-hover:border-[#0069B8] group-hover:bg-[#0069B8]'
                    }`}
                  >
                    {item.icon ? (
                      <img
                        src={assetUrl(item.icon)}
                        alt=""
                        loading="lazy"
                        className={`h-5 w-5 object-contain brightness-0 transition-all ${
                          isDark
                            ? 'invert opacity-95'
                            : 'opacity-80 group-hover:invert group-hover:opacity-100'
                        }`}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${
                          isDark
                            ? 'bg-[#33B1BD] group-hover:bg-white'
                            : 'bg-[#0069B8] group-hover:bg-white'
                        }`}
                      />
                    )}
                  </div>

                  <h3
                    className={`font-display text-[18px] font-bold leading-snug tracking-[-0.015em] ${
                      isDark ? 'text-white' : 'text-[#08121E]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[14px] leading-[1.65] ${
                      isDark ? 'text-[#CCE1F1]' : 'text-[#334A63]'
                    }`}
                  >
                    {item.text}
                  </p>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0069B8] to-[#009EAD] transition-transform duration-300 group-hover:scale-x-100" />
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ================= EXECUTIVE CLOSING CTA BAND ================= */

interface InnerClosingCtaProps {
  heading?: React.ReactNode;
  description?: string;
  seriesLabel?: string;
}

export const InnerClosingCta: React.FC<InnerClosingCtaProps> = ({
  heading = (
    <>
      Be in the room where{' '}
      <span className="text-[#0069B8]">the operating model gets decided.</span>
    </>
  ),
  description = 'Apply for a Delegate Pass (by qualification), enquire about commercial sponsorship, or apply to join the enterprise speakers.',
  seriesLabel = 'Organised by Trescon',
}) => {
  return (
    <section className="relative overflow-hidden border-t border-[#CCE1F1] bg-[#F7F9FC] py-9 sm:py-11 lg:py-12 text-[#08121E]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <ScrollReveal y={24}>
          <div className="relative overflow-hidden rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_36px_rgba(8,18,30,0.05)]">
            {/* Brand Book Sovereign Blue -> Signal Teal -> Pulse Orange Accent Line */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0069B8] via-[#009EAD] to-[#F15928]"
              aria-hidden="true"
            />
            <DigitalPulseRings
              theme="light"
              className="hidden md:block absolute -right-24 -top-24 w-[280px] opacity-[0.14]"
            />
            {/* Subtle Atmospheric Daylight Wash */}
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(560px circle at 100% 0%, rgba(0, 105, 184, 0.06), transparent 60%)',
              }}
            />

            {/* Main Asymmetric Editorial Row */}
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 px-6 py-9 sm:px-10 sm:py-11 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-12">
              <div className="lg:col-span-7">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0069B8]">
                  Mumbai 2027 · Executive Access
                </span>
                <h2 className="mt-2.5 font-display text-[26px] sm:text-[32px] lg:text-[36px] font-bold leading-[1.16] tracking-[-0.025em] text-[#08121E]">
                  {heading}
                </h2>
                {description && (
                  <p className="mt-3.5 max-w-[58ch] text-[15px] leading-[1.68] text-[#334A63]">
                    {description}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
                <AppLink
                  to={OFFICIAL_LINKS.delegate}
                  className="group inline-flex h-11 sm:h-12 items-center gap-2 rounded-[4px] bg-[#F15928] px-6 text-[14px] font-semibold text-white transition-all hover:bg-[#C14720] active:scale-[0.98]"
                >
                  <span>Book Tickets</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </AppLink>
                <AppLink
                  to="/sponsorship-enquiry"
                  className="group inline-flex h-11 sm:h-12 items-center gap-2 rounded-[4px] border border-[#0069B8] bg-white px-6 text-[14px] font-semibold text-[#0069B8] transition-all hover:bg-[#E5F0F8] active:scale-[0.98]"
                >
                  <span>Enquire for Sponsorship</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </AppLink>
              </div>
            </div>

            {/* Clean Light Corporate Metadata Strip */}
            <dl className="relative z-10 grid grid-cols-1 gap-5 border-t border-[#CCE1F1] bg-[#F2F7FB] px-6 py-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#CCE1F1] sm:px-10 lg:px-12">
              <div className="flex items-center gap-3.5 sm:pr-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#CCE1F1] bg-[#E5F0F8] text-[#0069B8]">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#475D75]">
                    Dates
                  </dt>
                  <dd className="mt-0.5 font-display text-[14.5px] font-bold text-[#08121E] tabular-nums">
                    20–21 April 2027 · 2 Days
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-3.5 sm:px-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#CCE1F1] bg-[#E5F0F8] text-[#0069B8]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#475D75]">
                    Location
                  </dt>
                  <dd className="mt-0.5 font-display text-[14.5px] font-bold text-[#08121E]">
                    Mumbai, India
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-3.5 sm:pl-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#CCE1F1] bg-[#E5F0F8] text-[#0069B8]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#475D75]">
                    Series
                  </dt>
                  <dd className="mt-0.5 font-display text-[14.5px] font-bold text-[#08121E]">
                    {seriesLabel}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
