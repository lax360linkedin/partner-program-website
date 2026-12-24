import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  RotateCcw,
  ArrowRight,
  AlertTriangle,
  Info,
  TrendingUp,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import {
  franchisePackages,
  referralCalculatorConfig,
  authorizedCalculatorConfig,
} from '../../data/calculatorProfiles';
import { ModuleHeader } from '../modules/ModuleHeader';

const formatINR = (value) => {
  const num = Number.isFinite(value) ? Math.round(value) : 0;
  const sign = num < 0 ? '−' : '';
  return `${sign}₹${Math.abs(num).toLocaleString('en-IN')}`;
};

const formatStatCount = (value) => {
  if (!Number.isFinite(value)) return '0';
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
};

const clampNum = (raw, min, max) => {
  if (raw === '' || raw === null || raw === undefined) return 0;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return 0;
  return Math.max(min, Math.min(max, parsed));
};

/**
 * Smoothly interpolated currency display for real-time executive feedback.
 */
function AnimatedAmount({ value, className = '' }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = Number.isFinite(value) ? value : 0;
    if (start === end) {
      setDisplay(end);
      return;
    }
    const duration = 260;
    const startTime = performance.now();
    let rafId;
    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(start + (end - start) * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevRef.current = end;
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  return <span className={className}>{formatINR(display)}</span>;
}

/**
 * Paired interactive range slider + editable numeric input.
 */
function SliderNumberField({
  id,
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  prefix = '',
  suffix = '',
  helper = '',
  accentClass = 'accent-navy-950',
  dark = false,
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor={id}
          className={`text-xs font-semibold ${dark ? 'text-ivory-100' : 'text-navy-950'}`}
        >
          {label}
        </label>
        <div
          className={`flex items-center overflow-hidden rounded-sm border text-xs font-mono ${
            dark
              ? 'border-ivory-50/20 bg-white/[0.06] text-ivory-50'
              : 'border-navy-950/20 bg-ivory-50 text-navy-950'
          }`}
        >
          {prefix && (
            <span className={`pl-2.5 text-[11px] ${dark ? 'text-ivory-200/60' : 'text-navy-900/55'}`}>
              {prefix}
            </span>
          )}
          <input
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            value={value === 0 ? '' : value}
            placeholder="0"
            aria-label={`${label} numeric input`}
            onChange={(e) => onChange(clampNum(e.target.value, min, max))}
            className="w-28 bg-transparent px-2 py-1.5 text-right font-semibold focus:outline-none sm:w-32"
          />
          {suffix && (
            <span className={`pr-2.5 text-[11px] ${dark ? 'text-ivory-200/60' : 'text-navy-900/55'}`}>
              {suffix}
            </span>
          )}
        </div>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(max, Math.max(min, value))}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`mt-2 h-1.5 w-full cursor-pointer rounded-full ${accentClass}`}
      />
      <div
        className={`mt-1 flex justify-between text-[10px] ${
          dark ? 'text-ivory-200/45' : 'text-navy-900/45'
        }`}
      >
        <span>
          {prefix}
          {min.toLocaleString('en-IN')}
          {suffix}
        </span>
        {helper && <span className="text-center">{helper}</span>}
        <span>
          {prefix}
          {max.toLocaleString('en-IN')}
          {suffix}
        </span>
      </div>
    </div>
  );
}

function CalculatorDisclaimer({ dark = false }) {
  return (
    <p
      className={`mt-4 flex items-start gap-2 rounded-sm border px-3.5 py-3 text-[11px] leading-relaxed ${
        dark
          ? 'border-ivory-50/12 bg-white/[0.03] text-ivory-200/75'
          : 'border-amber-700/20 bg-amber-50 text-amber-950'
      }`}
    >
      <Info
        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${dark ? 'opacity-75' : 'text-amber-700'}`}
        aria-hidden="true"
      />
      <span>
        Investment and earnings figures are indicative estimates. Actual earnings depend on
        business performance, successful conversions, eligible payments, and applicable LAX360
        commercial terms.
      </span>
    </p>
  );
}

/**
 * Simple, responsive horizontal bar visualization.
 */
function ComparisonBars({ rows, dark = false }) {
  const maxVal = Math.max(1, ...rows.map((r) => Math.abs(r.value)));
  return (
    <div className="space-y-3">
      {rows.map((row) => {
        const pct = Math.max(0, Math.min(100, (Math.abs(row.value) / maxVal) * 100));
        return (
          <div key={row.label}>
            <div className="flex items-center justify-between text-[11px]">
              <span className={dark ? 'text-ivory-200/80' : 'text-navy-900/75'}>{row.label}</span>
              <span className={`font-mono font-semibold ${row.textClass || (dark ? 'text-ivory-50' : 'text-navy-950')}`}>
                {formatINR(row.value)}
              </span>
            </div>
            <div
              className={`mt-1.5 h-2.5 w-full overflow-hidden rounded-full ${
                dark ? 'bg-white/10' : 'bg-navy-950/10'
              }`}
            >
              <motion.div
                initial={false}
                animate={{ width: `${row.value === 0 ? 0 : Math.max(2, pct)}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full"
                style={{ backgroundColor: row.color }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 1. REFERRAL PARTNER — COMMISSION & EARNINGS MODULE
 * Two-column layout: Earning Opportunities (left) + Referral Calculator (right)
 * Zero franchise investment, royalty, or office infrastructure fields.
 * ========================================================================== */
export function ReferralEarningsCalculator({ showHeader = true, accentHex = '#0F766E' }) {
  const { defaultInputs, opportunities } = referralCalculatorConfig;
  const [monthlyReferrals, setMonthlyReferrals] = useState(defaultInputs.monthlyReferrals);
  const [conversionRate, setConversionRate] = useState(defaultInputs.conversionRate);
  const [avgBusinessValue, setAvgBusinessValue] = useState(defaultInputs.avgBusinessValue);
  const [commissionRate, setCommissionRate] = useState(defaultInputs.commissionRate);

  const successfulReferrals = (monthlyReferrals * conversionRate) / 100;
  const eligibleBusinessValue = successfulReferrals * avgBusinessValue;
  const commissionPerReferral = (avgBusinessValue * commissionRate) / 100;
  const monthlyCommission = (eligibleBusinessValue * commissionRate) / 100;
  const annualCommission = monthlyCommission * 12;

  const handleReset = () => {
    setMonthlyReferrals(defaultInputs.monthlyReferrals);
    setConversionRate(defaultInputs.conversionRate);
    setAvgBusinessValue(defaultInputs.avgBusinessValue);
    setCommissionRate(defaultInputs.commissionRate);
  };

  return (
    <div id="earnings-calculator" className="scroll-mt-24">
      {showHeader && (
        <ModuleHeader
          moduleName={referralCalculatorConfig.sectionName}
          heading={referralCalculatorConfig.mainHeading}
          description={referralCalculatorConfig.description}
          accentHex={accentHex}
          className="mb-10"
          aside={
            <button
              type="button"
              onClick={handleReset}
              className="btn-outline-dark inline-flex items-center gap-2"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Calculator</span>
            </button>
          }
        />
      )}

      {/* Two-Column Layout (Mobile: Earning Opportunities first, then Calculator) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* LEFT COLUMN — Earning Opportunities */}
        <div className="flex flex-col justify-between rounded-sm border border-teal-800/20 bg-white p-7 shadow-sm sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-start justify-between gap-3 border-b border-navy-950/10 pb-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-800">
                  Earning Opportunities
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950">
                  How Referral Earnings Work
                </h3>
              </div>
              <span className="shrink-0 rounded-sm bg-teal-50 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-teal-900">
                Zero Office Setup
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {opportunities.map((item) => (
                <div key={item.title} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal-800"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-semibold text-navy-950">{item.title}</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-navy-900/70">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-sm bg-teal-950 p-4 text-ivory-50">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7DD3C0]">
              Handled End-to-End by LAX360
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-ivory-200/85">
              LAX360 manages customer consultations, official quotations, sales conversion,
              technical implementation, and service delivery. Eligible commission applies strictly to
              verified conversions and received payments under official policy.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN — Referral Earnings Calculator */}
        <div className="flex flex-col justify-between rounded-sm border border-teal-800/20 bg-white p-7 shadow-sm sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-950/10 pb-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-800">
                  Referral Earnings Calculator
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950">
                  Estimate Your Referral Commissions
                </h3>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-800 hover:text-navy-950"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Calculator
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <SliderNumberField
                  id="ref-referrals"
                  label="Monthly Referrals"
                  value={monthlyReferrals}
                  onChange={setMonthlyReferrals}
                  min={0}
                  max={200}
                  step={1}
                  accentClass="accent-teal-800"
                />
                <SliderNumberField
                  id="ref-conv-rate"
                  label="Expected Conversion Rate"
                  value={conversionRate}
                  onChange={setConversionRate}
                  min={0}
                  max={100}
                  step={1}
                  suffix="%"
                  helper="Statistical conversion expectation"
                  accentClass="accent-teal-800"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <SliderNumberField
                  id="ref-avg-val"
                  label="Average Eligible Business Value"
                  value={avgBusinessValue}
                  onChange={setAvgBusinessValue}
                  min={0}
                  max={1000000}
                  step={5000}
                  prefix="₹"
                  accentClass="accent-teal-800"
                />
                <SliderNumberField
                  id="ref-rate"
                  label="Commission Rate (Provisional)"
                  value={commissionRate}
                  onChange={setCommissionRate}
                  min={0}
                  max={100}
                  step={0.5}
                  suffix="%"
                  helper="Subject to approved policy"
                  accentClass="accent-teal-800"
                />
              </div>
            </div>

            {/* Results Panel */}
            <div className="mt-7 rounded-sm bg-teal-950 p-6 text-ivory-50">
              <div className="grid grid-cols-1 gap-4 border-b border-ivory-50/15 pb-4 sm:grid-cols-3">
                <div>
                  <div className="text-[10px] text-ivory-200/70">
                    Estimated Successful Referrals
                  </div>
                  <div className="mt-1 font-display text-2xl font-semibold text-ivory-50">
                    {formatStatCount(successfulReferrals)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-ivory-200/70">
                    Eligible Monthly Business Value
                  </div>
                  <AnimatedAmount
                    value={eligibleBusinessValue}
                    className="mt-1 block font-mono text-base font-semibold text-ivory-100"
                  />
                </div>
                <div>
                  <div className="text-[10px] text-ivory-200/70">
                    Commission per Successful Referral
                  </div>
                  <AnimatedAmount
                    value={commissionPerReferral}
                    className="mt-1 block font-mono text-base font-semibold text-[#7DD3C0]"
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <div className="text-[11px] text-ivory-200/75">Estimated Monthly Commission</div>
                  <AnimatedAmount
                    value={monthlyCommission}
                    className="mt-1 block font-display text-3xl font-semibold text-[#7DD3C0]"
                  />
                </div>
                <div>
                  <div className="text-[11px] text-ivory-200/75">Estimated Annual Commission</div>
                  <AnimatedAmount
                    value={annualCommission}
                    className="mt-1 block font-display text-3xl font-semibold text-champagne-300"
                  />
                </div>
              </div>

              <div className="mt-5 border-t border-ivory-50/15 pt-4">
                <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory-200/65">
                  Client Business Value vs. Referral Commission
                </div>
                <ComparisonBars
                  dark
                  rows={[
                    {
                      label: 'Eligible Monthly Business Value (Client Revenue)',
                      value: eligibleBusinessValue,
                      color: '#64748B',
                    },
                    {
                      label: 'Estimated Monthly Commission',
                      value: monthlyCommission,
                      color: '#5FD1BA',
                    },
                    {
                      label: 'Estimated Annual Commission',
                      value: annualCommission,
                      color: '#D4B475',
                    },
                  ]}
                />
              </div>
            </div>

            <CalculatorDisclaimer />
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-navy-950/10 pt-5">
            <Link to="/apply?model=referral" className="btn-primary-champagne">
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/consultation?model=referral" className="btn-outline-dark">
              <span>Book Consultation</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. AUTHORIZED PARTNER — BUSINESS INVESTMENT & EARNINGS MODULE
 * Two-column layout: Business Investment & Benefits (left) + Calculator (right)
 * ========================================================================== */
export function AuthorizedBusinessCalculator({ showHeader = true, accentHex = '#1F4B8F' }) {
  const { defaultInputs, investmentParticulars, benefits } = authorizedCalculatorConfig;
  const [initialInvestment, setInitialInvestment] = useState(defaultInputs.initialInvestment);
  const [monthlySales, setMonthlySales] = useState(defaultInputs.monthlySales);
  const [avgSaleValue, setAvgSaleValue] = useState(defaultInputs.avgSaleValue);
  const [commissionRate, setCommissionRate] = useState(defaultInputs.commissionRate);
  const [monthlyOperatingExpenses, setMonthlyOperatingExpenses] = useState(
    defaultInputs.monthlyOperatingExpenses
  );

  const monthlyBusinessValue = monthlySales * avgSaleValue;
  const monthlyGrossCommission = (monthlyBusinessValue * commissionRate) / 100;
  const monthlyNetEarnings = monthlyGrossCommission - monthlyOperatingExpenses;
  const annualNetEarnings = monthlyNetEarnings * 12;
  const firstYearAfterInvestment = annualNetEarnings - initialInvestment;

  const hasActivity = monthlyGrossCommission > 0 || monthlyOperatingExpenses > 0;
  const isLoss = hasActivity && monthlyNetEarnings < 0;
  const isProfitable = monthlyNetEarnings > 0;
  const hasInvestment = initialInvestment > 0;

  const annualRoiPct =
    hasInvestment && isProfitable ? (annualNetEarnings / initialInvestment) * 100 : null;
  const recoveryMonths =
    hasInvestment && isProfitable ? initialInvestment / monthlyNetEarnings : null;

  const handleReset = () => {
    setInitialInvestment(defaultInputs.initialInvestment);
    setMonthlySales(defaultInputs.monthlySales);
    setAvgSaleValue(defaultInputs.avgSaleValue);
    setCommissionRate(defaultInputs.commissionRate);
    setMonthlyOperatingExpenses(defaultInputs.monthlyOperatingExpenses);
  };

  return (
    <div id="earnings-calculator" className="scroll-mt-24">
      {showHeader && (
        <ModuleHeader
          moduleName={authorizedCalculatorConfig.sectionName}
          heading={authorizedCalculatorConfig.mainHeading}
          description={authorizedCalculatorConfig.description}
          accentHex={accentHex}
          className="mb-10"
          aside={
            <button
              type="button"
              onClick={handleReset}
              className="btn-outline-dark inline-flex items-center gap-2"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Calculator</span>
            </button>
          }
        />
      )}

      {/* Two-Column Layout (Mobile: Business Investment & Benefits first, then Calculator) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* LEFT COLUMN — Business Investment & Benefits */}
        <div className="flex flex-col justify-between rounded-sm border border-[#1F4B8F]/20 bg-white p-7 shadow-sm sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-start justify-between gap-3 border-b border-navy-950/10 pb-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1F4B8F]">
                  Business Investment &amp; Benefits
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950">
                  Estimated Investment Structure
                </h3>
              </div>
              <span className="shrink-0 rounded-sm bg-amber-100 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-amber-900">
                Provisional · Not Official
              </span>
            </div>

            <dl className="mt-4 divide-y divide-navy-950/10 border-y border-navy-950/10 text-xs">
              {investmentParticulars.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-navy-900/80">{row.label}</dt>
                  <dd className="shrink-0 font-mono font-semibold text-navy-950">{row.value}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 bg-ivory-100/70 px-2 py-3">
                <dt className="font-semibold text-navy-950">Total estimated investment</dt>
                <dd className="shrink-0 font-mono text-sm font-bold text-[#1F4B8F]">
                  {formatINR(authorizedCalculatorConfig.totalEstimatedInvestment)}
                </dd>
              </div>
            </dl>

            <p className="mt-3 text-[11px] leading-relaxed text-navy-900/65">
              <strong>Initial vs. Recurring:</strong> Initial setup covers registration, onboarding,
              branding kit, and tools. Recurring monthly operating expenses (outreach, travel,
              local marketing) depend on your activity scale.
            </p>

            <div className="mt-5 space-y-3.5 border-t border-navy-950/10 pt-5">
              {benefits.map((b) => (
                <div key={b.title} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4B8F]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-semibold text-navy-950">{b.title}</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-navy-900/70">{b.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-sm bg-[#081226] p-4 text-ivory-50">
            <div className="flex items-center justify-between text-xs">
              <span className="text-ivory-200/75">Calculator Initial Investment</span>
              <span className="font-display text-xl font-semibold text-[#8CB4F0]">
                {formatINR(initialInvestment)}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — Business Earnings Calculator */}
        <div className="flex flex-col justify-between rounded-sm border border-[#1F4B8F]/20 bg-white p-7 shadow-sm sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-950/10 pb-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1F4B8F]">
                  Business Earnings Calculator
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950">
                  Plan Sales &amp; Net Earnings
                </h3>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F4B8F] hover:text-navy-950"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Calculator
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <SliderNumberField
                id="auth-init"
                label="Initial Business Investment"
                value={initialInvestment}
                onChange={setInitialInvestment}
                min={0}
                max={1000000}
                step={5000}
                prefix="₹"
                helper="Set ₹0 if no initial investment applies"
                accentClass="accent-[#1F4B8F]"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <SliderNumberField
                  id="auth-sales"
                  label="Successful Monthly Sales"
                  value={monthlySales}
                  onChange={setMonthlySales}
                  min={0}
                  max={100}
                  step={1}
                  accentClass="accent-[#1F4B8F]"
                />
                <SliderNumberField
                  id="auth-avg"
                  label="Average Eligible Sale Value"
                  value={avgSaleValue}
                  onChange={setAvgSaleValue}
                  min={0}
                  max={1000000}
                  step={5000}
                  prefix="₹"
                  accentClass="accent-[#1F4B8F]"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <SliderNumberField
                  id="auth-rate"
                  label="Commission Rate (Provisional)"
                  value={commissionRate}
                  onChange={setCommissionRate}
                  min={0}
                  max={100}
                  step={0.5}
                  suffix="%"
                  accentClass="accent-[#1F4B8F]"
                />
                <SliderNumberField
                  id="auth-exp"
                  label="Monthly Operating Expenses"
                  value={monthlyOperatingExpenses}
                  onChange={setMonthlyOperatingExpenses}
                  min={0}
                  max={500000}
                  step={2500}
                  prefix="₹"
                  accentClass="accent-[#1F4B8F]"
                />
              </div>
            </div>

            {/* Dark Executive Result Panel */}
            <div className="mt-7 rounded-sm bg-[#081226] p-6 text-ivory-50">
              <div className="grid grid-cols-1 gap-4 border-b border-ivory-50/15 pb-4 sm:grid-cols-3">
                <div>
                  <div className="text-[10px] text-ivory-200/70">Monthly Business Value</div>
                  <AnimatedAmount
                    value={monthlyBusinessValue}
                    className="mt-1 block font-mono text-base font-semibold text-ivory-100"
                  />
                </div>
                <div>
                  <div className="text-[10px] text-ivory-200/70">Monthly Gross Commission</div>
                  <AnimatedAmount
                    value={monthlyGrossCommission}
                    className="mt-1 block font-mono text-base font-semibold text-[#8CB4F0]"
                  />
                </div>
                <div>
                  <div className="text-[10px] text-ivory-200/70">Monthly Operating Expenses</div>
                  <AnimatedAmount
                    value={monthlyOperatingExpenses}
                    className="mt-1 block font-mono text-base font-semibold text-ivory-200"
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 border-b border-ivory-50/15 pb-4 sm:grid-cols-3">
                <div>
                  <div className="text-[11px] text-ivory-200/70">Monthly Net Earnings</div>
                  <AnimatedAmount
                    value={monthlyNetEarnings}
                    className={`mt-1 block font-display text-2xl font-semibold ${
                      isLoss ? 'text-rose-300' : 'text-[#8CB4F0]'
                    }`}
                  />
                </div>
                <div>
                  <div className="text-[11px] text-ivory-200/70">Annual Net Earnings</div>
                  <AnimatedAmount
                    value={annualNetEarnings}
                    className={`mt-1 block font-display text-2xl font-semibold ${
                      isLoss ? 'text-rose-300' : 'text-champagne-300'
                    }`}
                  />
                </div>
                <div>
                  <div className="text-[11px] text-ivory-200/70">
                    First-Year After Investment
                  </div>
                  <AnimatedAmount
                    value={firstYearAfterInvestment}
                    className={`mt-1 block font-display text-2xl font-semibold ${
                      firstYearAfterInvestment < 0 ? 'text-rose-300' : 'text-emerald-300'
                    }`}
                  />
                </div>
              </div>

              {hasInvestment && (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-sm border border-ivory-50/12 bg-white/[0.04] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-ivory-200/65">
                      <TrendingUp className="h-3.5 w-3.5 text-[#8CB4F0]" />
                      <span>Estimated Annual ROI</span>
                    </div>
                    <div
                      className={`mt-1 font-display text-2xl font-semibold ${
                        isLoss ? 'text-rose-300' : 'text-ivory-50'
                      }`}
                    >
                      {!hasActivity || !isProfitable
                        ? 'Not applicable'
                        : `${annualRoiPct.toLocaleString('en-IN', {
                            maximumFractionDigits: 1,
                          })}%`}
                    </div>
                  </div>
                  <div className="rounded-sm border border-ivory-50/12 bg-white/[0.04] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-ivory-200/65">
                      <Clock className="h-3.5 w-3.5 text-[#8CB4F0]" />
                      <span>Investment Recovery Period</span>
                    </div>
                    <div
                      className={`mt-1 font-display text-2xl font-semibold ${
                        isLoss ? 'text-rose-300' : 'text-ivory-50'
                      }`}
                    >
                      {!hasActivity || !isProfitable
                        ? 'Not applicable'
                        : `${recoveryMonths.toFixed(2)} months`}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-5 border-t border-ivory-50/15 pt-4">
                <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory-200/65">
                  Gross Commission vs. Operating Expenses
                </div>
                <ComparisonBars
                  dark
                  rows={[
                    { label: 'Monthly Gross Commission', value: monthlyGrossCommission, color: '#7FA9EB' },
                    { label: 'Monthly Operating Expenses', value: monthlyOperatingExpenses, color: '#94A3B8' },
                    {
                      label: monthlyNetEarnings < 0 ? 'Monthly Shortfall' : 'Monthly Net Earnings',
                      value: monthlyNetEarnings,
                      color: monthlyNetEarnings < 0 ? '#FB7185' : '#D4B475',
                      textClass: monthlyNetEarnings < 0 ? 'text-rose-300' : 'text-champagne-300',
                    },
                  ]}
                />
              </div>

              {isLoss && (
                <p className="mt-4 flex items-start gap-2 rounded-sm border border-rose-400/30 bg-rose-400/10 p-3 text-[11px] leading-relaxed text-rose-100">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-300" />
                  <span>
                    Estimated monthly operating expenses exceed gross commission. ROI and recovery
                    timelines are marked as not applicable while operating at a loss.
                  </span>
                </p>
              )}
            </div>

            <CalculatorDisclaimer />
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-navy-950/10 pt-5">
            <Link to="/apply?model=authorized" className="btn-primary-champagne">
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/consultation?model=authorized" className="btn-outline-dark">
              <span>Book Consultation</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. FRANCHISE INVESTMENT & ROI CALCULATOR
 * Three approved packages: ₹5,00,000 · ₹10,00,000 · ₹25,00,000
 * Clean two-column layout: Investment Overview (left) & ROI Calculator (right).
 * ========================================================================== */
const buildInitialPackageState = () =>
  Object.fromEntries(
    franchisePackages.map((pkg) => [pkg.id, { ...pkg.defaultCalculatorInputs }])
  );

export function FranchiseRoiCalculator({ showHeader = true, accentHex = '#A67E35' }) {
  const [selectedPkgId, setSelectedPkgId] = useState('pkg-10l');
  const [pkgInputs, setPkgInputs] = useState(buildInitialPackageState);

  const activePkg =
    franchisePackages.find((p) => p.id === selectedPkgId) || franchisePackages[1];
  const currentInputs = pkgInputs[activePkg.id] || activePkg.defaultCalculatorInputs;

  const updateField = (field, val) => {
    setPkgInputs((prev) => ({
      ...prev,
      [activePkg.id]: {
        ...(prev[activePkg.id] || activePkg.defaultCalculatorInputs),
        [field]: val,
      },
    }));
  };

  const handleReset = () => {
    setPkgInputs((prev) => ({
      ...prev,
      [activePkg.id]: { ...activePkg.defaultCalculatorInputs },
    }));
  };

  const totalInitialInvestment = activePkg.amount + currentInputs.additionalCapital;
  const monthlyRevenue = currentInputs.monthlyRevenue;
  const royaltyAmount = (monthlyRevenue * currentInputs.royaltyPct) / 100;
  const totalMonthlyExpenses = currentInputs.operatingExpenses + royaltyAmount;
  const monthlyProfit = monthlyRevenue - totalMonthlyExpenses;
  const annualProfit = monthlyProfit * 12;
  const firstYearCashReturn = annualProfit - totalInitialInvestment;

  const hasActivity = monthlyRevenue > 0 || totalMonthlyExpenses > 0;
  const isLoss = hasActivity && monthlyProfit < 0;
  const isProfitable = monthlyProfit > 0;

  const annualRoiPct =
    totalInitialInvestment > 0 && isProfitable
      ? (annualProfit / totalInitialInvestment) * 100
      : null;

  const breakEvenMonths =
    totalInitialInvestment > 0 && isProfitable
      ? totalInitialInvestment / monthlyProfit
      : null;

  return (
    <div id="roi-calculator" className="scroll-mt-24">
      {showHeader && (
        <ModuleHeader
          moduleName="Franchise Investment & ROI"
          heading="Choose Your Investment. Build Your Business Future."
          description="Explore our three franchise investment packages designed for different business ambitions and investment capacities. Understand the investment structure, explore potential business earnings, and estimate your return on investment using our interactive ROI calculators."
          accentHex={accentHex}
          className="mb-10"
          aside={
            <button
              type="button"
              onClick={handleReset}
              className="btn-outline-dark inline-flex items-center gap-2"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          }
        />
      )}

      {/* 3-Option Interactive Franchise Package Selector (₹5L · ₹10L · ₹25L) */}
      <div
        role="tablist"
        aria-label="Select LAX360 Franchise Package"
        className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {franchisePackages.map((pkg) => {
          const isSelected = pkg.id === activePkg.id;
          return (
            <button
              key={pkg.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setSelectedPkgId(pkg.id)}
              className={`relative flex flex-col justify-between overflow-hidden rounded-sm border p-6 text-left transition-all duration-300 ${
                isSelected
                  ? 'border-charcoal-950 bg-charcoal-950 text-ivory-50 shadow-editorial-dark'
                  : 'border-charcoal-950/15 bg-white text-charcoal-950 hover:border-champagne-600/60'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="franchise-pkg-active-bar"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-x-0 top-0 h-1 bg-champagne-400"
                  aria-hidden="true"
                />
              )}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                      isSelected ? 'text-champagne-300' : 'text-champagne-600'
                    }`}
                  >
                    Package
                  </span>
                  <div className="mt-1 font-display text-4xl font-semibold">
                    {pkg.shortLabel}
                  </div>
                </div>
                <span
                  className={`rounded-sm border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                    isSelected
                      ? 'border-champagne-400/50 bg-champagne-400/15 text-champagne-300'
                      : 'border-charcoal-950/15 bg-ivory-50 text-charcoal-800'
                  }`}
                >
                  {isSelected ? 'Selected' : 'Explore Plan'}
                </span>
              </div>

              <div className="mt-4 border-t border-current/12 pt-3">
                <div className="text-xs font-semibold">{pkg.formattedAmount} — Franchise Package</div>
                <p
                  className={`mt-1 text-[11px] leading-relaxed ${
                    isSelected ? 'text-ivory-200/70' : 'text-charcoal-700'
                  }`}
                >
                  {pkg.summary}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Two-Column Package Layout (Mobile: Investment Breakdown first, then ROI Calculator) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePkg.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* LEFT COLUMN — Investment Overview & Breakdown */}
          <div className="flex flex-col justify-between rounded-sm border border-charcoal-950/15 bg-white p-7 shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-charcoal-950/10 pb-5">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                    Investment Overview
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-charcoal-950">
                    {activePkg.tierName}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] uppercase tracking-[0.12em] text-charcoal-700">
                    Selected Package
                  </span>
                  <span className="font-display text-2xl font-semibold text-charcoal-950">
                    {activePkg.formattedAmount}
                  </span>
                </div>
              </div>

              {/* Group 1: Included in Package Framework */}
              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-950">
                    Provisional Package Breakdown
                  </span>
                  <span className="rounded-sm bg-amber-100 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-amber-900">
                    Provisional · Not Official
                  </span>
                </div>
                <dl className="mt-2 divide-y divide-charcoal-950/10 border-y border-charcoal-950/10 text-xs">
                  {activePkg.packageItems.map((item) => (
                    <div key={item.label} className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-charcoal-800">{item.label}</dt>
                      <dd className="shrink-0 font-mono font-semibold text-charcoal-950">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Group 2: Additional & Ongoing Business Expenses */}
              <div className="mt-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-700">
                  Additional &amp; Ongoing Operational Requirements
                </div>
                <dl className="mt-2 divide-y divide-charcoal-950/10 border-y border-charcoal-950/10 text-xs">
                  {activePkg.additionalItems.map((item) => (
                    <div key={item.label} className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-charcoal-800">{item.label}</dt>
                      <dd className="shrink-0 text-right font-medium text-charcoal-700">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Consistent Total Initial Investment Footer */}
            <div className="mt-6 rounded-sm bg-charcoal-950 p-4 text-ivory-50">
              <div className="flex items-center justify-between text-xs">
                <span className="text-ivory-200/75">Franchise Package Amount</span>
                <span className="font-mono font-semibold">{activePkg.formattedAmount}</span>
              </div>
              {currentInputs.additionalCapital > 0 && (
                <div className="mt-1.5 flex items-center justify-between text-xs">
                  <span className="text-ivory-200/75">Additional Working Capital</span>
                  <span className="font-mono font-semibold">
                    + {formatINR(currentInputs.additionalCapital)}
                  </span>
                </div>
              )}
              <div className="mt-2.5 flex items-center justify-between border-t border-ivory-50/15 pt-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-champagne-300">
                  Total Initial Investment
                </span>
                <span className="font-display text-2xl font-semibold text-ivory-50">
                  {formatINR(totalInitialInvestment)}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Interactive Service-Based ROI Calculator */}
          <div className="flex flex-col justify-between rounded-sm border border-charcoal-950/15 bg-white p-7 shadow-sm sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal-950/10 pb-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                    ROI Calculator · {activePkg.shortLabel} Package
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-charcoal-950">
                    Enter Your Estimated Business Figures
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-champagne-700 hover:text-charcoal-950"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>

              {/* Revenue & Expense Sliders */}
              <div className="mt-6 space-y-5">
                <SliderNumberField
                  id={`fr-rev-${activePkg.id}`}
                  label="Monthly Revenue"
                  value={currentInputs.monthlyRevenue}
                  onChange={(v) => updateField('monthlyRevenue', v)}
                  min={0}
                  max={2500000}
                  step={10000}
                  prefix="₹"
                  accentClass="accent-champagne-600"
                />

                <SliderNumberField
                  id={`fr-opex-${activePkg.id}`}
                  label="Monthly Operating Expenses"
                  value={currentInputs.operatingExpenses}
                  onChange={(v) => updateField('operatingExpenses', v)}
                  min={0}
                  max={1000000}
                  step={5000}
                  prefix="₹"
                  helper="Rent, staffing, utilities & local marketing"
                  accentClass="accent-champagne-600"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <SliderNumberField
                    id={`fr-royalty-${activePkg.id}`}
                    label="Royalty (If Applicable)"
                    value={currentInputs.royaltyPct}
                    onChange={(v) => updateField('royaltyPct', v)}
                    min={0}
                    max={25}
                    step={0.5}
                    suffix="%"
                    helper={`${formatINR(royaltyAmount)} / month`}
                    accentClass="accent-champagne-600"
                  />
                  <SliderNumberField
                    id={`fr-wc-${activePkg.id}`}
                    label="Additional Working Capital (Optional)"
                    value={currentInputs.additionalCapital}
                    onChange={(v) => updateField('additionalCapital', v)}
                    min={0}
                    max={1500000}
                    step={25000}
                    prefix="₹"
                    helper="Added to initial investment"
                    accentClass="accent-champagne-600"
                  />
                </div>
              </div>

              {/* Financial Results Panel */}
              <div className="mt-7 rounded-sm bg-charcoal-950 p-6 text-ivory-50">
                <div className="grid grid-cols-2 gap-4 border-b border-ivory-50/12 pb-4 sm:grid-cols-4">
                  <div>
                    <div className="text-[10px] text-ivory-200/65">Initial Investment</div>
                    <AnimatedAmount
                      value={totalInitialInvestment}
                      className="mt-1 block font-mono text-sm font-semibold text-ivory-50"
                    />
                  </div>
                  <div>
                    <div className="text-[10px] text-ivory-200/65">Monthly Revenue</div>
                    <AnimatedAmount
                      value={monthlyRevenue}
                      className="mt-1 block font-mono text-sm font-semibold text-champagne-300"
                    />
                  </div>
                  <div>
                    <div className="text-[10px] text-ivory-200/65">Operating Expenses</div>
                    <AnimatedAmount
                      value={currentInputs.operatingExpenses}
                      className="mt-1 block font-mono text-sm font-semibold text-ivory-200"
                    />
                  </div>
                  <div>
                    <div className="text-[10px] text-ivory-200/65">Applicable Royalty</div>
                    <AnimatedAmount
                      value={royaltyAmount}
                      className="mt-1 block font-mono text-sm font-semibold text-ivory-200"
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 border-b border-ivory-50/12 pb-4 sm:grid-cols-3">
                  <div>
                    <div className="text-[11px] text-ivory-200/70">Estimated Monthly Profit Before Tax</div>
                    <AnimatedAmount
                      value={monthlyProfit}
                      className={`mt-1 block font-display text-2xl font-semibold ${
                        isLoss ? 'text-rose-300' : 'text-champagne-300'
                      }`}
                    />
                  </div>
                  <div>
                    <div className="text-[11px] text-ivory-200/70">Estimated Annual Profit Before Tax</div>
                    <AnimatedAmount
                      value={annualProfit}
                      className={`mt-1 block font-display text-2xl font-semibold ${
                        isLoss ? 'text-rose-300' : 'text-ivory-50'
                      }`}
                    />
                  </div>
                  <div>
                    <div className="text-[11px] text-ivory-200/70">First-Year Cash Return After Investment</div>
                    <AnimatedAmount
                      value={firstYearCashReturn}
                      className={`mt-1 block font-display text-2xl font-semibold ${
                        firstYearCashReturn < 0 ? 'text-ivory-200/80' : 'text-emerald-300'
                      }`}
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-sm border border-ivory-50/12 bg-white/[0.04] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-ivory-200/65">
                      <TrendingUp className="h-3.5 w-3.5 text-champagne-300" />
                      <span>Estimated Annual ROI</span>
                    </div>
                    <div
                      className={`mt-1 font-display text-2xl font-semibold ${
                        isLoss ? 'text-rose-300' : 'text-ivory-50'
                      }`}
                    >
                      {!hasActivity || !isProfitable
                        ? 'Not applicable'
                        : `${annualRoiPct.toFixed(1)}%`}
                    </div>
                  </div>
                  <div className="rounded-sm border border-ivory-50/12 bg-white/[0.04] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-ivory-200/65">
                      <Clock className="h-3.5 w-3.5 text-champagne-300" />
                      <span>Estimated Break-Even Period</span>
                    </div>
                    <div
                      className={`mt-1 font-display text-2xl font-semibold ${
                        isLoss ? 'text-rose-300' : 'text-ivory-50'
                      }`}
                    >
                      {!hasActivity || !isProfitable
                        ? 'Not applicable'
                        : `${breakEvenMonths.toFixed(1)} months`}
                    </div>
                  </div>
                </div>

                {/* Revenue & Expense Comparison Chart */}
                <div className="mt-5 border-t border-ivory-50/12 pt-4">
                  <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory-200/65">
                    Monthly Revenue vs. Expense Comparison
                  </div>
                  <ComparisonBars
                    dark
                    rows={[
                      { label: 'Estimated Monthly Revenue', value: monthlyRevenue, color: '#D4B475' },
                      { label: 'Monthly Operating Expenses', value: currentInputs.operatingExpenses, color: '#94A3B8' },
                      { label: 'Applicable Royalty', value: royaltyAmount, color: '#64748B' },
                    ]}
                  />
                </div>

                {isLoss && (
                  <p className="mt-4 flex items-start gap-2 rounded-sm border border-rose-400/30 bg-rose-400/10 p-3 text-[11px] leading-relaxed text-rose-100">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-300" />
                    <span>
                      Estimated monthly expenses exceed revenue. ROI and break-even timelines are
                      marked as not applicable while operating at a loss.
                    </span>
                  </p>
                )}
              </div>

              <p className="mt-4 flex items-start gap-2 rounded-sm border border-amber-700/20 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-950">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
                <span>
                  <strong>Provisional Estimate Notice:</strong> These package breakdowns, default
                  revenues, expenses, and royalty figures are provisional estimates for planning
                  only and are not officially confirmed. Final pricing and returns depend on your
                  signed Franchise Agreement and actual business performance.
                </span>
              </p>
            </div>

            {/* Book Consultation & Apply for Franchise CTAs */}
            <div className="mt-6 flex flex-wrap gap-3 border-t border-charcoal-950/10 pt-5">
              <Link to="/consultation?model=franchise" className="btn-primary-champagne">
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/apply?model=franchise" className="btn-outline-dark">
                <span>Apply for Franchise</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
