import React from 'react';
import { assetUrl } from '../utils/assetUrl';

interface BrandElementProps {
  theme?: 'dark' | 'light';
  className?: string;
  style?: React.CSSProperties;
}

const withDefaultOpacity = (className: string, fallback: string) =>
  /\bopacity-/.test(className) ? className : `${fallback} ${className}`.trim();

/**
 * Official Brand Asset: Digital-Pulse.svg
 * Concentric Signal Teal & Sovereign Blue dashed resonance emblem.
 * Applied at refined opacity (10%–20% per Design Element Guidelines) with radial feathering.
 */
export const DigitalPulseRings: React.FC<BrandElementProps> = ({
  theme = 'light',
  className = '',
  style,
}) => (
  <img
    src={assetUrl('/images/brand/digital-pulse.svg')}
    alt=""
    aria-hidden="true"
    width={469}
    height={469}
    loading="lazy"
    decoding="async"
    style={{
      WebkitMaskImage: 'radial-gradient(circle at center, rgba(0,0,0,0.92) 48%, rgba(0,0,0,0) 98%)',
      maskImage: 'radial-gradient(circle at center, rgba(0,0,0,0.92) 48%, rgba(0,0,0,0) 98%)',
      ...style,
    }}
    className={`pointer-events-none select-none object-contain ${
      theme === 'dark' ? 'mix-blend-screen' : ''
    } ${withDefaultOpacity(className, theme === 'dark' ? 'opacity-[0.18]' : 'opacity-[0.13]')}`}
  />
);

/**
 * Official Brand Asset: Vortex-Skew.svg
 * Isometric skewed Signal Teal halftone Data Vortex (527x308).
 */
export const IsometricDataVortex: React.FC<BrandElementProps> = ({
  theme = 'dark',
  className = '',
  style,
}) => (
  <img
    src={assetUrl('/images/brand/vortex-skew.svg')}
    alt=""
    aria-hidden="true"
    width={527}
    height={308}
    loading="lazy"
    decoding="async"
    style={style}
    className={`pointer-events-none select-none object-contain ${
      theme === 'dark' ? 'mix-blend-screen' : ''
    } ${withDefaultOpacity(className, theme === 'dark' ? 'opacity-[0.20]' : 'opacity-[0.16]')}`}
  />
);

/**
 * Official Brand Asset: Vortex-Element.svg
 * Circular 6-arm Signal Teal halftone Data Vortex spiral (1470x1467).
 */
export const VortexElement: React.FC<BrandElementProps> = ({
  theme = 'dark',
  className = '',
  style,
}) => (
  <img
    src={assetUrl('/images/brand/vortex-element.svg')}
    alt=""
    aria-hidden="true"
    width={1470}
    height={1467}
    loading="lazy"
    decoding="async"
    style={style}
    className={`pointer-events-none select-none object-contain ${
      theme === 'dark' ? 'mix-blend-screen' : ''
    } ${withDefaultOpacity(className, theme === 'dark' ? 'opacity-[0.18]' : 'opacity-[0.14]')}`}
  />
);

/**
 * Official Brand Asset: Vortex-Extended.svg
 * Panoramic sweeping perspective halftone Data Vortex ribbon (2174x1143).
 */
export const VortexExtended: React.FC<BrandElementProps & { eager?: boolean }> = ({
  theme = 'dark',
  className = '',
  style,
  eager = false,
}) => (
  <img
    src={assetUrl('/images/brand/vortex-extended.svg')}
    alt=""
    aria-hidden="true"
    width={2174}
    height={1143}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
    style={style}
    className={`pointer-events-none select-none max-w-none ${
      theme === 'dark' ? 'mix-blend-screen' : ''
    } ${withDefaultOpacity(className, theme === 'dark' ? 'opacity-[0.20]' : 'opacity-[0.15]')}`}
  />
);

/**
 * Official Brand Pattern 02: Data vortex pattern.svg
 * Full-bleed low-contrast geometric Data Vortex repeating pattern (10%–16% opacity).
 */
export const DataVortexTileBg: React.FC<BrandElementProps> = ({
  theme = 'light',
  className = '',
  style,
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 select-none ${
      theme === 'dark' ? 'mix-blend-screen' : ''
    } ${withDefaultOpacity(className, theme === 'dark' ? 'opacity-[0.14]' : 'opacity-[0.10]')}`}
    style={{
      backgroundImage: `url("${assetUrl('/images/brand/data-vortex-pattern.svg')}")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      ...style,
    }}
  />
);

/**
 * Official Brand Pattern 01: Digital pulse pattern.svg
 * Full-bleed low-contrast concentric dashed Digital Pulse pattern (Sovereign Blue on light, Signal Teal on dark).
 */
export const DigitalPulsePatternBg: React.FC<BrandElementProps> = ({
  theme = 'light',
  className = '',
  style,
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 select-none ${
      theme === 'dark' ? 'mix-blend-screen' : ''
    } ${withDefaultOpacity(className, theme === 'dark' ? 'opacity-[0.16]' : 'opacity-[0.14]')}`}
    style={{
      backgroundImage: `url("${assetUrl(
        theme === 'dark'
          ? '/images/brand/digital-pulse-pattern-dark.svg'
          : '/images/brand/digital-pulse-pattern-light.svg'
      )}")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      ...style,
    }}
  />
);

/**
 * Unified Dark Section Backdrop (Midnight Core #08121E + Digital Pulse Rings + Sovereign/Teal Ambient Glow)
 * Shared across Tickets, Organizer, Footer, Form Pages, and all dark inner page bands.
 */
export const DarkBrandBackdrop: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <DigitalPulsePatternBg theme="dark" className="opacity-[0.14]" />
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(65% 70% at 88% 18%, rgba(0, 105, 184, 0.24), transparent 68%), radial-gradient(45% 55% at 12% 85%, rgba(0, 158, 173, 0.14), transparent 64%)',
      }}
    />
  </div>
);

/**
 * Motion-Blurred Ambient Streak (Brand Book p. 40, p. 66)
 */
export const MotionBlurStreak: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none select-none rounded-full blur-2xl ${className}`}
    style={{
      background:
        'linear-gradient(135deg, rgba(0, 105, 184, 0.42) 0%, rgba(0, 158, 173, 0.32) 55%, transparent 100%)',
    }}
  />
);
