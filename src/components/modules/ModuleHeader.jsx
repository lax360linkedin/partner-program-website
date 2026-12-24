import React from 'react';

/**
 * Consistent executive Module Header ensuring every major section has:
 * - Clear module name (eyebrow label)
 * - Strong editorial main heading
 * - Meaningful supporting description
 * - Optional right-side action / pill slot
 */
export function ModuleHeader({
  moduleName,
  heading,
  description,
  accentHex = '#C49A4B',
  dark = false,
  aside = null,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col justify-between gap-6 border-b pb-8 lg:flex-row lg:items-end ${
        dark ? 'border-ivory-50/15' : 'border-navy-950/12'
      } ${className}`}
    >
      <div className="max-w-3xl">
        <span className="eyebrow-label" style={{ color: accentHex }}>
          {moduleName}
        </span>
        <h2
          className={`mt-3 font-display text-4xl font-semibold leading-[1.06] sm:text-5xl ${
            dark ? 'text-ivory-50' : 'text-navy-950'
          }`}
        >
          {heading}
        </h2>
        {description && (
          <p
            className={`mt-3.5 max-w-2xl text-sm leading-relaxed sm:text-base ${
              dark ? 'text-ivory-200/75' : 'text-navy-900/75'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}
