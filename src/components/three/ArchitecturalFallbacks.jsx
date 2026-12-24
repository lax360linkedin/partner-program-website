import React from 'react';

/**
 * Lightweight, bespoke architectural SVG blueprints shown on mobile, low-power devices,
 * prefers-reduced-motion, or when WebGL is unavailable — unique to each page concept.
 */
export function ArchitecturalFallback({ variant = 'ecosystem', label = 'LAX360 Architectural Visual' }) {
  const strokeMain = {
    ecosystem: '#D4B475',
    authorized: '#7FA9EB',
    referral: '#5FD1BA',
    franchise: '#D4B475',
    'software-it': '#6BA8F5',
    'ai-automation': '#A695F5',
    'education-training': '#6DC7A8',
    'digital-marketing': '#EB9466',
  }[variant] || '#D4B475';

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-sm p-4">
      <svg
        viewBox="0 0 420 300"
        className="h-full max-h-[320px] w-full max-w-[440px]"
        role="img"
        aria-label={label}
      >
        <defs>
          <pattern id={`grid-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="420" height="300" fill={`url(#grid-${variant})`} />

        {variant === 'ecosystem' && (
          <g fill="none" stroke={strokeMain} strokeWidth="1.2">
            <ellipse cx="210" cy="162" rx="158" ry="86" strokeOpacity="0.3" />
            <ellipse cx="210" cy="162" rx="104" ry="56" strokeOpacity="0.55" />
            <path d="M210 66 L244 100 L236 164 L210 184 L184 164 L176 100 Z" fill="rgba(212,180,117,0.14)" />
            <rect x="198" y="96" width="24" height="72" fill="rgba(212,180,117,0.22)" />
            <circle cx="116" cy="144" r="14" strokeOpacity="0.75" />
            <circle cx="304" cy="144" r="14" strokeOpacity="0.75" />
            <circle cx="210" cy="216" r="14" strokeOpacity="0.75" />
            <line x1="210" y1="162" x2="116" y2="144" strokeOpacity="0.35" />
            <line x1="210" y1="162" x2="304" y2="144" strokeOpacity="0.35" />
            <line x1="210" y1="162" x2="210" y2="216" strokeOpacity="0.35" />
          </g>
        )}

        {variant === 'authorized' && (
          <g fill="none" stroke={strokeMain} strokeWidth="1.3">
            <polygon points="48,185 162,155 162,210 48,240" fill="rgba(127,169,235,0.12)" />
            <polygon points="258,155 372,185 372,240 258,210" fill="rgba(212,180,117,0.12)" />
            <line x1="162" y1="170" x2="258" y2="170" stroke="#D4B475" strokeWidth="2" />
            <line x1="162" y1="185" x2="258" y2="185" strokeOpacity="0.5" />
            <rect x="135" y="75" width="150" height="75" strokeOpacity="0.45" />
            <line x1="185" y1="75" x2="185" y2="150" strokeOpacity="0.3" />
            <line x1="235" y1="75" x2="235" y2="150" strokeOpacity="0.3" />
          </g>
        )}

        {variant === 'referral' && (
          <g fill="none" stroke={strokeMain} strokeWidth="1.3">
            <ellipse cx="210" cy="222" rx="165" ry="26" strokeOpacity="0.25" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={62 + i * 62}
                y={192 - i * 16}
                width="48"
                height="12"
                rx="2"
                fill="rgba(95,209,186,0.16)"
              />
            ))}
            <path d="M 86 192 Q 210 60 334 128" stroke="#E5CFA0" strokeWidth="1.5" strokeDasharray="4 4" />
          </g>
        )}

        {variant === 'franchise' && (
          <g fill="none" stroke={strokeMain} strokeWidth="1.25">
            <polygon points="40,224 210,174 380,224 210,264" fill="rgba(212,180,117,0.08)" />
            <rect x="92" y="102" width="136" height="92" fill="rgba(212,180,117,0.12)" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1={108 + i * 20} y1="102" x2={108 + i * 20} y2="194" strokeOpacity="0.45" />
            ))}
            <rect x="242" y="128" width="84" height="66" fill="rgba(255,255,255,0.05)" />
            <line x1="80" y1="98" x2="238" y2="98" stroke="#E5CFA0" strokeWidth="2.5" />
          </g>
        )}

        {variant === 'software-it' && (
          <g fill="none" stroke={strokeMain} strokeWidth="1.3">
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={86 + i * 52}
                y={78 + (i % 2) * 14}
                width="36"
                height="136"
                rx="2"
                fill="rgba(107,168,245,0.14)"
              />
            ))}
            <line x1="66" y1="228" x2="354" y2="228" strokeOpacity="0.6" strokeWidth="2" />
            <line x1="86" y1="62" x2="334" y2="62" stroke="#D4B475" strokeDasharray="5 4" strokeOpacity="0.7" />
          </g>
        )}

        {variant === 'ai-automation' && (
          <g fill="none" stroke={strokeMain} strokeWidth="1.4">
            <path d="M40,95 L165,95 L235,148 L380,148" />
            <path d="M40,150 L165,150 L235,150 L380,150" stroke="#E5CFA0" />
            <path d="M40,205 L165,205 L235,152 L380,152" />
            <rect x="150" y="72" width="30" height="156" fill="rgba(166,149,245,0.15)" />
            <polygon points="222,126 248,150 222,174" fill="rgba(229,207,160,0.22)" />
          </g>
        )}

        {variant === 'education-training' && (
          <g fill="none" stroke={strokeMain} strokeWidth="1.3">
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d={`M ${60 + i * 24} ${212 - i * 22} Q 210 ${248 - i * 22} ${360 - i * 24} ${212 - i * 22}`}
                strokeWidth="2.4"
                strokeOpacity={0.35 + i * 0.16}
              />
            ))}
            <rect x="164" y="72" width="92" height="46" fill="rgba(212,180,117,0.14)" />
          </g>
        )}

        {variant === 'digital-marketing' && (
          <g fill="none" stroke={strokeMain} strokeWidth="1.3">
            <rect x="64" y="106" width="118" height="90" transform="rotate(-6 123 151)" fill="rgba(235,148,102,0.14)" />
            <rect x="154" y="88" width="128" height="98" fill="rgba(212,180,117,0.14)" />
            <rect x="256" y="114" width="102" height="82" transform="rotate(7 307 155)" fill="rgba(140,36,64,0.25)" />
            <line x1="60" y1="234" x2="360" y2="234" strokeOpacity="0.45" />
          </g>
        )}
      </svg>
      <span
        className="pointer-events-none absolute bottom-3 left-3 right-3 text-center text-[10px] font-semibold uppercase tracking-[0.16em] opacity-80"
        style={{ color: strokeMain }}
      >
        {label}
      </span>
    </div>
  );
}
