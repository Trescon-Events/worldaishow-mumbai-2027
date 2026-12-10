import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  GOVERNMENTS_AND_ASSOCIATIONS,
  OFFICIAL_LINKS,
  PAST_SPONSORS,
  TESTIMONIALS,
} from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';
import { SmartImage } from './SmartImage';
import { ScrollReveal } from './ScrollReveal';
import { DigitalPulseRings, IsometricDataVortex, VortexExtended } from './BrandElements';

const LOGO_WALL_AUTO_MS = 7000;
const SLOW_GLIDE_EASE: [number, number, number, number] = [0.25, 0.85, 0.3, 1];

const PARTNER_MONOGRAMS: Record<string, string> = {
  microsoft: 'MS',
  cloudflare: 'CF',
  sap: 'SAP',
  ddn: 'DDN',
};

// Optical weight normalization so wide/light lockups and heavy solid marks sit cleanly (larger on mobile < sm, refined on desktop sm+)
const SPONSOR_OPTICAL_SCALE: Record<string, string> = {
  'Dell Technologies & Intel':
    'scale-[0.88] sm:scale-[0.84] contrast-[1.06] group-hover:scale-[0.92] sm:group-hover:scale-[0.88]',
  SAP: 'scale-[1.44] sm:scale-[1.08] contrast-[1.08] group-hover:scale-[1.48] sm:group-hover:scale-[1.13]',
  UiPath: 'scale-[1.38] sm:scale-[1.02] contrast-[1.08] group-hover:scale-[1.42] sm:group-hover:scale-[1.07]',
  'Happiest Minds': 'scale-[1.34] sm:scale-[1.00] contrast-[1.08] group-hover:scale-[1.38] sm:group-hover:scale-[1.05]',
  'Hewlett Packard Enterprise': 'scale-[1.34] sm:scale-[0.98] contrast-[1.08] group-hover:scale-[1.38] sm:group-hover:scale-[1.03]',
  'Google Cloud': 'scale-[1.26] sm:scale-[0.98] contrast-[1.08] group-hover:scale-[1.30] sm:group-hover:scale-[1.03]',
  Snowflake: 'scale-[1.26] sm:scale-[0.98] contrast-[1.08] group-hover:scale-[1.30] sm:group-hover:scale-[1.03]',
  'Automation Anywhere': 'scale-[1.26] sm:scale-[0.98] contrast-[1.08] group-hover:scale-[1.30] sm:group-hover:scale-[1.03]',
  eClerx: 'scale-[1.20] sm:scale-[0.98] contrast-[1.08] group-hover:scale-[1.24] sm:group-hover:scale-[1.03]',
  KPMG: 'scale-[1.30] sm:scale-[0.96] contrast-[1.06] group-hover:scale-[1.34] sm:group-hover:scale-[1.01]',
  Oracle: 'scale-[1.30] sm:scale-[0.96] contrast-[1.06] group-hover:scale-[1.34] sm:group-hover:scale-[1.01]',
  Searce: 'scale-[1.30] sm:scale-[0.96] contrast-[1.06] group-hover:scale-[1.34] sm:group-hover:scale-[1.01]',
  'Vernacular.ai': 'scale-[1.12] sm:scale-[0.96] contrast-[1.06] group-hover:scale-[1.16] sm:group-hover:scale-[1.01]',
  Denodo: 'scale-[1.30] sm:scale-[0.96] contrast-[1.06] group-hover:scale-[1.34] sm:group-hover:scale-[1.01]',
  Cisco: 'scale-[1.26] sm:scale-[0.92] contrast-[1.06] group-hover:scale-[1.30] sm:group-hover:scale-[0.97]',
  HCLTech: 'scale-[0.92] sm:scale-[0.86] contrast-[1.06] group-hover:scale-[0.96] sm:group-hover:scale-[0.91]',
};

export const TestimonialsSection: React.FC = () => {
  const [logoWallTab, setLogoWallTab] = useState<'sponsors' | 'governments'>('sponsors');
  const [isLogoWallHovered, setIsLogoWallHovered] = useState(false);
  const [isLogoWallFocused, setIsLogoWallFocused] = useState(false);
  const [isLogoWallInView, setIsLogoWallInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [shouldLoadSponsorsVideo, setShouldLoadSponsorsVideo] = useState(false);
  const [shouldLoadPartnerVideo, setShouldLoadPartnerVideo] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const logoWallRef = useRef<HTMLDivElement>(null);
  const sponsorsSectionRef = useRef<HTMLDivElement>(null);
  const sponsorsBgVideoRef = useRef<HTMLVideoElement>(null);
  const partnerVideoSectionRef = useRef<HTMLDivElement>(null);
  const partnerBgVideoRef = useRef<HTMLVideoElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const total = TESTIMONIALS.length;

  const isLogoWallAutoActive =
    !shouldReduceMotion && isLogoWallInView && !isLogoWallHovered && !isLogoWallFocused;

  // Track viewport visibility so bottom-to-top logo auto-slides run cleanly while visible
  useEffect(() => {
    const el = logoWallRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsLogoWallInView(entry.isIntersecting),
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Lazy-load & auto-play/pause the Past Series Sponsors AI data-stream video when near viewport
  useEffect(() => {
    const container = sponsorsSectionRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = sponsorsBgVideoRef.current;
        if (entry.isIntersecting) {
          setShouldLoadSponsorsVideo(true);
          if (video) {
            video.muted = true;
            video.defaultMuted = true;
            video.play().catch(() => {});
          }
        } else if (video) {
          video.pause();
        }
      },
      { threshold: 0.01, rootMargin: '350px 0px' }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Lazy-load & auto-play/pause the "What our partners say" conference background video when near viewport
  useEffect(() => {
    const container = partnerVideoSectionRef.current;
    if (!container || shouldReduceMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = partnerBgVideoRef.current;
        if (entry.isIntersecting) {
          setShouldLoadPartnerVideo(true);
          if (video) {
            video.muted = true;
            video.play().catch(() => {});
          }
        } else if (video) {
          video.pause();
        }
      },
      { threshold: 0.01, rootMargin: '350px 0px' }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  // Preload Governments & Bodies logos once near viewport so first upward slide is instant
  useEffect(() => {
    if (!isLogoWallInView) return;
    GOVERNMENTS_AND_ASSOCIATIONS.forEach((partner) => {
      const img = new Image();
      img.src = assetUrl(partner.image);
    });
  }, [isLogoWallInView]);

  // Auto-slide logo wall smoothly bottom-to-top between Sponsors & Partners and Governments & Bodies
  useEffect(() => {
    if (!isLogoWallAutoActive) return;
    const timer = window.setInterval(() => {
      setLogoWallTab((prev) => (prev === 'sponsors' ? 'governments' : 'sponsors'));
    }, LOGO_WALL_AUTO_MS);
    return () => window.clearInterval(timer);
  }, [isLogoWallAutoActive, logoWallTab]);

  const handleStep = useCallback(
    (direction: 'prev' | 'next') => {
      setActiveIndex((prev) =>
        direction === 'next' ? (prev + 1) % total : (prev - 1 + total) % total
      );
    },
    [total]
  );

  // Gentle auto-advance every 5.5s (pauses automatically on hover or reduced motion)
  useEffect(() => {
    if (isHovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      handleStep('next');
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isHovered, shouldReduceMotion, handleStep]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 45) {
      handleStep(dx < 0 ? 'next' : 'prev');
    }
  };

  const getSlot = (idx: number): 'center' | 'right' | 'left' | 'back' => {
    const offset = (idx - activeIndex + total) % total;
    if (offset === 0) return 'center';
    if (offset === 1) return 'right';
    if (offset === total - 1) return 'left';
    return 'back';
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-t border-[#0069B8]/40 bg-[#08121E]"
    >
      {/* ================= PART 1: AUTO-SLIDING TABBED LOGO WALL ================= */}
      <div ref={sponsorsSectionRef} className="relative overflow-hidden">
        {/* Sovereign Blue & Signal Teal Graded AI Data Stream Video Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <video
            key="past-sponsors-ai-stream"
            ref={sponsorsBgVideoRef}
            autoPlay={shouldLoadSponsorsVideo}
            loop
            muted
            playsInline
            preload={shouldLoadSponsorsVideo ? 'auto' : 'none'}
            poster={assetUrl('/images/sponsors/past-sponsors-ai-bg.jpg')}
            onCanPlay={(e) => {
              const v = e.currentTarget;
              v.muted = true;
              v.play().catch(() => {});
            }}
            className="h-full w-full object-cover object-center"
          >
            {shouldLoadSponsorsVideo && (
              <source src={assetUrl('/videos/past-sponsors-ai-stream.mp4')} type="video/mp4" />
            )}
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#08121E]/68 via-[#002A4A]/48 to-[#08121E]/78" />
          <div className="brand-micro-texture-dark absolute inset-0 opacity-40" />
          <VortexExtended
            theme="dark"
            className="hidden md:block absolute -right-[8%] -top-10 w-[86%] max-w-[1280px] opacity-[0.18]"
            style={{
              WebkitMaskImage:
                'linear-gradient(120deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.75) 58%, rgba(0,0,0,1) 100%)',
              maskImage:
                'linear-gradient(120deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.75) 58%, rgba(0,0,0,1) 100%)',
            }}
          />
          <DigitalPulseRings
            theme="dark"
            className="hidden lg:block absolute -left-24 -bottom-24 w-[360px] opacity-[0.15]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-10 sm:pt-12 lg:pt-14 pb-9 sm:pb-11 lg:pb-12">
          {/* Section Heading for Past Series Sponsors & Partners */}
          <ScrollReveal y={24} className="mb-8 sm:mb-9 text-center">
            <h2 className="type-h2 text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
              Past Series{' '}
              <span className="text-[#33B1BD]">Sponsors &amp; Partners</span>
            </h2>
            <p className="mx-auto mt-3 max-w-[54ch] text-[15.5px] leading-relaxed text-[#CCE1F1]">
              Global enterprise technology leaders and public sector institutions
            </p>
          </ScrollReveal>

          {/* ================= PART 1: AUTO-SLIDING TABBED LOGO WALL ================= */}
          <ScrollReveal
            y={32}
            scale={0.985}
            duration={0.65}
            className="rounded-[10px] border border-[#009EAD]/30 bg-white p-1.5 sm:p-6 shadow-[0_24px_64px_rgba(8,18,30,0.52)]"
          >
            <div
              ref={logoWallRef}
              onMouseEnter={() => setIsLogoWallHovered(true)}
              onMouseLeave={() => setIsLogoWallHovered(false)}
              onFocus={() => setIsLogoWallFocused(true)}
              onBlur={() => setIsLogoWallFocused(false)}
            >
              <div className="mb-5 flex justify-center">
                <div
                  role="tablist"
                  aria-label="Past series sponsors, partners, and governments"
                  className="inline-flex max-w-full rounded-[6px] border border-[#CCE1F1] bg-[#F2F7FB] p-1"
                >
                {(
                  [
                    { key: 'sponsors', label: 'Sponsors & Partners' },
                    { key: 'governments', label: 'Governments & Bodies' },
                  ] as const
                ).map((tab) => {
                  const isSelected = logoWallTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      id={`logo-wall-tab-${tab.key}`}
                      aria-controls={`logo-wall-panel-${tab.key}`}
                      aria-selected={isSelected}
                      onClick={() => setLogoWallTab(tab.key)}
                      className={`relative whitespace-nowrap rounded-[4px] px-2.5 sm:px-4 py-1.5 text-[11.5px] sm:text-[12.5px] font-semibold transition-colors ${
                        isSelected
                          ? 'text-white'
                          : 'text-[#334A63] hover:text-[#08121E]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="logo-wall-tab-pill"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0.1 }
                              : { duration: 0.65, ease: SLOW_GLIDE_EASE }
                          }
                          className="absolute inset-0 rounded-[4px] bg-[#0069B8] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stationary 4x4 Logo Ledger with Smooth Masked Bottom-to-Top Wave Slide (Zero Layout Shift) */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Past series sponsors, partners, and government bodies"
              aria-live="polite"
              className="relative overflow-hidden rounded-[6px] border border-[#CCE1F1] bg-[#CCE1F1]"
            >
              <div
                id={`logo-wall-panel-${logoWallTab}`}
                role="tabpanel"
                aria-labelledby={`logo-wall-tab-${logoWallTab}`}
                className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#CCE1F1]"
              >
                {(logoWallTab === 'sponsors' ? PAST_SPONSORS : GOVERNMENTS_AND_ASSOCIATIONS).map(
                  (partner, idx) => {
                    const isSponsor = logoWallTab === 'sponsors';
                    const sponsorScale = isSponsor
                      ? (SPONSOR_OPTICAL_SCALE[partner.name] ?? 'scale-[1.26] sm:scale-[0.96] contrast-[1.06] group-hover:scale-[1.30] sm:group-hover:scale-[1.01]')
                      : '';
                    const row = Math.floor(idx / 4);
                    const col = idx % 4;
                    const cellDelay = shouldReduceMotion ? 0 : row * 0.095 + col * 0.035;
                    const slideDuration = shouldReduceMotion ? 0.01 : 1.05;

                    return (
                      <div
                        key={idx}
                        className="group relative h-[120px] sm:h-[126px] overflow-hidden bg-white"
                        title={partner.name}
                      >
                        <AnimatePresence initial={false} mode="sync">
                          <motion.div
                            key={`${logoWallTab}-${partner.name}`}
                            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 42 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -42 }}
                            transition={{
                              duration: slideDuration,
                              delay: cellDelay,
                              ease: SLOW_GLIDE_EASE,
                            }}
                            className="absolute inset-0 flex items-center justify-center px-0 sm:px-2.5 py-0.5 sm:py-1 text-center will-change-transform"
                          >
                            <SmartImage
                              src={partner.image}
                              fallbackSrc={partner.remoteImage}
                              alt={partner.name}
                              fallbackText={partner.name}
                              fallbackClassName="font-display text-xs font-semibold text-[#08121E] text-center"
                              loading="eager"
                              className={
                                isSponsor
                                  ? `h-[108px] sm:h-[78px] w-full max-w-full object-contain mix-blend-multiply opacity-100 transition-transform duration-300 ${sponsorScale}`
                                  : 'max-h-[102px] sm:max-h-[76px] max-w-[96%] sm:max-w-[84%] scale-[1.14] sm:scale-100 w-auto h-auto object-contain mix-blend-multiply opacity-100 contrast-[1.06] transition-transform duration-300 group-hover:scale-[1.18] sm:group-hover:scale-[1.06]'
                              }
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Centered Enquire Now CTA Below Logo Wall */}
        <ScrollReveal y={18} delay={0.06} className="mt-8 flex justify-center">
          <a
            href={OFFICIAL_LINKS.sponsor}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#F15928] px-7 text-[14.5px] font-semibold text-white shadow-[0_12px_32px_rgba(241,89,40,0.34)] transition-all hover:bg-[#C14720] active:scale-[0.98]"
          >
            <span>Enquire Now</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </ScrollReveal>
        </div>
      </div>

      {/* ================= PART 2: 3D DEPTH COVERFLOW PARTNER TESTIMONIALS WITH CONFERENCE VIDEO BG ================= */}
      <div
        ref={partnerVideoSectionRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') handleStep('prev');
          if (e.key === 'ArrowRight') handleStep('next');
        }}
        className="relative overflow-hidden border-t border-[#CCE1F1] bg-[#F2F7FB] py-10 sm:py-12 lg:py-14"
      >
        {/* Full-Bleed Existing Conference Video Background + Light Sovereign Blue Tint Wash */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <video
            key="partners-say-conference-bg"
            ref={partnerBgVideoRef}
            autoPlay={!shouldReduceMotion && shouldLoadPartnerVideo}
            loop
            muted
            playsInline
            preload={shouldLoadPartnerVideo ? 'auto' : 'none'}
            poster={assetUrl('/images/mumbai-stage-cinema.jpg')}
            onCanPlay={(e) => {
              if (!shouldReduceMotion) {
                const v = e.currentTarget;
                v.muted = true;
                v.play().catch(() => {});
              }
            }}
            className="absolute inset-0 h-full w-full object-cover object-center brightness-[1.08] contrast-[1.02] saturate-[0.82]"
          >
            {shouldLoadPartnerVideo && (
              <>
                <source src={assetUrl('/videos/wais-mumbai-hero-banner.mp4')} type="video/mp4" />
                <source
                  src="https://worldaishow.com/mumbai/enterprise/videos/wais-mumbai-hero-banner.mp4"
                  type="video/mp4"
                />
              </>
            )}
          </video>

          {/* Soft Cloud White / Sovereign Blue-0 Editorial Wash */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(247, 249, 252, 0.94) 0%, rgba(229, 240, 248, 0.78) 28%, rgba(229, 240, 248, 0.76) 74%, rgba(247, 249, 252, 0.95) 100%)',
            }}
          />
          <DigitalPulseRings
            theme="light"
            className="hidden md:block absolute -left-24 top-8 w-[340px] opacity-[0.14]"
          />
          <IsometricDataVortex
            theme="light"
            className="hidden lg:block absolute -right-16 -bottom-10 w-[440px] opacity-[0.15]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          {/* Centered Main-Style Heading */}
          <ScrollReveal y={24} className="mb-8 text-center">
            <h3 className="type-h2 text-[#08121E]">
              What our{' '}
              <span className="text-[#0069B8]">partners say</span>
            </h3>
          </ScrollReveal>

          {/* 3D Depth Coverflow Stage */}
          <ScrollReveal y={34} scale={0.96} duration={0.68} delay={0.08}>
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Partner testimonials"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              className="relative mx-auto flex min-h-[455px] sm:min-h-[450px] max-w-[980px] select-none items-center justify-center py-4 sm:py-6 cursor-grab active:cursor-grabbing"
            >
            {/* Cards Stack */}
            {TESTIMONIALS.map((item, idx) => {
              const slot = getSlot(idx);
              const isCenter = slot === 'center';
              const isFlank = slot === 'left' || slot === 'right';
              const monogram = PARTNER_MONOGRAMS[item.id] || item.organization.slice(0, 2).toUpperCase();

              const animateState =
                slot === 'center'
                  ? {
                      x: '0%',
                      scale: 1,
                      opacity: 1,
                      zIndex: 30,
                      filter: 'blur(0px)',
                    }
                  : slot === 'left'
                    ? {
                        x: '-64%',
                        scale: 0.84,
                        opacity: 0.76,
                        zIndex: 10,
                        filter: 'blur(2.5px)',
                      }
                    : slot === 'right'
                      ? {
                          x: '64%',
                          scale: 0.84,
                          opacity: 0.76,
                          zIndex: 10,
                          filter: 'blur(2.5px)',
                        }
                      : {
                          x: '0%',
                          scale: 0.72,
                          opacity: 0,
                          zIndex: 0,
                          filter: 'blur(6px)',
                        };

              return (
                <motion.article
                  key={item.id}
                  initial={false}
                  animate={animateState}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.2 }
                      : { type: 'spring', stiffness: 250, damping: 28, mass: 0.9 }
                  }
                  onClick={() => {
                    if (isFlank) setActiveIndex(idx);
                  }}
                  aria-hidden={!isCenter}
                  className={`absolute w-[90vw] max-w-[395px] sm:w-[405px] ${
                    isFlank ? 'cursor-pointer hover:!opacity-90' : ''
                  } ${slot === 'back' ? 'pointer-events-none' : ''}`}
                >
                  {/* Card Surface: Dimensional Midnight Core -> Sovereign Blue Gradient (Center) vs. Crisp White Depth Card (Flanks) */}
                  <div
                    className={`relative flex min-h-[360px] sm:min-h-[395px] flex-col justify-between overflow-hidden rounded-[20px] sm:rounded-[24px] p-5 sm:p-8 transition-colors duration-300 ${
                      isCenter
                        ? 'border border-[#009EAD]/40 text-white shadow-[0_28px_72px_rgba(8,18,30,0.42)]'
                        : 'border border-[#CCE1F1] bg-white/95 text-[#08121E] shadow-[0_18px_46px_rgba(8,18,30,0.09)]'
                    }`}
                    style={
                      isCenter
                        ? {
                            background:
                              'linear-gradient(148deg, #003F6E 0%, #002A4A 42%, #08121E 100%)',
                          }
                        : undefined
                    }
                  >
                    {/* Subtle Glass Specular Top Edge + Fine Micro-Grain Overlay on Active Card */}
                    {isCenter && (
                      <>
                        <div
                          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0069B8] via-[#009EAD] to-[#33B1BD]"
                          aria-hidden="true"
                        />
                        <div
                          className="hero-cinema-grain pointer-events-none absolute inset-0 opacity-[0.06]"
                          aria-hidden="true"
                        />
                      </>
                    )}

                    {/* Giant Subtle Watermark Double-Quote Behind Text */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute right-5 bottom-12 select-none font-display text-[210px] font-bold leading-[0.65] ${
                        isCenter ? 'text-white/[0.05]' : 'text-[#0069B8]/[0.06]'
                      }`}
                    >
                      &ldquo;
                    </span>

                    {/* Card Top Header: Opening Quote Mark + Partner Emblem & Title */}
                    <div className="relative z-10 flex items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className={`font-display text-[54px] font-bold leading-[0.6] select-none translate-y-2 ${
                          isCenter ? 'text-[#33B1BD]' : 'text-[#0069B8]'
                        }`}
                      >
                        &ldquo;
                      </span>

                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-bold tracking-tight ${
                          isCenter
                            ? 'border border-[#009EAD]/60 bg-[#08121E] text-[#33B1BD] shadow-[0_6px_18px_rgba(0,0,0,0.35)]'
                            : 'border border-[#CCE1F1] bg-[#0069B8] text-white'
                        }`}
                      >
                        {monogram}
                      </div>

                      <div className="min-w-0">
                        <div
                          className={`font-display text-[18px] font-bold leading-tight tracking-[-0.02em] ${
                            isCenter ? 'text-white' : 'text-[#08121E]'
                          }`}
                        >
                          {item.organization}
                        </div>
                        <div
                          className={`mt-0.5 truncate text-[12.5px] font-medium ${
                            isCenter ? 'text-[#CCE1F1]' : 'text-[#475D75]'
                          }`}
                        >
                          {item.partnerType}
                        </div>
                      </div>
                    </div>

                    {/* Prominent Quote Body */}
                    <blockquote
                      className={`relative z-10 my-5 sm:my-7 font-display text-[16.5px] sm:text-[19.5px] font-medium leading-[1.5] sm:leading-[1.52] tracking-[-0.01em] ${
                        isCenter ? 'text-white/95' : 'text-[#08121E]'
                      }`}
                    >
                      {item.quote}
                    </blockquote>

                    {/* Bottom Partner Theme & Slide Counter */}
                    <footer
                      className={`relative z-10 flex items-center justify-between gap-3 border-t pt-4 ${
                        isCenter ? 'border-white/14' : 'border-[#CCE1F1]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ShieldCheck
                          className={`h-4 w-4 shrink-0 ${
                            isCenter ? 'text-[#33B1BD]' : 'text-[#0069B8]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`text-[12px] font-semibold ${
                            isCenter ? 'text-[#33B1BD]' : 'text-[#0069B8]'
                          }`}
                        >
                          {item.theme}
                        </span>
                      </div>
                    </footer>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Centered Prev / Next Controls */}
          <div className="mt-5 flex items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => handleStep('prev')}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#99C3E3] bg-white/95 text-[#0069B8] shadow-xs backdrop-blur-md transition-all hover:border-[#0069B8] hover:bg-[#0069B8] hover:text-white active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleStep('next')}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#99C3E3] bg-white/95 text-[#0069B8] shadow-xs backdrop-blur-md transition-all hover:border-[#0069B8] hover:bg-[#0069B8] hover:text-white active:scale-95"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Centered Book Tickets CTA Below Partner Testimonials */}
          <div className="mt-8 flex justify-center">
            <a
              href={OFFICIAL_LINKS.delegate}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#0069B8] px-7 text-[14.5px] font-semibold text-white shadow-[0_10px_28px_rgba(0,105,184,0.26)] transition-all hover:bg-[#005493] active:scale-[0.98]"
            >
              <span>Book Tickets</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
