import React from 'react';
import { SpotlightCard } from '../motion/MotionPrimitives';

/**
 * Multi-phase Launch / Onboarding Roadmap inspired by reference 5-phase flow.
 */
export function PhaseRoadmap({ eyebrow, title, phases = [], accentHex = '#C49A4E' }) {
  return (
    <div>
      <span className="eyebrow-label" style={{ color: accentHex }}>
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-4xl font-semibold text-navy-950 sm:text-5xl">
        {title}
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
        {phases.map((p, idx) => (
          <SpotlightCard
            key={p.phase}
            glowColor={`${accentHex}20`}
            className="flex flex-col rounded-sm border border-navy-950/12 bg-white p-6"
          >
            <div className="flex items-center justify-between border-b border-navy-950/10 pb-3">
              <span
                className="font-mono text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: accentHex }}
              >
                Phase 0{idx + 1}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-navy-900/55">
                {p.stepsRange}
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-semibold text-navy-950">{p.phase}</h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-navy-900/75">
              {p.items.map((it) => (
                <li key={it} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: accentHex }}
                    aria-hidden="true"
                  />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
