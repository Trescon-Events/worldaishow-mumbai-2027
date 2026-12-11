import React from 'react';
import { ArrowUpRight, Instagram, Linkedin, Youtube } from 'lucide-react';
import { FOOTER_LINKS, OFFICIAL_LINKS, SITE_META } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';
import { ScrollToTopButton } from './ScrollToTopButton';
import { DarkBrandBackdrop } from './BrandElements';
import { useRouter } from '../router/Router';

const FOOTER_EVENT_ROUTES = [
  { label: 'Home', to: '/' },
  { label: 'Attend', to: '/attend' },
  { label: 'Agenda', to: '/agenda' },
  { label: 'Speakers', to: '/speakers' },
  { label: 'Partners', to: '/partners' },
  { label: 'Exhibition', to: '/exhibition' },
  { label: 'Networking', to: '/networking' },
];

const FOOTER_ENQUIRY_ROUTES = [
  { label: 'Book Tickets', to: OFFICIAL_LINKS.delegate },
  { label: 'Apply to Speak', to: '/speaker-enquiry' },
  { label: 'Apply for Partnership', to: '/media-enquiry' },
  { label: 'Enquire for Sponsorship', to: '/sponsorship-enquiry' },
];

const XLogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={`${className ?? ''} scale-[0.88]`}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  linkedin: Linkedin,
  twitter: XLogoIcon,
  instagram: Instagram,
  youtube: Youtube,
};

export const FooterSection: React.FC = () => {
  const { navigate } = useRouter();
  return (
    <>
      <footer
        id="footer"
        className="relative overflow-hidden border-t border-[#009EAD]/35 bg-[#08121E] pt-10 sm:pt-11 pb-14 lg:pb-10 text-[#CCE1F1]"
      >
        <DarkBrandBackdrop />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          {/* Top Footer Bar: Brand Bio + Stacked Horizontal Navigation Rows */}
          <div className="flex flex-col gap-10 pb-12 lg:flex-row lg:items-center lg:justify-between lg:gap-8 xl:gap-12">
            {/* Brand Bio */}
            <ScrollReveal y={22} className="shrink-0">
              <div className="inline-block">
                <div className="w-0 min-w-full">
                  <SmartImage
                    src={SITE_META.logos.heroWhite}
                    fallbackSrc={SITE_META.logos.remoteHeroWhite}
                    alt="World AI Show: The Enterprise Edition — Mumbai"
                    fallbackText="WORLD AI SHOW"
                    fallbackClassName="font-display text-lg font-bold text-white"
                    width={203}
                    height={70}
                    className="block w-[70%] h-auto object-contain"
                  />
                </div>
                <p className="mt-4 whitespace-nowrap text-[13px] sm:text-[14px] leading-[1.55] text-[#99C3E3]">
                  The World&apos;s Longest Running AI Show Series
                </p>
              </div>
            </ScrollReveal>

            {/* Stacked Horizontal Navigation Rows: EVENT & ENQUIRIES */}
            <div className="flex flex-col gap-6">
              <ScrollReveal y={22} delay={0.06}>
                <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                  EVENT
                </h3>
                <ul className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px]">
                  {FOOTER_EVENT_ROUTES.map((link, index) => (
                    <li key={link.label} className="inline-flex items-center gap-x-3">
                      <a
                        href={link.to}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(link.to);
                        }}
                        className="inline-flex items-center text-[#99C3E3] transition-colors hover:text-[#33B1BD]"
                      >
                        {link.label}
                      </a>
                      {index < FOOTER_EVENT_ROUTES.length - 1 && (
                        <span aria-hidden="true" className="select-none text-white/25">
                          |
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal y={22} delay={0.12}>
                <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                  ENQUIRIES
                </h3>
                <ul className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px]">
                  {FOOTER_ENQUIRY_ROUTES.map((item, index) => {
                    const isExternal = /^https?:\/\//i.test(item.to);
                    return (
                      <li key={item.label} className="inline-flex items-center gap-x-3">
                        <a
                          href={item.to}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          onClick={
                            isExternal
                              ? undefined
                              : (e) => {
                                  e.preventDefault();
                                  navigate(item.to);
                                }
                          }
                          className="inline-flex items-center gap-1 text-[#99C3E3] transition-colors hover:text-[#33B1BD]"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                        </a>
                        {index < FOOTER_ENQUIRY_ROUTES.length - 1 && (
                          <span aria-hidden="true" className="select-none text-white/25">
                            |
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </ScrollReveal>
            </div>
          </div>

          {/* Bottom Legal & Social Utility Bar */}
          <ScrollReveal y={16} delay={0.2}>
            <div
              id="footer-bottom-bar"
              className="flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center"
            >
              <p className="text-[12.5px] leading-relaxed text-[#66A5D4]">
                © 2026–2027 World AI Show: Mumbai 2027. All rights reserved. Organised by Trescon
              </p>

              <nav aria-label="Social media links" className="flex items-center gap-2.5">
                {FOOTER_LINKS.socials.map((social) => {
                  const Icon = socialIcons[social.icon] || Linkedin;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#66A5D4]/30 bg-[#002A4A]/45 text-[#CCE1F1] transition-all hover:border-[#009EAD] hover:bg-[#009EAD]/20 hover:text-[#33B1BD]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </nav>
            </div>
          </ScrollReveal>
        </div>
      </footer>

      {/* Isolated Anti-Collision Scroll-to-Top Button (never re-renders Footer) */}
      <ScrollToTopButton />
    </>
  );
};
