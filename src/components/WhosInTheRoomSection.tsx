import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Clapperboard,
  Cpu,
  Database,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  RadioTower,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Truck,
  Zap,
} from 'lucide-react';
import { AUDIENCE_PROFILES, OFFICIAL_LINKS, PRIORITY_SECTORS } from '../data/siteData';
import { DigitalPulsePatternBg } from './BrandElements';

const profileIcons = [Cpu, Database, Settings2, ShieldCheck];

const sectorIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'building-2': Building2,
  'shopping-bag': ShoppingBag,
  'radio-tower': RadioTower,
  'heart-pulse': HeartPulse,
  factory: Factory,
  landmark: Landmark,
  zap: Zap,
  truck: Truck,
  clapperboard: Clapperboard,
  plane: Plane,
  'graduation-cap': GraduationCap,
  sprout: Sprout,
};

export const WhosInTheRoomSection: React.FC = () => {
  const topRowSectors = PRIORITY_SECTORS.slice(0, 6);
  const bottomRowSectors = PRIORITY_SECTORS.slice(6, 12);

  // Double each half so even ultrawide viewports loop with zero visible seam
  const topTrackItems = [...topRowSectors, ...topRowSectors];
  const bottomTrackItems = [...bottomRowSectors, ...bottomRowSectors];

  return (
    <section
      id="networking"
      className="relative overflow-hidden border-t border-[#CCE1F1] bg-white py-10 sm:py-12 lg:py-14"
    >
      <DigitalPulsePatternBg
        theme="light"
        className="opacity-[0.12]"
        style={{
          WebkitMaskImage:
            'radial-gradient(85% 85% at 88% 14%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0) 100%)',
          maskImage:
            'radial-gradient(85% 85% at 88% 14%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0) 100%)',
        }}
      />
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="type-h2 text-[#08121E]">
              The complete enterprise{' '}
              <span className="text-[#0069B8]">
                buying unit.
              </span>
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#334A63] xl:whitespace-nowrap">
              300+ qualified enterprise technology, data, operations, and risk leaders convening across 2 Days in Mumbai.
            </p>
          </div>

          <a
            href={OFFICIAL_LINKS.sponsor}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-[4px] bg-[#0069B8] px-6 text-[14px] font-semibold text-white transition-all hover:bg-[#005493] active:scale-[0.98]"
          >
            <span>Enquire for Sponsorship</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Approved 4 Executive Leadership Columns (4x1 Desktop, 2x2 Tablet, 1fr Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-[6px] border border-[#CCE1F1] bg-[#CCE1F1]">
          {AUDIENCE_PROFILES.map((profile, idx) => {
            const Icon = profileIcons[idx] || Cpu;
            return (
              <motion.article
                key={profile.index}
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.56, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col justify-between bg-white p-6 transition-colors duration-300 hover:bg-[#F2F7FB]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#CCE1F1] bg-[#E5F0F8] text-[#0069B8] transition-colors group-hover:border-[#0069B8] group-hover:bg-[#0069B8] group-hover:text-white">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>

                  <p className="mt-5 font-sans text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0069B8]">
                    {profile.rolesSummary}
                  </p>
                  <h3 className="mt-2 font-display text-[20px] font-bold leading-snug tracking-[-0.02em] text-[#08121E]">
                    {profile.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.62] text-[#334A63]">
                    {profile.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Approved 12 Priority Industries — Dual Counter-Scrolling Infinite Sliders */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#08121E]">
              PRIORITY INDUSTRIES REPRESENTED
            </h3>
            <span className="font-sans text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#0069B8]">
              12 ENTERPRISE SECTORS
            </span>
          </div>

          <div className="relative space-y-3.5 overflow-hidden py-1">
            {/* Soft Left & Right Edge Fades */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r from-white via-white/80 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l from-white via-white/80 to-transparent"
              aria-hidden="true"
            />

            {/* Slider Row 1 — Glides Left */}
            <div className="overflow-hidden">
              <div className="marquee-track animate-marquee-left flex w-max">
                {[0, 1].map((dupIdx) => (
                  <div
                    key={dupIdx}
                    aria-hidden={dupIdx === 1}
                    className="flex shrink-0 items-center gap-3.5 pr-3.5"
                  >
                    {topTrackItems.map((sector, idx) => {
                      const Icon = sectorIconMap[sector.icon] || Building2;
                      return (
                        <div
                          key={`row1-${dupIdx}-${idx}-${sector.name}`}
                          className="group flex shrink-0 items-center gap-3.5 rounded-[6px] border border-[#CCE1F1] bg-[#F7F9FC] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_2px_10px_rgba(8,18,30,0.03)] transition-all duration-200 hover:border-[#009EAD] hover:bg-white hover:shadow-[0_6px_18px_rgba(0,105,184,0.09)]"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] border border-[#CCE1F1] bg-[#E5F0F8] text-[#0069B8] transition-all duration-200 group-hover:scale-105 group-hover:border-[#009EAD] group-hover:bg-[#009EAD] group-hover:text-white">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <span className="whitespace-nowrap text-[14px] font-semibold text-[#08121E]">
                            {sector.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Row 2 — Glides Right */}
            <div className="overflow-hidden">
              <div className="marquee-track animate-marquee-right flex w-max">
                {[0, 1].map((dupIdx) => (
                  <div
                    key={dupIdx}
                    aria-hidden={dupIdx === 1}
                    className="flex shrink-0 items-center gap-3.5 pr-3.5"
                  >
                    {bottomTrackItems.map((sector, idx) => {
                      const Icon = sectorIconMap[sector.icon] || Building2;
                      return (
                        <div
                          key={`row2-${dupIdx}-${idx}-${sector.name}`}
                          className="group flex shrink-0 items-center gap-3.5 rounded-[6px] border border-[#CCE1F1] bg-[#F7F9FC] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_2px_10px_rgba(8,18,30,0.03)] transition-all duration-200 hover:border-[#009EAD] hover:bg-white hover:shadow-[0_6px_18px_rgba(0,105,184,0.09)]"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] border border-[#CCE1F1] bg-[#E5F0F8] text-[#0069B8] transition-all duration-200 group-hover:scale-105 group-hover:border-[#009EAD] group-hover:bg-[#009EAD] group-hover:text-white">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <span className="whitespace-nowrap text-[14px] font-semibold text-[#08121E]">
                            {sector.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Centered Sponsorship CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.56, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex justify-center"
        >
          <a
            href={OFFICIAL_LINKS.sponsor}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#F15928] px-7 text-[14.5px] font-semibold text-white shadow-[0_10px_28px_rgba(241,89,40,0.28)] transition-all hover:bg-[#C14720] active:scale-[0.98]"
          >
            <span>Enquire for Sponsorship</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
