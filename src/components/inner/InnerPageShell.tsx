import React from 'react';
import { ArrowRight, Calendar, MapPin, Award } from 'lucide-react';
import { AppLink, useRouter } from '../../router/Router';
import { assetUrl } from '../../utils/assetUrl';
import { ScrollReveal } from '../ScrollReveal';
import { AnimatedVortex } from '../AnimatedVortex';
import type { InnerCardItem, SubNavTab } from '../../data/innerPagesData';

/* ================= SHARED SUB-NAVIGATION STRIP ================= */

export const SubNavBar: React.FC<{ items: SubNavTab[] }> = ({ items }) => {
  const { pathname } = useRouter();

  return (
    <div className="sticky top-[52px] sm:top-14 xl:top-[60px] 2xl:top-16 z-30 border-b border-[#DCE4EE] bg-white/95 backdrop-blur-md">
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
                    ? 'bg-[#071224] text-[#F4C542] shadow-xs'
                    : 'text-[#3D4F69] hover:bg-[#F2F6FC] hover:text-[#071224]'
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
  backgroundPosition = 'right center',
  flipBackground = false,
  ctas,
  children,
  compact = false,
}) => {
  return (
    <section
      className={`relative flex items-end overflow-hidden bg-[#060A12] pt-[124px] sm:pt-[144px] lg:pt-[160px] ${
        compact
          ? 'min-h-[380px] sm:min-h-[430px] pb-14 sm:pb-16'
          : 'min-h-[480px] sm:min-h-[540px] lg:min-h-[590px] pb-16 sm:pb-20 lg:pb-24'
      }`}
    >
      {/* Background Photo + Directional Readability Scrim + Gold Spotlight */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className={`absolute inset-0 bg-cover bg-no-repeat ${flipBackground ? '-scale-x-100' : ''}`}
          style={{
            backgroundImage: `url("${assetUrl(backgroundImage)}")`,
            backgroundPosition,
          }}
        />
        <div className="absolute inset-0 bg-[#0A1931]/24 mix-blend-multiply" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(3, 8, 20, 0.94) 0%, rgba(3, 8, 20, 0.78) 46%, rgba(3, 8, 20, 0.28) 100%), linear-gradient(180deg, rgba(3, 8, 20, 0.62) 0%, rgba(3, 8, 20, 0.14) 36%, rgba(3, 8, 20, 0.88) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(640px circle at 78% 36%, rgba(244, 197, 66, 0.12), rgba(0, 105, 184, 0.10) 46%, transparent 74%)',
          }}
        />
        <div className="hero-cinema-grain absolute inset-0" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[860px]">
          {eyebrow && (
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#F4C542]" aria-hidden="true" />
              <span className="font-sans text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.16em] text-[#F4C542]">
                {eyebrow}
              </span>
            </div>
          )}

          <h1 className="font-display text-[32px] sm:text-[46px] lg:text-[58px] font-bold leading-[1.08] tracking-[-0.03em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
            {title}
          </h1>

          {description && (
            <p className="mt-5 max-w-[66ch] text-[15.5px] sm:text-[17.5px] leading-[1.68] text-[#D4DCE8]">
              {description}
            </p>
          )}

          {ctas && ctas.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              {ctas.map((cta) =>
                cta.variant === 'secondary' ? (
                  <AppLink
                    key={cta.label}
                    to={cta.href}
                    className="group inline-flex h-12 items-center gap-2 rounded-[4px] border border-white/28 bg-white/[0.06] px-6 text-[14.5px] font-semibold text-white backdrop-blur-sm transition-all hover:border-[#F4C542] hover:text-[#F4C542] active:scale-[0.98]"
                  >
                    <span>{cta.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </AppLink>
                ) : (
                  <AppLink
                    key={cta.label}
                    to={cta.href}
                    className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#F4C542] px-7 text-[14.5px] font-semibold text-[#060A12] shadow-[0_12px_32px_rgba(244,197,66,0.28)] transition-all hover:bg-[#FAD364] active:scale-[0.98]"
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

      {/* Gold hairline bottom accent */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#F4C542]/70 via-[#F4C542]/20 to-transparent" />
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
      ? 'border-t border-white/10 bg-[#0B101B] text-white'
      : theme === 'offwhite'
        ? 'border-t border-[#E2E8F0] bg-[#F7F8FA] text-[#071224]'
        : 'border-t border-[#E2E8F0] bg-white text-[#071224]';

  return (
    <section id={id} className={`relative overflow-hidden py-16 sm:py-20 lg:py-24 ${bgClass}`}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Copy Column */}
          <ScrollReveal y={26} className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
            {eyebrow && (
              <span
                className={`mb-3 inline-block font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] ${
                  isDark ? 'text-[#F4C542]' : 'text-[#0052A8]'
                }`}
              >
                {eyebrow}
              </span>
            )}
            <h2 className={`type-h2 ${isDark ? 'text-white' : 'text-[#071224]'}`}>{title}</h2>
            <div
              className={`mt-5 space-y-4 text-[15.5px] leading-[1.72] ${
                isDark ? 'text-[#C2D0E3]' : 'text-[#3D4F69]'
              }`}
            >
              {children}
            </div>
            {ctaLabel && ctaHref && (
              <div className="mt-8">
                <AppLink
                  to={ctaHref}
                  className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#F4C542] px-7 text-[14.5px] font-semibold text-[#071224] shadow-[0_10px_28px_rgba(244,197,66,0.24)] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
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
              className={`group relative overflow-hidden rounded-[10px] border shadow-[0_24px_60px_rgba(7,18,36,0.16)] ${
                isDark ? 'border-white/14 bg-[#030814]' : 'border-[#DCE4EE] bg-[#071224]'
              }`}
            >
              <img
                src={assetUrl(imageSrc)}
                alt={imageAlt}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="h-[3px] w-full bg-[#F4C542]" />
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
      ? 'border-t border-white/10 bg-[#061D4A] text-white'
      : theme === 'ice'
        ? 'border-t border-[#D2EAFC] bg-[#EBF6FE] text-[#071224]'
        : theme === 'white'
          ? 'border-t border-[#E2E8F0] bg-white text-[#071224]'
          : 'border-t border-[#E2E8F0] bg-[#F7F8FA] text-[#071224]';

  const gridCols =
    columns === 3
      ? 'grid-cols-1 md:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section id={id} className={`relative overflow-hidden py-16 sm:py-20 lg:py-24 ${bgClass}`}>
      {theme === 'offwhite' && (
        <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden" aria-hidden="true">
          <AnimatedVortex
            theme="light"
            className="ml-auto w-[76%] sm:w-[60%] max-w-[820px] translate-x-[8%] -translate-y-[8%]"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {(heading || subheading) && (
          <ScrollReveal y={24} className="mb-12 text-center">
            {heading && (
              <h2 className={`type-h2 ${isDark ? 'text-white' : 'text-[#071224]'}`}>{heading}</h2>
            )}
            {subheading && (
              <p
                className={`mx-auto mt-3 max-w-[60ch] text-[15.5px] leading-relaxed ${
                  isDark ? 'text-[#CDE1FA]' : 'text-[#475569]'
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
                    ? 'border-white/14 bg-[#030814]/75 text-white hover:border-[#F4C542]/65 hover:shadow-[0_20px_48px_rgba(0,0,0,0.45)]'
                    : 'border-[#DCE4EE] bg-white text-[#071224] shadow-[0_8px_28px_rgba(7,18,36,0.04)] hover:border-[#F4C542] hover:shadow-[0_18px_42px_rgba(7,18,36,0.09)]'
                }`}
              >
                <div>
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-[5px] border transition-colors ${
                        isDark
                          ? 'border-[#F4C542]/40 bg-[#F4C542]/14 group-hover:bg-[#F4C542]'
                          : 'border-[#0B1933] bg-[#0B1933] group-hover:border-[#F4C542] group-hover:bg-[#F4C542]'
                      }`}
                    >
                      {item.icon ? (
                        <img
                          src={assetUrl(item.icon)}
                          alt=""
                          loading="lazy"
                          className="h-5 w-5 object-contain brightness-0 invert opacity-95 transition-all group-hover:invert-0 group-hover:opacity-100"
                        />
                      ) : (
                        <span className="font-display text-xs font-bold text-[#F4C542] group-hover:text-[#071224]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      )}
                    </div>

                    <span
                      className={`inline-flex h-6 items-center rounded-[3px] px-2 font-display text-[11px] font-bold tracking-[0.08em] tabular-nums ${
                        isDark
                          ? 'bg-white/10 text-[#F4C542]'
                          : 'bg-[#F2F6FC] text-[#0052A8] group-hover:bg-[#F4C542] group-hover:text-[#071224]'
                      } transition-colors`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-[18px] font-bold leading-snug tracking-[-0.015em] ${
                      isDark ? 'text-white' : 'text-[#071224]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[14px] leading-[1.65] ${
                      isDark ? 'text-[#B8CAE0]' : 'text-[#475569]'
                    }`}
                  >
                    {item.text}
                  </p>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#F4C542] transition-transform duration-300 group-hover:scale-x-100" />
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
      <span className="text-[#F4C542]">the operating model gets decided.</span>
    </>
  ),
  description = 'Apply for a Delegate Pass (by invitation and qualification), enquire about commercial sponsorship, or apply to join the enterprise speakers.',
  seriesLabel = 'Organised by Trescon',
}) => {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#0B101B] py-16 sm:py-20 lg:py-24 text-white">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <ScrollReveal y={28}>
          <div className="relative overflow-hidden rounded-[12px] border border-[#F4C542]/35 bg-gradient-to-br from-[#0F2142] via-[#071329] to-[#030814] px-6 py-12 sm:px-12 sm:py-16 text-center shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F4C542] to-transparent"
              aria-hidden="true"
            />
            <div className="relative z-10 mx-auto max-w-[780px]">
              <h2 className="type-h2 text-white">{heading}</h2>
              {description && (
                <p className="mx-auto mt-4 max-w-[60ch] text-[15.5px] leading-[1.68] text-[#C2D0E3]">
                  {description}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <AppLink
                  to="/attend/delegate"
                  className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#F4C542] px-7 text-[14.5px] font-semibold text-[#060A12] shadow-[0_12px_32px_rgba(244,197,66,0.28)] transition-all hover:bg-[#FAD364] active:scale-[0.98]"
                >
                  <span>Book Tickets</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </AppLink>
                <AppLink
                  to="/sponsorship-enquiry"
                  className="group inline-flex h-12 items-center gap-2 rounded-[4px] border border-white/26 bg-white/[0.05] px-7 text-[14.5px] font-semibold text-white transition-all hover:border-[#F4C542] hover:text-[#F4C542] active:scale-[0.98]"
                >
                  <span>Enquire for Sponsorship</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </AppLink>
              </div>
            </div>

            {/* Event Meta Footer Strip */}
            <dl className="relative z-10 mx-auto mt-12 grid max-w-[820px] grid-cols-1 gap-6 border-t border-white/12 pt-8 sm:grid-cols-3">
              <div className="flex flex-col items-center">
                <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9FB0C9]">
                  <Calendar className="h-3.5 w-3.5 text-[#F4C542]" aria-hidden="true" />
                  <span>Dates</span>
                </dt>
                <dd className="mt-1.5 font-display text-[16px] font-bold text-white">
                  20–21 April 2027 · 2 Days
                </dd>
              </div>
              <div className="flex flex-col items-center sm:border-l sm:border-white/12">
                <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9FB0C9]">
                  <MapPin className="h-3.5 w-3.5 text-[#F4C542]" aria-hidden="true" />
                  <span>Location</span>
                </dt>
                <dd className="mt-1.5 font-display text-[16px] font-bold text-white">
                  Mumbai, India
                </dd>
              </div>
              <div className="flex flex-col items-center sm:border-l sm:border-white/12">
                <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9FB0C9]">
                  <Award className="h-3.5 w-3.5 text-[#F4C542]" aria-hidden="true" />
                  <span>Series</span>
                </dt>
                <dd className="mt-1.5 font-display text-[16px] font-bold text-white">
                  {seriesLabel}
                </dd>
              </div>
            </dl>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
