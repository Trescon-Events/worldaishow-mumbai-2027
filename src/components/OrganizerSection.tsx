import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_META } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';
import { DigitalPulsePatternBg, DigitalPulseRings, IsometricDataVortex } from './BrandElements';

export const OrganizerSection: React.FC = () => {
  return (
    <section
      id="organizer"
      className="relative overflow-hidden border-t border-[#0069B8]/35 bg-[#08121E] py-9 sm:py-11 lg:py-12"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <DigitalPulsePatternBg theme="dark" className="opacity-[0.12]" />
        <IsometricDataVortex
          theme="dark"
          className="hidden lg:block absolute -left-20 -top-12 w-[360px] opacity-[0.14]"
        />
        <DigitalPulseRings
          theme="dark"
          className="hidden md:block absolute -right-24 -bottom-24 w-[320px] opacity-[0.16]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal
            y={26}
            className="flex flex-col items-start border-b border-white/12 pb-7 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10"
          >
            <span className="font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#33B1BD]">
              ORGANISED BY
            </span>
            <div className="mt-4 flex flex-wrap items-center gap-5 sm:gap-6">
              <SmartImage
                src={SITE_META.logos.trescon}
                fallbackSrc={SITE_META.logos.remoteTrescon}
                alt="Trescon — 10 Years"
                fallbackText="TRESCON"
                fallbackClassName="font-display text-3xl font-bold tracking-tight text-[#33B1BD]"
                width={150}
                height={92}
                className="h-16 sm:h-20 w-auto object-contain"
              />
              <span className="h-14 sm:h-16 w-px bg-white/18" aria-hidden="true" />
              <SmartImage
                src={SITE_META.logos.footerWhite}
                fallbackSrc={SITE_META.logos.remoteFooterWhite}
                alt="World AI Show Global Series"
                fallbackText="WORLD AI SHOW GLOBAL SERIES"
                fallbackClassName="font-display text-sm font-bold text-white"
                width={92}
                height={113}
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal y={26} delay={0.1} className="lg:col-span-8">
            <p className="text-[15.5px] leading-[1.68] text-[#CCE1F1]">
              World AI Show draws on the legacy of the world&apos;s longest-running AI show series, having convened over 52,000 C-level executives and 2,600 speakers across 48 editions worldwide.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="https://www.tresconglobal.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#0069B8] px-5 text-[13.5px] font-semibold text-white transition-all hover:bg-[#005493]"
              >
                <span>Learn more about Trescon</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a
                href="https://worldaishow.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-1.5 rounded-[4px] border border-[#66A5D4]/35 bg-[#002A4A]/45 px-5 text-[13.5px] font-medium text-[#CCE1F1] transition-colors hover:border-[#33B1BD] hover:text-[#33B1BD]"
              >
                <span>Learn more about World AI Show</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
