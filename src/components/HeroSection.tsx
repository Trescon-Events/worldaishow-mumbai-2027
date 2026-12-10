import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Pause, Play } from 'lucide-react';
import { HERO_EVENT_STATS, OFFICIAL_LINKS, SITE_META } from '../data/siteData';
import { SmartImage } from './SmartImage';
import { assetUrl } from '../utils/assetUrl';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const isVideoPausedRef = useRef(false);
  const [spotlight, setSpotlight] = useState({ x: 68, y: 42, active: false });

  isVideoPausedRef.current = isVideoPaused;

  // Subtle GPU scroll-linked cinematic parallax & zoom on the full-bleed video
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

  // Pause hero background video automatically when scrolled out of view; resume on return unless user paused
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          if (!isVideoPausedRef.current) {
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
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isVideoPaused) {
      isVideoPausedRef.current = false;
      setIsVideoPaused(false);
      video.play().catch(() => {});
    } else {
      isVideoPausedRef.current = true;
      setIsVideoPaused(true);
      video.pause();
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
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
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="relative min-h-[100svh] md:h-[100dvh] md:min-h-[560px] overflow-hidden bg-[#F1F5FA] pt-[72px] sm:pt-[68px] lg:pt-[72px] pb-0 flex flex-col justify-between"
    >
      {/* ================= VIBRANT AI ARCHITECTURAL BACKDROP + LIVE NEURAL LAYER ================= */}
      <div
        className={`pointer-events-none absolute inset-0 overflow-hidden ${isVideoPaused ? 'hero-ai-paused' : ''}`}
        aria-hidden="true"
      >
        {/* Layer 1: Bespoke Vibrant 3D AI Optical-Glass & Photonic Sculpture + Fluid Motion Video */}
        <motion.div
          style={{ y: videoY, scale: videoScale }}
          className="absolute inset-0 h-full w-full will-change-transform isolate"
        >
          <img
            src={assetUrl('/images/hero-ai-vibrant-bg.jpg')}
            alt=""
            width={1344}
            height={756}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-[78%_center] sm:object-right lg:object-center saturate-[1.16] contrast-[1.04]"
          />
          <video
            key="hero-fluid-lines-bg"
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="hero-video-grade absolute inset-0 h-full w-full object-cover object-center opacity-[0.18] mix-blend-multiply"
          >
            <source src={assetUrl('/videos/hero-fluid-lines-bg.mp4')} type="video/mp4" />
          </video>
          <div className="hero-brand-duotone absolute inset-0" />
        </motion.div>

        {/* Layer 2: Live GPU-Composited AI Neural Lattice & Photonic Data Streams (Right Focal Zone) */}
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMaxYMid slice"
          className="absolute inset-0 h-full w-full opacity-[0.88]"
        >
          <defs>
            <linearGradient id="ai-stream-blue" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0091F0" stopOpacity="0" />
              <stop offset="45%" stopColor="#00C4FF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0052A8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ai-stream-gold" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F4C542" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFD86B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#D49B00" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="ai-node-glow-blue" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00B8FF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0091F0" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ai-node-glow-gold" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F4C542" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#F4C542" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Precision Orbital AI Telemetry Rings */}
          <g className="hero-ai-orbit-ring" opacity="0.34">
            <circle
              cx="1115"
              cy="375"
              r="210"
              fill="none"
              stroke="#0091F0"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <circle
              cx="1115"
              cy="375"
              r="285"
              fill="none"
              stroke="#D49B00"
              strokeWidth="0.9"
              strokeDasharray="3 14"
            />
          </g>

          {/* Triangulated AI Neural Constellation Mesh */}
          <g stroke="#0077D9" strokeWidth="1" strokeOpacity="0.22" fill="none">
            <line x1="790" y1="620" x2="945" y2="430" />
            <line x1="945" y1="430" x2="1085" y2="270" />
            <line x1="1085" y1="270" x2="1245" y2="175" />
            <line x1="945" y1="430" x2="1155" y2="440" />
            <line x1="1155" y1="440" x2="1320" y2="305" />
            <line x1="1085" y1="270" x2="1155" y2="440" />
            <line x1="1085" y1="270" x2="1320" y2="305" />
            <line x1="945" y1="430" x2="1030" y2="610" />
            <line x1="1030" y1="610" x2="1155" y2="440" />
            <line x1="1155" y1="440" x2="1275" y2="575" />
            <line x1="1030" y1="610" x2="1275" y2="575" />
            <line x1="870" y1="265" x2="1085" y2="270" />
            <line x1="870" y1="265" x2="945" y2="430" />
          </g>

          {/* Curved Fiber-Optic AI Pathways + Animated Photonic Data Pulses */}
          <path
            d="M 670 810 C 830 610, 995 450, 1185 250 C 1275 155, 1345 75, 1410 -10"
            fill="none"
            stroke="#0091F0"
            strokeWidth="1.25"
            strokeOpacity="0.22"
          />
          <path
            d="M 670 810 C 830 610, 995 450, 1185 250 C 1275 155, 1345 75, 1410 -10"
            fill="none"
            stroke="url(#ai-stream-blue)"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="hero-ai-stream"
          />

          <path
            d="M 755 830 C 905 640, 1085 510, 1275 335 C 1345 270, 1400 185, 1455 110"
            fill="none"
            stroke="#D49B00"
            strokeWidth="1.2"
            strokeOpacity="0.24"
          />
          <path
            d="M 755 830 C 905 640, 1085 510, 1275 335 C 1345 270, 1400 185, 1455 110"
            fill="none"
            stroke="url(#ai-stream-gold)"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="hero-ai-stream-slow"
          />

          <path
            d="M 865 825 C 1005 660, 1155 545, 1365 415"
            fill="none"
            stroke="url(#ai-stream-blue)"
            strokeWidth="2"
            strokeLinecap="round"
            className="hero-ai-stream"
            style={{ animationDelay: '-3.2s' }}
          />

          {/* Pulsing AI Synaptic Beacons */}
          {[
            { cx: 945, cy: 430, r: 5, tone: 'blue', delay: '0s' },
            { cx: 1085, cy: 270, r: 6, tone: 'gold', delay: '0.8s' },
            { cx: 1155, cy: 440, r: 5.5, tone: 'blue', delay: '1.5s' },
            { cx: 1245, cy: 175, r: 4.5, tone: 'blue', delay: '2.1s' },
            { cx: 1320, cy: 305, r: 5, tone: 'gold', delay: '0.4s' },
            { cx: 1030, cy: 610, r: 4.5, tone: 'gold', delay: '1.9s' },
            { cx: 1275, cy: 575, r: 4, tone: 'blue', delay: '2.6s' },
            { cx: 870, cy: 265, r: 3.5, tone: 'blue', delay: '1.1s' },
          ].map((node, i) => (
            <g
              key={i}
              className="hero-ai-node"
              style={{ animationDelay: node.delay }}
            >
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r * 3.4}
                fill={node.tone === 'gold' ? 'url(#ai-node-glow-gold)' : 'url(#ai-node-glow-blue)'}
              />
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill={node.tone === 'gold' ? '#F4C542' : '#0091F0'}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </g>
          ))}
        </svg>

        {/* Layer 3: Left-Only Text-Safe Editorial Veil (Keeps Right AI Sculpture Vivid) */}
        <div className="hero-cinema-scrim absolute inset-0" />

        {/* Layer 4: Vibrant Interactive Cobalt-Cyan & Executive-Gold Cursor Illumination */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: spotlight.active
              ? `radial-gradient(600px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0, 180, 255, 0.16), rgba(244, 197, 66, 0.14) 44%, transparent 72%)`
              : 'radial-gradient(560px at 84% 26%, rgba(0, 145, 240, 0.14), transparent 64%), radial-gradient(600px at 68% 82%, rgba(244, 197, 66, 0.15), transparent 68%)',
          }}
        />
      </div>

      {/* ================= FOREGROUND EDITORIAL CONFERENCE CONTENT ================= */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 flex flex-col justify-center px-5 sm:px-8 lg:px-10 py-7 sm:py-[clamp(16px,3vh,44px)]">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-12">
            {/* Official Hero Banner Dark Logo + 50th Global Edition • India Pill */}
            <div className="mb-5 sm:mb-[clamp(20px,3.6vh,38px)]">
              <SmartImage
                src={SITE_META.logos.headerDark}
                fallbackSrc={SITE_META.logos.remoteHeaderDark}
                alt="World AI Show: The Enterprise Edition — Mumbai 2027 (50th Global Edition • India)"
                fallbackText="WORLD AI SHOW MUMBAI 2027"
                fallbackClassName="font-display text-2xl font-bold text-[#071224]"
                width={420}
                height={145}
                loading="eager"
                className="w-full max-w-[270px] h-auto sm:w-auto sm:max-w-none sm:h-[clamp(86px,14.5vh,148px)] object-contain"
              />
              <div className="mt-3 sm:mt-3.5">
                <span className="inline-flex items-center gap-2.5 rounded-[6px] border border-[#E7B62D] bg-white/80 px-3.5 py-1.5 text-[12px] sm:text-[13.5px] font-semibold tracking-[0.02em] text-[#071224] backdrop-blur-sm">
                  <span>50th Global Edition</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F4C542]" aria-hidden="true" />
                  <span>India</span>
                </span>
              </div>
            </div>

            {/* Proportional 2-Line Editorial Tagline */}
            <h1 className="font-display text-[24px] sm:text-[clamp(24px,min(3.35vw,5vh),48px)] font-bold leading-[1.22] sm:leading-[1.18] tracking-[-0.025em] text-[#071224]">
              <span className="block sm:whitespace-nowrap">
                The World&apos;s Longest Running
              </span>
              <span className="block sm:whitespace-nowrap">
                AI Show Series{' '}
                <span className="whitespace-nowrap text-[#D49B00]">comes back to India</span>
              </span>
            </h1>

            {/* Highlighted Date & Venue — Clean Minimal Scale + Icons */}
            <div className="mt-4 sm:mt-[clamp(18px,3.2vh,34px)] flex flex-wrap items-center gap-x-4 sm:gap-x-8 gap-y-2">
              <span className="inline-flex items-center gap-2 sm:gap-2.5 font-display text-[18px] sm:text-[clamp(20px,min(2.5vw,3.5vh),34px)] font-bold leading-none tracking-[-0.02em] text-[#071224]">
                <Calendar className="h-[18px] w-[18px] sm:h-[clamp(20px,2.8vh,28px)] sm:w-[clamp(20px,2.8vh,28px)] shrink-0 text-[#D49B00]" aria-hidden="true" />
                <span>{SITE_META.dates}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 sm:gap-2 font-display text-[18px] sm:text-[clamp(20px,min(2.5vw,3.5vh),34px)] font-bold leading-none tracking-[-0.02em] text-[#071224]">
                <MapPin className="h-[18px] w-[18px] sm:h-[clamp(20px,2.8vh,28px)] sm:w-[clamp(20px,2.8vh,28px)] shrink-0 text-[#D49B00]" aria-hidden="true" />
                <span>{SITE_META.location}</span>
              </span>
            </div>

            {/* Concise Executive Description */}
            <p className="mt-4 sm:mt-[clamp(16px,2.8vh,30px)] max-w-[60ch] text-[14px] sm:text-[clamp(14.5px,min(1.4vw,2.1vh),18px)] leading-[1.6] sm:leading-[1.68] text-[#3D4F69]">
              {SITE_META.subheadline}
            </p>

            {/* Primary & Secondary Event CTAs + Bottom-Right Watch Aftermovie Trigger */}
            <div className="mt-6 sm:mt-[clamp(22px,3.8vh,40px)] flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-9">
                <a
                  href={OFFICIAL_LINKS.sponsor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 sm:h-[clamp(46px,6vh,56px)] items-center gap-2 sm:gap-2.5 rounded-[4px] bg-[#F4C542] px-5 sm:px-8 text-[14px] sm:text-[16px] font-semibold text-[#060A12] shadow-[0_10px_28px_rgba(212,155,0,0.24)] transition-all hover:bg-[#FAD364] active:scale-[0.98]"
                >
                  <span>Enquire for Sponsorship</span>
                  <ArrowRight className="h-4 w-4 sm:h-4.5 sm:w-4.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>

                <a
                  href={OFFICIAL_LINKS.delegate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border-b border-[#071224]/45 pb-1.5 text-[14px] sm:text-[16px] font-semibold text-[#071224] transition-colors hover:border-[#0091F0] hover:text-[#0091F0]"
                >
                  <span>Book Tickets</span>
                  <ArrowRight className="h-4 w-4 sm:h-4.5 sm:w-4.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href="#aftermovie"
                  onClick={scrollToAftermovie}
                  className="inline-flex h-10 sm:h-11 items-center gap-2 rounded-full border border-white/90 bg-white/92 px-5 text-[13px] sm:text-[13.5px] font-semibold text-[#071224] shadow-[0_8px_24px_rgba(7,18,36,0.12)] backdrop-blur-md transition-colors hover:border-[#F4C542] hover:bg-white active:scale-[0.98]"
                >
                  <Play className="h-3.5 w-3.5 shrink-0 fill-current text-[#D49B00]" aria-hidden="true" />
                  <span>Watch Aftermovie</span>
                </a>

                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={isVideoPaused ? 'Play background animation' : 'Pause background animation'}
                  aria-pressed={isVideoPaused}
                  className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-white/90 bg-white/92 text-[#071224] shadow-[0_8px_24px_rgba(7,18,36,0.12)] backdrop-blur-md transition-colors hover:border-[#F4C542] hover:bg-white hover:text-[#D49B00] active:scale-[0.98]"
                >
                  {isVideoPaused ? (
                    <Play className="h-3.5 w-3.5 fill-current text-[#D49B00]" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FULL-BLEED LIGHT-BLUE EVENT STATS BAR ================= */}
      <div className="relative z-10 shrink-0 border-t border-[#BFDFF9] bg-[#E2F2FE]">
        <div className="mx-auto max-w-[1320px] px-0 sm:px-8 lg:px-10">
          <div
            aria-label="Event key statistics"
            className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#BFDFF9]"
          >
            {HERO_EVENT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-baseline gap-x-3 gap-y-1 bg-[#E2F2FE] px-4 py-3.5 sm:px-6 sm:py-[clamp(12px,1.9vh,22px)] lg:first:pl-0"
              >
                <span className="font-display text-[clamp(22px,min(2.6vw,3.4vh),36px)] font-bold leading-none tracking-tight text-[#071224] tabular-nums">
                  {stat.value}
                </span>
                <span className="text-[12.5px] sm:text-[14px] lg:text-[14.5px] font-medium leading-snug text-[#2C4766]">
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
