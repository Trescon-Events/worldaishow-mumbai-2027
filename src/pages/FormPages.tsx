import React from 'react';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import type { FormPageConfig } from '../data/innerPagesData';
import { HubspotFormCard } from '../components/inner/HubspotFormCard';
import { AnimatedVortex } from '../components/AnimatedVortex';
import { ScrollReveal } from '../components/ScrollReveal';
import { AppLink } from '../router/Router';

export const EnquiryOrOnboardingPage: React.FC<{ config: FormPageConfig }> = ({ config }) => {
  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-[#030814] pt-[112px] sm:pt-[132px] pb-20 sm:pb-24 text-white">
      {/* Subtle Cobalt-Gold Ambient Backdrop + Animated Brandbook Vortex */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(680px circle at 20% 15%, rgba(0, 105, 184, 0.16), transparent 65%), radial-gradient(620px circle at 82% 28%, rgba(244, 197, 66, 0.08), transparent 65%)',
          }}
        />
        <AnimatedVortex
          theme="dark"
          speed={1.2}
          className="ml-auto w-[72%] max-w-[780px] translate-x-[12%] -translate-y-[6%] opacity-70"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[960px] px-4 sm:px-8">
        {config.showBackHome && (
          <div className="mb-6">
            <AppLink
              to="/"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#9FB0C9] transition-colors hover:text-[#F4C542]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </AppLink>
          </div>
        )}

        <ScrollReveal y={24}>
          <div className="relative overflow-hidden rounded-[12px] border border-[#F4C542]/38 bg-gradient-to-br from-[#0B1830]/95 via-[#071124]/98 to-[#030814]/98 p-6 sm:p-10 lg:p-12 shadow-[0_32px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            {/* Gold top hairline */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#F4C542] via-[#F4C542]/45 to-transparent"
              aria-hidden="true"
            />

            <div className="mb-8 border-b border-white/10 pb-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F4C542]">
                  <span className="h-[2px] w-4 bg-[#F4C542]" aria-hidden="true" />
                  <span>{config.eyebrow}</span>
                </span>

                <div className="flex flex-wrap items-center gap-4 text-[12px] font-semibold text-[#A8BEDB]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#F4C542]" aria-hidden="true" />
                    <span>20–21 April 2027</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#F4C542]" aria-hidden="true" />
                    <span>Mumbai, India</span>
                  </span>
                </div>
              </div>

              <h1 className="mt-4 font-display text-[28px] sm:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                {config.headingLead}{' '}
                <span className="text-[#F4C542]">{config.headingAccent}</span>
              </h1>
              <p className="mt-3.5 max-w-[66ch] text-[15px] sm:text-[16px] leading-[1.66] text-[#C2D0E3]">
                {config.description}
              </p>
            </div>

            <HubspotFormCard
              portalId={config.portalId}
              formId={config.formId}
              region={config.region}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
