import React from 'react';

/**
 * Brand Logo for Intelligent AIOps
 * Precision half-gear & distributed circuit-node emblem in a cyan-to-electric-blue gradient.
 */
export default function BrandLogo({ size = 34, showGlow = true }) {
  const radius = Math.round(size * 0.22);

  return (
    <div
      className="brand-logo-wrapper"
      style={{
        width: size,
        height: size,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }}
    >
      {showGlow && (
        <div
          className="brand-logo-ambient-glow"
          style={{
            position: 'absolute',
            inset: -3,
            borderRadius: radius + 2,
            background:
              'radial-gradient(circle at 30% 30%, rgba(0, 245, 255, 0.34), transparent 60%), radial-gradient(circle at 75% 75%, rgba(37, 99, 235, 0.34), transparent 65%)',
            filter: 'blur(6px)',
            opacity: 0.8,
            zIndex: 0,
            pointerEvents: 'none'
          }}
        />
      )}

      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Intelligent AIOps Logo"
        style={{
          position: 'relative',
          zIndex: 1,
          borderRadius: radius,
          boxShadow: '0 4px 14px rgba(0, 113, 227, 0.26), 0 2px 6px rgba(0, 0, 0, 0.8)'
        }}
      >
        <defs>
          <linearGradient id="aiops-bg" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#111521" />
            <stop offset="100%" stopColor="#080a0f" />
          </linearGradient>

          <linearGradient id="aiops-cyan-blue" x1="14" y1="18" x2="105" y2="102" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00f5ff" />
            <stop offset="50%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>

        {/* Obsidian Squircle Chassis */}
        <rect
          x="1.5"
          y="1.5"
          width="117"
          height="117"
          rx="26"
          fill="url(#aiops-bg)"
          stroke="rgba(56, 189, 248, 0.28)"
          strokeWidth="1.5"
        />

        {/* Half-Gear + Circuit Traces + 5 Terminal Nodes */}
        <g
          stroke="url(#aiops-cyan-blue)"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Left Half-Gear (5 teeth) */}
          <path d="M 56.44 20.65 L 45.46 21.23 L 45.36 31.51 L 36.93 35.26 L 29.23 28.45 L 21.04 36.78 L 27.98 44.37 L 24.26 53.36 L 13.99 53.82 L 13.99 66.18 L 24.26 66.64 L 27.98 75.63 L 21.04 83.22 L 29.23 91.55 L 36.93 84.74 L 45.36 88.49 L 45.46 98.77 L 56.44 99.35" />

          {/* Outer C-Arc -> Node 1 (Top) & Node 5 (Bottom) */}
          <path d="M 69 31.2 L 69 38.5 L 55 38.5 A 21.5 21.5 0 1 0 55 81.5 L 69 81.5 L 69 88.8" />

          {/* Inner C-Arc -> Node 2 & Node 4 */}
          <path d="M 85 39.5 L 78 39.5 L 78 48 L 55 48 A 12 12 0 1 0 55 72 L 78 72 L 78 80.5 L 85 80.5" />

          {/* Center Straight Trace -> Node 3 */}
          <line x1="55" y1="60" x2="91" y2="60" />

          {/* Five Terminal Nodes */}
          <circle cx="69" cy="25.2" r="6" />
          <circle cx="91" cy="39.5" r="6" />
          <circle cx="97" cy="60" r="6" />
          <circle cx="91" cy="80.5" r="6" />
          <circle cx="69" cy="94.8" r="6" />
        </g>
      </svg>
    </div>
  );
}
