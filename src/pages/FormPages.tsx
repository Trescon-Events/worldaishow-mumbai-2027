import React from 'react';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import type { FormPageConfig } from '../data/innerPagesData';
import { HubspotFormCard } from '../components/inner/HubspotFormCard';
import { DigitalPulsePatternBg, VortexExtended } from '../components/BrandElements';
import { AppLink } from '../router/Router';

export const EnquiryOrOnboardingPage: React.FC<{ config: FormPageConfig }> = ({ config }) => {
  return (
    <section className="relative min-h-screen w-full overflow-x-clip bg-[#08121E] text-white">
      {/* Subtle Ambient Backdrop + Official Digital Pulse Pattern & Vortex-Extended Sweep */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <DigitalPulsePatternBg theme="dark" className="opacity-[0.11]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(880px circle at 14% 12%, rgba(0, 105, 184, 0.22), transparent 62%), radial-gradient(760px circle at 88% 22%, rgba(0, 158, 173, 0.14), transparent 64%)',
          }}
        />
        <VortexExtended
          theme="dark"
          className="hidden md:block absolute -right-[8%] top-8 w-[82%] max-w-[1160px] opacity-[0.18]"
          style={{
            WebkitMaskImage:
              'linear-gradient(115deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.72) 55%, rgba(0,0,0,1) 100%)',
            maskImage:
              'linear-gradient(115deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.72) 55%, rgba(0,0,0,1) 100%)',
          }}
        />
      </div>

      {/* Centered Container Page Content — Clean Borderless In-Page Flow */}
      <div className="relative z-10 mx-auto w-full max-w-[1080px] px-5 sm:px-8 lg:px-10 pt-[96px] sm:pt-[112px] lg:pt-[120px] pb-16 sm:pb-24">
        {config.showBackHome && (
          <div className="mb-6">
            <AppLink
              to="/"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#99C3E3] transition-colors hover:text-[#33B1BD]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </AppLink>
          </div>
        )}

        <div className="flex w-full flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#33B1BD]">
            <span className="h-[2px] w-5 bg-[#009EAD]" aria-hidden="true" />
            <span>{config.eyebrow}</span>
          </span>

          <div className="flex flex-wrap items-center gap-5 text-[12.5px] font-semibold text-[#CCE1F1]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#F15928]" aria-hidden="true" />
              <span>20–21 April 2027</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#F15928]" aria-hidden="true" />
              <span>Mumbai, India</span>
            </span>
          </div>
        </div>

        <h1 className="mt-4 font-display text-[30px] sm:text-[40px] lg:text-[48px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
          {config.headingLead}{' '}
          <span className="text-[#33B1BD]">{config.headingAccent}</span>
        </h1>
        <p className="mt-3.5 max-w-[78ch] text-[15px] sm:text-[16.5px] leading-[1.66] text-[#CCE1F1]">
          {config.description}
        </p>

        {/* Form Directly in Page Flow — Zero Wrapper Box or Border */}
        <div className="mt-10 w-full">
          <HubspotFormCard
            portalId={config.portalId}
            formId={config.formId}
            region={config.region}
          />
        </div>
      </div>
    </section>
  );
};
