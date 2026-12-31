import React, { useState } from 'react';
import { comparisonRows } from '../../data/comparisonData';

export function ComparisonMatrix({ compact = false }) {
  const [mobileModel, setMobileModel] = useState('authorized');
  const rows = compact ? comparisonRows.slice(0, 7) : comparisonRows;

  return (
    <div>
      {/* Mobile / Small Tablet Switcher */}
      <div className="mb-5 flex gap-1.5 rounded-sm border border-navy-950/10 bg-ivory-100 p-1 md:hidden">
        {[
          { id: 'authorized', label: 'Authorized' },
          { id: 'referral', label: 'Referral' },
          { id: 'franchise', label: 'Franchise' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobileModel(tab.id)}
            className={`flex-1 rounded-sm py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
              mobileModel === tab.id
                ? 'bg-navy-950 text-ivory-50'
                : 'text-navy-900/70 hover:text-navy-950'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Mobile View */}
      <div className="divide-y divide-navy-950/10 rounded-sm border border-navy-950/10 bg-white md:hidden">
        {rows.map((row) => (
          <div key={row.criterion} className="p-4">
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
              {row.criterion}
            </div>
            <div className="mt-1.5 text-sm leading-relaxed text-navy-950">
              {row[mobileModel]}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden overflow-x-auto rounded-sm border border-navy-950/12 bg-white md:block">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-navy-950/12 bg-navy-950 text-ivory-50">
              <th className="w-[22%] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory-200/75">
                Dimension
              </th>
              <th className="w-[26%] border-l border-ivory-50/10 px-6 py-4 font-display text-xl font-semibold text-[#A8CAFF]">
                Authorized Partner
              </th>
              <th className="w-[26%] border-l border-ivory-50/10 px-6 py-4 font-display text-xl font-semibold text-[#8BE2CF]">
                Referral Partner
              </th>
              <th className="w-[26%] border-l border-ivory-50/10 px-6 py-4 font-display text-xl font-semibold text-champagne-300">
                Franchise
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-950/10 text-sm">
            {rows.map((row) => (
              <tr key={row.criterion} className="transition-colors hover:bg-ivory-100/60">
                <td className="px-6 py-4 font-semibold text-navy-950">{row.criterion}</td>
                <td className="border-l border-navy-950/5 px-6 py-4 leading-relaxed text-navy-900/80">
                  {row.authorized}
                </td>
                <td className="border-l border-navy-950/5 px-6 py-4 leading-relaxed text-navy-900/80">
                  {row.referral}
                </td>
                <td className="border-l border-navy-950/5 px-6 py-4 leading-relaxed text-navy-900/80">
                  {row.franchise}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
