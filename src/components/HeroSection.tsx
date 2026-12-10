import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Pause, Play } from 'lucide-react';
import { HERO_EVENT_STATS, OFFICIAL_LINKS, SITE_META } from '../data/siteData';
import { SmartImage } from './SmartImage';
import { assetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  videoSrc?: string;
  videoWebmSrc?: string;
  posterSrc?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  videoSrc = '/videos/hero-ai-network-qhd.mp4',
  videoWebmSrc,
  posterSrc = '/images/hero-ai-tech-poster.jpg',
}) => {
  const resolvedWebmSrc =
    videoWebmSrc ?? (videoSrc === '/videos/hero-ai-network-qhd.mp4' ? '/videos/hero-ai-network-qhd.webm' : undefined);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const isVideoPausedRef = useRef(false);

  isVideoPausedRef.current = isVideoPaused;

  const shouldReduceMotion = useReducedMotion();

  // Subtle GPU scroll-linked cinematic parallax & zoom on the full-bleed video + Vortex-Extended overlay
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const vortexY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  // Start immediately when ready and auto-pause off-screen to preserve GPU/battery
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    video.muted = true;
    video.defaultMuted = true;
    if (!isVideoPausedRef.current) {
      video.play().catch(() => {});
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          if (!isVideoPausedRef.current) {
            video.muted = true;
            video.play().catch(() => {});
          }
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.15, 0.4] }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [videoSrc]);

  const toggleVideo = () => {
    const nextPaused = !isVideoPaused;
    isVideoPausedRef.current = nextPaused;
    setIsVideoPaused(nextPaused);
    const video = videoRef.current;
    if (video) {
      if (nextPaused) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    }
  };

  const scrollToAftermovie = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('aftermovie');
    if (target) {
      e.preventDefault();
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', '#aftermovie');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100svh] md:h-[100dvh] md:min-h-[560px] overflow-hidden bg-[#08121E] pt-[72px] sm:pt-[68px] lg:pt-[72px] pb-0 flex flex-col justify-between text-white"
    >
      {/* ================= FULL-BLEED AI TECHNOLOGY VIDEO + BRAND BOOK OVERLAYS ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Layer 1: Full-bleed Sovereign Blue & Signal Teal AI technology video */}
        <motion.div
          style={{ y: videoY, scale: videoScale }}
          className="absolute inset-0 h-full w-full will-change-transform isolate"
        >
          <video
            key={videoSrc}
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={assetUrl(posterSrc)}
            onCanPlay={(e) => {
              if (!isVideoPausedRef.current) {
                const v = e.currentTarget;
                v.muted = true;
                v.play().catch(() => {});
              }
            }}
            className="hero-video-grade h-full w-full object-cover object-center"
          >
            {resolvedWebmSrc && <source src={assetUrl(resolvedWebmSrc)} type="video/webm" />}
            <source src={assetUrl(videoSrc)} type="video/mp4" />
          </video>
          <div className="hero-brand-duotone absolute inset-0" />
        </motion.div>

        {/* Layer 2: Directional Midnight Core Readability Scrim (Brand Book p. 45 Overlays) */}
        <div className="hero-cinema-scrim absolute inset-0" />

        {/* Layer 3: Official Brand Book Micro-Linear Texture + Vortex-Extended Hero Sweep */}
        <div className="brand-micro-texture-dark absolute inset-0 opacity-40" />
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: vortexY }
          }
          className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
        >
          <img
            src={assetUrl('/images/brand/vortex-extended.svg')}
            alt=""
            width={2174}
            height={1143}
            decoding="async"
            loading="eager"
            style={{
              WebkitMaskImage:
                'linear-gradient(100deg, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.82) 35%, rgba(0,0,0,1) 100%)',
              maskImage:
                'linear-gradient(100deg, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.82) 35%, rgba(0,0,0,1) 100%)',
            }}
            className="absolute select-none opacity-[0.24] sm:opacity-[0.26] lg:opacity-[0.28] mix-blend-screen w-[92%] max-w-[380px] -right-[10%] bottom-[86px] sm:w-[74%] sm:max-w-[520px] sm:-right-[6%] sm:bottom-[64px] md:w-[62%] md:max-w-[580px] md:-right-[4%] md:bottom-[54px] lg:w-[52%] lg:max-w-[660px] lg:-right-[2%] lg:bottom-auto lg:top-1/2 lg:-translate-y-[48%] xl:w-[46%] xl:max-w-[740px] xl:right-0 2xl:max-w-[820px] 2xl:right-[2%]"
          />
        </motion.div>

        {/* Layer 4: Subtle Film Grain */}
        <div className="hero-cinema-grain absolute inset-0" />
      </div>

      {/* ================= FOREGROUND EDITORIAL CONFERENCE CONTENT ================= */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 flex flex-col justify-center px-5 sm:px-8 lg:px-10 py-7 sm:py-[clamp(16px,3vh,44px)]">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-12">
            {/* Official Hero Banner White Logo + 50th Global Edition • India Pill */}
            <div className="mb-5 sm:mb-[clamp(20px,3.6vh,38px)]">
              <SmartImage
                src={SITE_META.logos.heroWhite}
                fallbackSrc={SITE_META.logos.remoteHeroWhite}
                alt="World AI Show: The Enterprise Edition — Mumbai 2027 (50th Global Edition • India)"
                fallbackText="WORLD AI SHOW MUMBAI 2027"
                fallbackClassName="font-display text-2xl font-bold text-white"
                width={420}
                height={145}
                loading="eager"
                className="w-full max-w-[270px] h-auto sm:w-auto sm:max-w-none sm:h-[clamp(86px,14.5vh,148px)] object-contain drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]"
              />
              <div className="mt-3 sm:mt-3.5">
                <span className="inline-flex items-center gap-2.5 rounded-[4px] border border-[#009EAD]/55 bg-[#08121E]/75 px-3.5 py-1.5 text-[12px] sm:text-[13.5px] font-semibold tracking-[0.02em] text-white backdrop-blur-md">
                  <span>50th Global Edition</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#009EAD]" aria-hidden="true" />
                  <span>India</span>
                </span>
              </div>
            </div>

            {/* Proportional 2-Line Editorial Tagline (Space Grotesk + Signal Teal highlight) */}
            <h1 className="font-display text-[24px] sm:text-[clamp(24px,min(3.35vw,5vh),52px)] font-bold leading-[1.18] sm:leading-[1.15] tracking-[-0.025em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
              <span className="block sm:whitespace-nowrap">
                The World&apos;s Longest Running
              </span>
              <span className="block sm:whitespace-nowrap">
                AI Show Series{' '}
                <span className="whitespace-nowrap text-[#33B1BD]">comes back to India</span>
              </span>
            </h1>

            {/* Highlighted Date & Venue — Brand Book Pulse Orange Accent Indicators */}
            <div className="mt-4 sm:mt-[clamp(18px,3.2vh,34px)] flex flex-wrap items-center gap-x-4 sm:gap-x-8 gap-y-2">
              <span className="inline-flex items-center gap-2 sm:gap-2.5 font-display text-[18px] sm:text-[clamp(20px,min(2.5vw,3.5vh),34px)] font-bold leading-none tracking-[-0.02em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                <Calendar className="h-[18px] w-[18px] sm:h-[clamp(20px,2.8vh,28px)] sm:w-[clamp(20px,2.8vh,28px)] shrink-0 text-[#F15928]" aria-hidden="true" />
                <span>{SITE_META.dates}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 sm:gap-2 font-display text-[18px] sm:text-[clamp(20px,min(2.5vw,3.5vh),34px)] font-bold leading-none tracking-[-0.02em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                <MapPin className="h-[18px] w-[18px] sm:h-[clamp(20px,2.8vh,28px)] sm:w-[clamp(20px,2.8vh,28px)] shrink-0 text-[#F15928]" aria-hidden="true" />
                <span>{SITE_META.location}</span>
              </span>
            </div>

            {/* Concise Executive Description */}
            <p className="mt-4 sm:mt-[clamp(16px,2.8vh,30px)] max-w-[60ch] text-[14px] sm:text-[clamp(14.5px,min(1.4vw,2.1vh),18px)] leading-[1.55] sm:leading-[1.6] text-[#CCE1F1] drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
              {SITE_META.subheadline}
            </p>

            {/* Primary & Secondary Event CTAs + Bottom-Right Watch Aftermovie Trigger */}
            <div className="mt-6 sm:mt-[clamp(22px,3.8vh,40px)] flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-9">
                <a
                  href={OFFICIAL_LINKS.sponsor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 sm:h-[clamp(46px,6vh,56px)] items-center gap-2 sm:gap-2.5 rounded-[4px] bg-[#F15928] px-5 sm:px-8 text-[14px] sm:text-[16px] font-semibold text-white shadow-[0_12px_32px_rgba(241,89,40,0.34)] transition-all hover:bg-[#C14720] active:scale-[0.98]"
                >
                  <span>Enquire for Sponsorship</span>
                  <ArrowRight className="h-4 w-4 sm:h-4.5 sm:w-4.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>

                <a
                  href={OFFICIAL_LINKS.delegate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border-b border-white/55 pb-1.5 text-[14px] sm:text-[16px] font-semibold text-white transition-colors hover:border-[#33B1BD] hover:text-[#33B1BD]"
                >
                  <span>Book Tickets</span>
                  <ArrowRight className="h-4 w-4 sm:h-4.5 sm:w-4.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href="#aftermovie"
                  onClick={scrollToAftermovie}
                  className="inline-flex h-10 sm:h-11 items-center gap-2 rounded-full border border-[#009EAD]/45 bg-[#08121E]/75 px-5 text-[13px] sm:text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md transition-colors hover:border-[#33B1BD] hover:bg-[#002A4A]/90 active:scale-[0.98]"
                >
                  <Play className="h-3.5 w-3.5 shrink-0 fill-current text-[#33B1BD]" aria-hidden="true" />
                  <span>Watch Aftermovie</span>
                </a>

                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={isVideoPaused ? 'Play background video' : 'Pause background video'}
                  aria-pressed={isVideoPaused}
                  className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-[#009EAD]/45 bg-[#08121E]/75 text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md transition-colors hover:border-[#33B1BD] hover:bg-[#002A4A]/90 hover:text-[#33B1BD] active:scale-[0.98]"
                >
                  {isVideoPaused ? (
                    <Play className="h-3.5 w-3.5 fill-current text-[#33B1BD]" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FULL-BLEED SOVEREIGN BLUE TINT EVENT STATS BAR ================= */}
      <div className="relative z-10 shrink-0 border-t border-[#CCE1F1] bg-[#E5F0F8]">
        <div className="mx-auto max-w-[1320px] px-0 sm:px-8 lg:px-10">
          <div
            aria-label="Event key statistics"
            className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#CCE1F1]"
          >
            {HERO_EVENT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-baseline gap-x-3 gap-y-1 bg-[#E5F0F8] px-4 py-3.5 sm:px-6 sm:py-[clamp(12px,1.9vh,22px)] lg:first:pl-0"
              >
                <span className="font-display text-[clamp(22px,min(2.6vw,3.4vh),36px)] font-bold leading-none tracking-tight text-[#0069B8] tabular-nums">
                  {stat.value}
                </span>
                <span className="text-[12.5px] sm:text-[14px] lg:text-[14.5px] font-medium leading-snug text-[#08121E]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
