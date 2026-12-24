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
  Layers,
} from 'lucide-react';
import { servicePageFinancials } from '../../data/servicePageConfigs';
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
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-semibold text-navy-950">
          {label}
        </label>
        <div className="flex items-center overflow-hidden rounded-sm border border-navy-950/20 bg-ivory-50 text-xs font-mono text-navy-950">
          {prefix && <span className="pl-2.5 text-[11px] text-navy-900/55">{prefix}</span>}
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
          {suffix && <span className="pr-2.5 text-[11px] text-navy-900/55">{suffix}</span>}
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
      <div className="mt-1 flex justify-between text-[10px] text-navy-900/45">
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

function ComparisonBars({ rows }) {
  const maxVal = Math.max(1, ...rows.map((r) => Math.abs(r.value)));
  return (
    <div className="space-y-3">
      {rows.map((row) => {
        const pct = Math.max(0, Math.min(100, (Math.abs(row.value) / maxVal) * 100));
        return (
          <div key={row.label}>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-ivory-200/80">{row.label}</span>
              <span className={`font-mono font-semibold ${row.textClass || 'text-ivory-50'}`}>
                {formatINR(row.value)}
              </span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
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

function ProvisionalDisclaimer() {
  return (
    <p className="mt-4 flex items-start gap-2 rounded-sm border border-amber-700/20 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-950">
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
      <span>
        <strong>Provisional Estimate Notice:</strong> Investment and earnings figures are indicative
        provisional estimates for planning only. Actual earnings depend on business performance,
        successful conversions, eligible payments, and applicable LAX360 commercial terms.
      </span>
    </p>
  );
}

/* ============================================================================
 * 1. SERVICE-BASED REFERRAL PARTNER CALCULATOR
 * ========================================================================== */
export function ServiceReferralCalculator({ division }) {
  const cfg =
    servicePageFinancials.referral[division] ||
    servicePageFinancials.referral['education-training'];

  const [monthlyReferrals, setMonthlyReferrals] = useState(cfg.defaultInputs.monthlyReferrals);
  const [conversionRate, setConversionRate] = useState(cfg.defaultInputs.conversionRate);
  const [avgBusinessValue, setAvgBusinessValue] = useState(cfg.defaultInputs.avgBusinessValue);
  const [commissionRate, setCommissionRate] = useState(cfg.defaultInputs.commissionRate);

  useEffect(() => {
    setMonthlyReferrals(cfg.defaultInputs.monthlyReferrals);
    setConversionRate(cfg.defaultInputs.conversionRate);
    setAvgBusinessValue(cfg.defaultInputs.avgBusinessValue);
    setCommissionRate(cfg.defaultInputs.commissionRate);
  }, [division, cfg]);

  const successfulReferrals = (monthlyReferrals * conversionRate) / 100;
  const eligibleBusinessValue = successfulReferrals * avgBusinessValue;
  const commissionPerReferral = (avgBusinessValue * commissionRate) / 100;
  const monthlyCommission = (eligibleBusinessValue * commissionRate) / 100;
  const annualCommission = monthlyCommission * 12;

  const handleReset = () => {
    setMonthlyReferrals(cfg.defaultInputs.monthlyReferrals);
    setConversionRate(cfg.defaultInputs.conversionRate);
    setAvgBusinessValue(cfg.defaultInputs.avgBusinessValue);
    setCommissionRate(cfg.defaultInputs.commissionRate);
  };

  return (
    <div id="service-calculator" className="scroll-mt-24">
      <ModuleHeader
        moduleName={cfg.moduleName}
        heading={cfg.heading}
        description={cfg.description}
        accentHex="#0F766E"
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

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Service-Specific Earning Opportunities */}
        <div className="flex flex-col justify-between rounded-sm border border-teal-800/20 bg-white p-7 shadow-sm sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-start justify-between gap-3 border-b border-navy-950/10 pb-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-800">
                  Earning Opportunities
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950">
                  How Service Referrals Work
                </h3>
              </div>
              <span className="shrink-0 rounded-sm bg-teal-50 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-teal-900">
                Zero Office Setup
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {cfg.leftHighlights.map((item) => (
                <div key={item.title} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-800" aria-hidden="true" />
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
              LAX360 manages consultations, quotes, sales conversion, technical implementation, and
              service delivery. Commission applies strictly to verified conversions and payments.
            </p>
          </div>
        </div>

        {/* Right: Service-Tailored Referral Calculator */}
        <div className="flex flex-col justify-between rounded-sm border border-teal-800/20 bg-white p-7 shadow-sm sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-950/10 pb-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-800">
                  Referral Earnings Calculator
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950">
                  Estimate Your Commissions
                </h3>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-800 hover:text-navy-950"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <SliderNumberField
                id={`sref-vol-${division}`}
                label={cfg.volumeLabel}
                value={monthlyReferrals}
                onChange={setMonthlyReferrals}
                min={0}
                max={cfg.volumeMax}
                step={1}
                accentClass="accent-teal-800"
              />
              <SliderNumberField
                id={`sref-conv-${division}`}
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
              <SliderNumberField
                id={`sref-avg-${division}`}
                label={cfg.avgValueLabel}
                value={avgBusinessValue}
                onChange={setAvgBusinessValue}
                min={0}
                max={cfg.avgValueMax}
                step={5000}
                prefix="₹"
                accentClass="accent-teal-800"
              />
              <SliderNumberField
                id={`sref-rate-${division}`}
                label="Commission Rate (Provisional)"
                value={commissionRate}
                onChange={setCommissionRate}
                min={0}
                max={100}
                step={0.5}
                suffix="%"
                accentClass="accent-teal-800"
              />
            </div>

            <div className="mt-7 rounded-sm bg-teal-950 p-6 text-ivory-50">
              <div className="grid grid-cols-1 gap-4 border-b border-ivory-50/15 pb-4 sm:grid-cols-3">
                <div>
                  <div className="text-[10px] text-ivory-200/70">Estimated Successful Referrals</div>
                  <div className="mt-1 font-display text-2xl font-semibold text-ivory-50">
                    {formatStatCount(successfulReferrals)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-ivory-200/70">Eligible Monthly Business Value</div>
                  <AnimatedAmount
                    value={eligibleBusinessValue}
                    className="mt-1 block font-mono text-base font-semibold text-ivory-100"
                  />
                </div>
                <div>
                  <div className="text-[10px] text-ivory-200/70">Commission per Referral</div>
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
                <ComparisonBars
                  rows={[
                    { label: 'Eligible Business Value (Client Revenue)', value: eligibleBusinessValue, color: '#64748B' },
                    { label: 'Estimated Monthly Commission', value: monthlyCommission, color: '#5FD1BA' },
                    { label: 'Estimated Annual Commission', value: annualCommission, color: '#D4B475' },
                  ]}
                />
              </div>
            </div>

            <ProvisionalDisclaimer />
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-navy-950/10 pt-5">
            <Link to={`/apply?model=referral`} className="btn-primary-champagne">
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to={`/consultation?model=referral`} className="btn-outline-dark">
              <span>Book Consultation</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. SERVICE-BASED AUTHORIZED PARTNER CALCULATOR
 * ========================================================================== */
export function ServiceAuthorizedCalculator({ division }) {
  const cfg =
    servicePageFinancials.authorized[division] ||
    servicePageFinancials.authorized['education-training'];

  const [initialInvestment, setInitialInvestment] = useState(cfg.defaultInputs.initialInvestment);
  const [monthlySales, setMonthlySales] = useState(cfg.defaultInputs.monthlySales);
  const [avgSaleValue, setAvgSaleValue] = useState(cfg.defaultInputs.avgSaleValue);
  const [commissionRate, setCommissionRate] = useState(cfg.defaultInputs.commissionRate);
  const [monthlyOperatingExpenses, setMonthlyOperatingExpenses] = useState(
    cfg.defaultInputs.monthlyOperatingExpenses
  );

  useEffect(() => {
    setInitialInvestment(cfg.defaultInputs.initialInvestment);
    setMonthlySales(cfg.defaultInputs.monthlySales);
    setAvgSaleValue(cfg.defaultInputs.avgSaleValue);
    setCommissionRate(cfg.defaultInputs.commissionRate);
    setMonthlyOperatingExpenses(cfg.defaultInputs.monthlyOperatingExpenses);
  }, [division, cfg]);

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
    setInitialInvestment(cfg.defaultInputs.initialInvestment);
    setMonthlySales(cfg.defaultInputs.monthlySales);
    setAvgSaleValue(cfg.defaultInputs.avgSaleValue);
    setCommissionRate(cfg.defaultInputs.commissionRate);
    setMonthlyOperatingExpenses(cfg.defaultInputs.monthlyOperatingExpenses);
  };

  return (
    <div id="service-calculator" className="scroll-mt-24">
      <ModuleHeader
        moduleName={cfg.moduleName}
        heading={cfg.heading}
        description={cfg.description}
        accentHex="#1F4B8F"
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

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Service-Specific Investment Breakdown & Benefits */}
        <div className="flex flex-col justify-between rounded-sm border border-[#1F4B8F]/20 bg-white p-7 shadow-sm sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-start justify-between gap-3 border-b border-navy-950/10 pb-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1F4B8F]">
                  Business Investment &amp; Benefits
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950">
                  Estimated Setup Structure
                </h3>
              </div>
              <span className="shrink-0 rounded-sm bg-amber-100 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-amber-900">
                Provisional · Not Official
              </span>
            </div>

            <dl className="mt-4 divide-y divide-navy-950/10 border-y border-navy-950/10 text-xs">
              {cfg.investmentParticulars.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-navy-900/80">{row.label}</dt>
                  <dd className="shrink-0 font-mono font-semibold text-navy-950">{row.value}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 bg-ivory-100/70 px-2 py-3">
                <dt className="font-semibold text-navy-950">Total estimated investment</dt>
                <dd className="shrink-0 font-mono text-sm font-bold text-[#1F4B8F]">
                  {formatINR(cfg.totalEstimatedInvestment)}
                </dd>
              </div>
            </dl>

            <div className="mt-5 space-y-3.5 border-t border-navy-950/10 pt-5">
              {cfg.benefits.map((b) => (
                <div key={b.title} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4B8F]" aria-hidden="true" />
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

        {/* Right: Service-Tailored Business Earnings Calculator */}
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
                Reset
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <SliderNumberField
                id={`sauth-init-${division}`}
                label="Initial Business Investment"
                value={initialInvestment}
                onChange={setInitialInvestment}
                min={0}
                max={1000000}
                step={5000}
                prefix="₹"
                accentClass="accent-[#1F4B8F]"
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <SliderNumberField
                  id={`sauth-sales-${division}`}
                  label={cfg.salesLabel}
                  value={monthlySales}
                  onChange={setMonthlySales}
                  min={0}
                  max={100}
                  step={1}
                  accentClass="accent-[#1F4B8F]"
                />
                <SliderNumberField
                  id={`sauth-avg-${division}`}
                  label={cfg.avgSaleLabel}
                  value={avgSaleValue}
                  onChange={setAvgSaleValue}
                  min={0}
                  max={1000000}
                  step={5000}
                  prefix="₹"
                  accentClass="accent-[#1F4B8F]"
                />
                <SliderNumberField
                  id={`sauth-rate-${division}`}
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
                  id={`sauth-exp-${division}`}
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
                  <div className="text-[11px] text-ivory-200/70">First-Year After Investment</div>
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
                    <div className={`mt-1 font-display text-2xl font-semibold ${isLoss ? 'text-rose-300' : 'text-ivory-50'}`}>
                      {!hasActivity || !isProfitable
                        ? 'Not applicable'
                        : `${annualRoiPct.toLocaleString('en-IN', { maximumFractionDigits: 1 })}%`}
                    </div>
                  </div>
                  <div className="rounded-sm border border-ivory-50/12 bg-white/[0.04] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-ivory-200/65">
                      <Clock className="h-3.5 w-3.5 text-[#8CB4F0]" />
                      <span>Investment Recovery Period</span>
                    </div>
                    <div className={`mt-1 font-display text-2xl font-semibold ${isLoss ? 'text-rose-300' : 'text-ivory-50'}`}>
                      {!hasActivity || !isProfitable
                        ? 'Not applicable'
                        : `${recoveryMonths.toFixed(2)} months`}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-5 border-t border-ivory-50/15 pt-4">
                <ComparisonBars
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
                    Estimated expenses exceed gross commission. ROI and recovery timelines are
                    marked as not applicable while operating at a loss.
                  </span>
                </p>
              )}
            </div>

            <ProvisionalDisclaimer />
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-navy-950/10 pt-5">
            <Link to={`/apply?model=authorized`} className="btn-primary-champagne">
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to={`/consultation?model=authorized`} className="btn-outline-dark">
              <span>Book Consultation</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. SERVICE-BASED FRANCHISE CALCULATOR (₹5L · ₹10L · ₹25L PACKAGES)
 * ========================================================================== */
export function ServiceFranchiseCalculator({ division }) {
  const cfg =
    servicePageFinancials.franchise[division] ||
    servicePageFinancials.franchise['education-training'];

  const [selectedPkgId, setSelectedPkgId] = useState('pkg-10l');
  const [pkgInputs, setPkgInputs] = useState(() =>
    Object.fromEntries(cfg.packages.map((p) => [p.id, { ...p.defaultInputs }]))
  );

  useEffect(() => {
    setPkgInputs(Object.fromEntries(cfg.packages.map((p) => [p.id, { ...p.defaultInputs }])));
  }, [division, cfg]);

  const activePkg = cfg.packages.find((p) => p.id === selectedPkgId) || cfg.packages[1];
  const currentInputs = pkgInputs[activePkg.id] || activePkg.defaultInputs;

  const updateField = (field, val) => {
    setPkgInputs((prev) => ({
      ...prev,
      [activePkg.id]: {
        ...(prev[activePkg.id] || activePkg.defaultInputs),
        [field]: val,
      },
    }));
  };

  const handleReset = () => {
    setPkgInputs((prev) => ({
      ...prev,
      [activePkg.id]: { ...activePkg.defaultInputs },
    }));
  };

  const totalInitialInvestment = activePkg.amount + currentInputs.additionalCapital;
  const monthlyRevenue = currentInputs.volume * currentInputs.unitValue;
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
    <div id="service-calculator" className="scroll-mt-24">
      <ModuleHeader
        moduleName={cfg.moduleName}
        heading={cfg.heading}
        description={cfg.description}
        accentHex="#A67E35"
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

      {/* 3 Franchise Package Selector (₹5L · ₹10L · ₹25L) */}
      <div
        role="tablist"
        aria-label="Select Franchise Package"
        className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {cfg.packages.map((pkg) => {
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
                  layoutId={`service-fr-pkg-${division}`}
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
                  <div className="mt-1 font-display text-4xl font-semibold">{pkg.shortLabel}</div>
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
                <div className="text-xs font-semibold">{pkg.formattedAmount} — {pkg.tierName}</div>
                <p className={`mt-1 text-[11px] leading-relaxed ${isSelected ? 'text-ivory-200/70' : 'text-charcoal-700'}`}>
                  {pkg.summary}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Two-Column Package Layout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePkg.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Left: Service-Specific Investment Breakdown */}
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
            </div>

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

          {/* Right: Service-Specific ROI Calculator */}
          <div className="flex flex-col justify-between rounded-sm border border-charcoal-950/15 bg-white p-7 shadow-sm sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal-950/10 pb-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                    ROI Calculator · {activePkg.shortLabel} Package
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-charcoal-950">
                    Estimated Business Performance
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

              <div className="mt-4 inline-flex items-center gap-2 rounded-sm border border-champagne-500/30 bg-ivory-50 px-3 py-1.5 text-[11px] font-medium text-charcoal-900">
                <Layers className="h-3.5 w-3.5 text-champagne-600" aria-hidden="true" />
                <span>
                  Revenue Model: <strong>{cfg.formulaLabel}</strong>
                </span>
              </div>

              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <SliderNumberField
                    id={`sfr-vol-${division}-${activePkg.id}`}
                    label={cfg.volumeLabel}
                    value={currentInputs.volume}
                    onChange={(v) => updateField('volume', v)}
                    min={0}
                    max={cfg.volumeMax}
                    step={cfg.volumeStep}
                    accentClass="accent-champagne-600"
                  />
                  <SliderNumberField
                    id={`sfr-unit-${division}-${activePkg.id}`}
                    label={cfg.unitLabel}
                    value={currentInputs.unitValue}
                    onChange={(v) => updateField('unitValue', v)}
                    min={0}
                    max={cfg.unitMax}
                    step={cfg.unitStep}
                    prefix="₹"
                    accentClass="accent-champagne-600"
                  />
                </div>

                <SliderNumberField
                  id={`sfr-opex-${division}-${activePkg.id}`}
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
                    id={`sfr-royalty-${division}-${activePkg.id}`}
                    label="Royalty (Provisional)"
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
                    id={`sfr-wc-${division}-${activePkg.id}`}
                    label="Additional Working Capital (Optional)"
                    value={currentInputs.additionalCapital}
                    onChange={(v) => updateField('additionalCapital', v)}
                    min={0}
                    max={1500000}
                    step={25000}
                    prefix="₹"
                    accentClass="accent-champagne-600"
                  />
                </div>
              </div>

              <div className="mt-7 rounded-sm bg-charcoal-950 p-6 text-ivory-50">
                <div className="grid grid-cols-2 gap-4 border-b border-ivory-50/12 pb-4 sm:grid-cols-4">
                  <div>
                    <div className="text-[10px] text-ivory-200/65">Initial Investment</div>
                    <AnimatedAmount value={totalInitialInvestment} className="mt-1 block font-mono text-sm font-semibold text-ivory-50" />
                  </div>
                  <div>
                    <div className="text-[10px] text-ivory-200/65">Monthly Revenue</div>
                    <AnimatedAmount value={monthlyRevenue} className="mt-1 block font-mono text-sm font-semibold text-champagne-300" />
                  </div>
                  <div>
                    <div className="text-[10px] text-ivory-200/65">Operating Expenses</div>
                    <AnimatedAmount value={currentInputs.operatingExpenses} className="mt-1 block font-mono text-sm font-semibold text-ivory-200" />
                  </div>
                  <div>
                    <div className="text-[10px] text-ivory-200/65">Applicable Royalty</div>
                    <AnimatedAmount value={royaltyAmount} className="mt-1 block font-mono text-sm font-semibold text-ivory-200" />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 border-b border-ivory-50/12 pb-4 sm:grid-cols-3">
                  <div>
                    <div className="text-[11px] text-ivory-200/70">Monthly Profit Before Tax</div>
                    <AnimatedAmount value={monthlyProfit} className={`mt-1 block font-display text-2xl font-semibold ${isLoss ? 'text-rose-300' : 'text-champagne-300'}`} />
                  </div>
                  <div>
                    <div className="text-[11px] text-ivory-200/70">Annual Profit Before Tax</div>
                    <AnimatedAmount value={annualProfit} className={`mt-1 block font-display text-2xl font-semibold ${isLoss ? 'text-rose-300' : 'text-ivory-50'}`} />
                  </div>
                  <div>
                    <div className="text-[11px] text-ivory-200/70">First-Year After Investment</div>
                    <AnimatedAmount value={firstYearCashReturn} className={`mt-1 block font-display text-2xl font-semibold ${firstYearCashReturn < 0 ? 'text-ivory-200/80' : 'text-emerald-300'}`} />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-sm border border-ivory-50/12 bg-white/[0.04] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-ivory-200/65">
                      <TrendingUp className="h-3.5 w-3.5 text-champagne-300" />
                      <span>Estimated Annual ROI</span>
                    </div>
                    <div className={`mt-1 font-display text-2xl font-semibold ${isLoss ? 'text-rose-300' : 'text-ivory-50'}`}>
                      {!hasActivity || !isProfitable ? 'Not applicable' : `${annualRoiPct.toFixed(1)}%`}
                    </div>
                  </div>
                  <div className="rounded-sm border border-ivory-50/12 bg-white/[0.04] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-ivory-200/65">
                      <Clock className="h-3.5 w-3.5 text-champagne-300" />
                      <span>Estimated Break-Even</span>
                    </div>
                    <div className={`mt-1 font-display text-2xl font-semibold ${isLoss ? 'text-rose-300' : 'text-ivory-50'}`}>
                      {!hasActivity || !isProfitable ? 'Not applicable' : `${breakEvenMonths.toFixed(1)} months`}
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-ivory-50/12 pt-4">
                  <ComparisonBars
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
                      Estimated expenses exceed revenue. ROI and break-even timelines are marked as
                      not applicable while operating at a loss.
                    </span>
                  </p>
                )}
              </div>

              <ProvisionalDisclaimer />
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-charcoal-950/10 pt-5">
              <Link to="/apply?model=franchise" className="btn-primary-champagne">
                <span>Apply for Franchise</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/consultation?model=franchise" className="btn-outline-dark">
                <span>Book Consultation</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
