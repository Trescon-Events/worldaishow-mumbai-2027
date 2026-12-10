import React from 'react';

interface BrandElementProps {
  theme?: 'dark' | 'light';
  className?: string;
}

/**
 * Pattern 01: Digital Pulse (Brand Book pp. 35–36, 60, 65–66)
 * Low-contrast concentric dashed rings evoking structured intelligence and signal resonance.
 */
export const DigitalPulseRings: React.FC<BrandElementProps> = ({
  theme = 'light',
  className = '',
}) => {
  const strokeColor = theme === 'dark' ? '#009EAD' : '#0069B8';
  const rings = [
    { r: 44, dash: '10 9', opacity: theme === 'dark' ? 0.34 : 0.2 },
    { r: 78, dash: '6 8', opacity: theme === 'dark' ? 0.28 : 0.16 },
    { r: 112, dash: '14 10', opacity: theme === 'dark' ? 0.24 : 0.14 },
    { r: 146, dash: '4 8', opacity: theme === 'dark' ? 0.2 : 0.12 },
    { r: 180, dash: '18 12', opacity: theme === 'dark' ? 0.16 : 0.1 },
    { r: 214, dash: '3 6', opacity: theme === 'dark' ? 0.14 : 0.08 },
  ];

  return (
    <svg
      viewBox="0 0 460 460"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {rings.map((ring) => (
        <circle
          key={ring.r}
          cx="230"
          cy="230"
          r={ring.r}
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeDasharray={ring.dash}
          strokeLinecap="round"
          opacity={ring.opacity}
        />
      ))}
    </svg>
  );
};

/**
 * Isometric Angles of Data Vortex (Brand Book pp. 40–41, 66)
 * Tilted orbital dot-spiral radiating outward in Signal Teal / Sovereign Blue.
 */
export const IsometricDataVortex: React.FC<BrandElementProps> = ({
  theme = 'dark',
  className = '',
}) => {
  const dots: Array<{ cx: number; cy: number; rx: number; ry: number; opacity: number; fill: string }> = [];
  const arms = 6;
  const steps = 11;

  for (let arm = 0; arm < arms; arm++) {
    const baseAngle = (arm / arms) * Math.PI * 2;
    for (let s = 0; s < steps; s++) {
      const t = s / (steps - 1);
      const angle = baseAngle + t * 1.45;
      const radiusX = 72 + t * 142;
      const radiusY = 44 + t * 88;
      // Rotate ellipse in 2D isometric plane (-28deg)
      const tilt = -0.49;
      const ux = Math.cos(angle) * radiusX;
      const uy = Math.sin(angle) * radiusY;
      const cx = 240 + ux * Math.cos(tilt) - uy * Math.sin(tilt);
      const cy = 175 + ux * Math.sin(tilt) + uy * Math.cos(tilt);
      const size = 2.1 + Math.sin(t * Math.PI) * 5.2;
      const fill =
        theme === 'dark'
          ? s % 2 === 0
            ? '#009EAD'
            : '#3387C6'
          : s % 2 === 0
            ? '#0069B8'
            : '#009EAD';
      const opacity = (theme === 'dark' ? 0.36 : 0.22) * (0.45 + 0.55 * Math.sin(t * Math.PI));
      dots.push({
        cx: Number(cx.toFixed(1)),
        cy: Number(cy.toFixed(1)),
        rx: Number((size * 1.18).toFixed(1)),
        ry: Number((size * 0.78).toFixed(1)),
        opacity: Number(opacity.toFixed(2)),
        fill,
      });
    }
  }

  return (
    <svg
      viewBox="0 0 480 350"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {dots.map((d, idx) => (
        <ellipse
          key={idx}
          cx={d.cx}
          cy={d.cy}
          rx={d.rx}
          ry={d.ry}
          fill={d.fill}
          opacity={d.opacity}
          transform={`rotate(-28 ${d.cx} ${d.cy})`}
        />
      ))}
    </svg>
  );
};

/**
 * Pattern 02: Data Vortex Repeating Tile (Brand Book pp. 37–38)
 * Subtle geometric spiral-dot backdrop for section surfaces & dividers.
 */
export const DataVortexTileBg: React.FC<BrandElementProps> = ({
  theme = 'light',
  className = '',
}) => {
  const color = theme === 'dark' ? '#33B1BD' : '#0069B8';
  const baseOpacity = theme === 'dark' ? 0.08 : 0.065;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full select-none ${className}`}
      style={{ opacity: baseOpacity }}
    >
      <defs>
        <pattern id={`vortex-tile-${theme}`} width="120" height="120" patternUnits="userSpaceOnUse">
          <circle cx="60" cy="60" r="18" stroke={color} strokeWidth="1" fill="none" opacity="0.55" />
          <circle
            cx="60"
            cy="60"
            r="32"
            stroke={color}
            strokeWidth="1.5"
            strokeDasharray="2 6"
            fill="none"
            opacity="0.7"
          />
          <circle
            cx="60"
            cy="60"
            r="46"
            stroke={color}
            strokeWidth="2"
            strokeDasharray="2.5 8"
            fill="none"
            opacity="0.85"
          />
          <path
            d="M0 0 Q14 14 0 28 M120 0 Q106 14 120 28 M0 120 Q14 106 0 92 M120 120 Q106 106 120 92"
            stroke={color}
            strokeWidth="0.9"
            fill="none"
            opacity="0.45"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#vortex-tile-${theme})`} />
    </svg>
  );
};

/**
 * Motion-Blurred Vortex Dot Streak (Brand Book p. 40, p. 66)
 * Used sparingly as an extended ambient accent on dark institutional compositions.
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
