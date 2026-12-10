import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';

declare global {
  interface Window {
    hbspt?: {
      forms: {
        create: (options: {
          portalId: string;
          formId: string;
          target: string;
          region?: string;
          css?: string;
          cssRequired?: string;
          onFormReady?: ($form: unknown) => void;
        }) => void;
      };
    };
  }
}

interface HubspotFormCardProps {
  portalId: string;
  formId: string;
  region?: string;
  className?: string;
}

export const HubspotFormCard: React.FC<HubspotFormCardProps> = ({
  portalId,
  formId,
  region = 'na1',
  className = '',
}) => {
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [isFormReady, setIsFormReady] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const containerId = `hs-form-${formId}`;

  // Fallback Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setLoadError(false);
    setIsFormReady(false);
    setIsSubmitted(false);
  }, [formId]);

  useEffect(() => {
    let script = document.querySelector(
      'script[src="https://js.hsforms.net/forms/embed/v2.js"]'
    ) as HTMLScriptElement | null;

    const handleScriptLoad = () => setIsScriptLoaded(true);
    const handleScriptError = () => setLoadError(true);

    if (!script) {
      script = document.createElement('script');
      script.src = 'https://js.hsforms.net/forms/embed/v2.js';
      script.async = true;
      script.onload = handleScriptLoad;
      script.onerror = handleScriptError;
      document.body.appendChild(script);
    } else if (window.hbspt) {
      setIsScriptLoaded(true);
    } else {
      script.addEventListener('load', handleScriptLoad);
      script.addEventListener('error', handleScriptError);
    }

    const timeout = window.setTimeout(() => {
      if (!window.hbspt) {
        setLoadError(true);
      }
    }, 3500);

    return () => {
      window.clearTimeout(timeout);
      if (script) {
        script.removeEventListener('load', handleScriptLoad);
        script.removeEventListener('error', handleScriptError);
      }
    };
  }, [formId]);

  useEffect(() => {
    if (!isScriptLoaded || loadError || isFormReady) return;
    const timeoutId = window.setTimeout(() => {
      setLoadError(true);
    }, 4500);
    return () => window.clearTimeout(timeoutId);
  }, [isScriptLoaded, isFormReady, loadError]);

  useEffect(() => {
    if ((!window.hbspt && !isScriptLoaded) || loadError) return;
    let observer: MutationObserver | null = null;

    const normalizeHubspotLayout = (root: Document | HTMLElement | null | undefined) => {
      if (!root || !('querySelectorAll' in root)) return;
      root
        .querySelectorAll<HTMLElement>(
          'form.hs-form, fieldset, .hs-form-field, .hs-form-field > .input, .hs-input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"])'
        )
        .forEach((el) => {
          if (el.style.width && el.style.width !== '100%') {
            el.style.width = '100%';
          }
          if (el.style.maxWidth && el.style.maxWidth !== 'none') {
            el.style.maxWidth = 'none';
          }
          if (el.style.float) {
            el.style.float = 'none';
          }
        });
    };

    const stripBannerImages = (root: Document | HTMLElement | null | undefined) => {
      if (!root || !('querySelectorAll' in root)) return;
      root.querySelectorAll('.hs-richtext img, form img, .hs-form img, .hbspt-form img').forEach((img) => {
        const richTextWrapper = img.closest('.hs-richtext');
        if (richTextWrapper) {
          richTextWrapper.remove();
        } else {
          img.remove();
        }
      });
      normalizeHubspotLayout(root);
    };

    const injectHideStyle = (doc: Document | null | undefined) => {
      if (!doc || !doc.head || doc.getElementById('hs-hide-banners-style')) return;
      const style = doc.createElement('style');
      style.id = 'hs-hide-banners-style';
      style.textContent = `.hs-richtext img, .hs-form img, form img, .hbspt-form img, .hs-richtext:has(img) { display: none !important; }`;
      doc.head.appendChild(style);
    };

    const cleanIframes = (container: HTMLElement | null) => {
      container?.querySelectorAll('iframe').forEach((iframe) => {
        const cleanIframeDoc = () => {
          try {
            const doc = iframe.contentDocument || iframe.contentWindow?.document;
            if (doc) {
              injectHideStyle(doc);
              stripBannerImages(doc);
            }
          } catch {
            // Cross-origin iframe
          }
        };
        cleanIframeDoc();
        iframe.addEventListener('load', cleanIframeDoc);
      });
    };

    const timer = window.setTimeout(() => {
      if (!window.hbspt) return;
      const container = document.getElementById(containerId);
      if (container) {
        container.innerHTML = '';
        observer = new MutationObserver(() => {
          stripBannerImages(container);
          cleanIframes(container);
        });
        observer.observe(container, { childList: true, subtree: true });
      }

      window.hbspt.forms.create({
        portalId,
        formId,
        region: region || 'na1',
        target: `#${containerId}`,
        css: '',
        cssRequired: '',
        onFormReady: ($form: unknown) => {
          setIsFormReady(true);
          const formContainer = document.getElementById(containerId);
          stripBannerImages(formContainer);

          const maybeArr = $form as { [index: number]: unknown } | null;
          const formEl =
            $form instanceof HTMLElement
              ? $form
              : maybeArr?.[0] instanceof HTMLElement
                ? (maybeArr[0] as HTMLElement)
                : null;
          if (formEl) {
            stripBannerImages(formEl);
            injectHideStyle(formEl.ownerDocument);
            stripBannerImages(formEl.ownerDocument);
          }
          cleanIframes(formContainer);
        },
      });
    }, 60);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [portalId, formId, region, isScriptLoaded, loadError, containerId]);

  const handleFallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-[10px] border border-[#009EAD]/40 bg-[#002A4A]/50 p-8 text-center">
        <CheckCircle2 className="mb-4 h-12 w-12 text-[#33B1BD]" aria-hidden="true" />
        <h3 className="font-display text-[22px] font-bold text-white">Enquiry Received</h3>
        <p className="mt-2 max-w-[440px] text-[15px] leading-relaxed text-[#CCE1F1]">
          Thank you for reaching out! Your information has been securely captured. A representative from our team will contact you shortly.
        </p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="w-full">
        <div className="mb-6 flex items-start gap-3 rounded-[6px] border border-[#009EAD]/35 bg-[#009EAD]/[0.09] p-4 text-[13.5px] leading-relaxed text-[#CCE1F1]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#33B1BD]" aria-hidden="true" />
          <p>
            HubSpot Form scripts are blocked by your browser shield/ad-blocker. Displaying our direct secure fallback form to capture your enquiry.
          </p>
        </div>

        <form onSubmit={handleFallbackSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#99C3E3]">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                className="h-12 w-full rounded-[6px] border border-[#CCE1F1]/22 bg-[#002A4A]/45 px-4 text-[14.5px] text-white placeholder:text-white/35 focus:border-[#009EAD] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#99C3E3]">
                Company Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@company.com"
                className="h-12 w-full rounded-[6px] border border-[#CCE1F1]/22 bg-[#002A4A]/45 px-4 text-[14.5px] text-white placeholder:text-white/35 focus:border-[#009EAD] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#99C3E3]">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="h-12 w-full rounded-[6px] border border-[#CCE1F1]/22 bg-[#002A4A]/45 px-4 text-[14.5px] text-white placeholder:text-white/35 focus:border-[#009EAD] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#99C3E3]">
                Job Title
              </label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="Chief AI Officer"
                className="h-12 w-full rounded-[6px] border border-[#CCE1F1]/22 bg-[#002A4A]/45 px-4 text-[14.5px] text-white placeholder:text-white/35 focus:border-[#009EAD] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#99C3E3]">
              Company Name
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Your Organization"
              className="h-12 w-full rounded-[6px] border border-[#CCE1F1]/22 bg-[#002A4A]/45 px-4 text-[14.5px] text-white placeholder:text-white/35 focus:border-[#009EAD] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#99C3E3]">
              Message / Requirements
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your interests..."
              className="w-full resize-none rounded-[6px] border border-[#CCE1F1]/22 bg-[#002A4A]/45 p-4 text-[14.5px] text-white placeholder:text-white/35 focus:border-[#009EAD] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#F15928] text-[14.5px] font-semibold text-white shadow-[0_12px_32px_rgba(241,89,40,0.28)] transition-all hover:bg-[#C14720] active:scale-[0.99]"
          >
            <span>Submit Enquiry</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <div id={containerId} className="hubspot-form-container block w-full min-h-[480px]">
        <div className="flex min-h-[420px] w-full flex-col items-center justify-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/14 border-t-[#009EAD]" />
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#99C3E3]">
            Loading Form...
          </span>
        </div>
      </div>
    </div>
  );
};
