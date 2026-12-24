import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, RotateCcw, ShieldCheck } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { FluidShaderCanvas } from '../../components/motion/FluidShaderCanvas';
import { ComparisonMatrix } from '../../components/comparison/ComparisonMatrix';
import { finderQuestions } from '../../data/comparisonData';
import { partnershipModels } from '../../data/partnershipModels';

export default function CompareProgramsPage() {
  useDocumentMeta({
    title: 'Compare Partner Programs & Model Finder',
    description:
      'Compare Authorized Partner, Referral Partner, and Franchise pathways side by side and use our non-binding Partnership Model Finder.',
    path: '/partners/compare',
  });

  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const allAnswered = finderQuestions.every((q) => Boolean(answers[q.id]));

  const computeRecommendation = () => {
    const scores = { authorized: 0, referral: 0, franchise: 0 };
    finderQuestions.forEach((q) => {
      const selected = q.options.find((o) => o.value === answers[q.id]);
      if (selected?.score) {
        scores.authorized += selected.score.authorized || 0;
        scores.referral += selected.score.referral || 0;
        scores.franchise += selected.score.franchise || 0;
      }
    });
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    setResult({ modelId: sorted[0][0], scores });
  };

  const resetFinder = () => {
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="bg-ivory-50 text-navy-950">
      <section className="relative overflow-hidden bg-navy-950 pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]">
        <FluidShaderCanvas palette="authorized" className="opacity-80" />
        <div className="container-editorial relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Partner Programs', to: '/partners' },
              { label: 'Compare Partner Programs' },
            ]}
            tone="dark"
          />
          <div className="mt-5 max-w-3xl">
            <span className="eyebrow-label text-champagne-300">Interactive Decision Guide</span>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight sm:text-6xl">
              Compare Partner &amp; Franchise Models.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ivory-200/80">
              Review responsibilities, operational expectations, eligibility, and support side by
              side — then answer five quick questions for a non-binding model suggestion.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-editorial">
          <ComparisonMatrix />
        </div>
      </section>

      {/* Interactive Partnership Model Finder */}
      <section id="finder" className="scroll-mt-24 bg-ivory-100 py-16 lg:py-24">
        <div className="container-editorial max-w-4xl">
          <div className="mb-10">
            <span className="eyebrow-label text-champagne-600">Non-Binding Guidance Tool</span>
            <h2 className="mt-3 font-display text-4xl font-semibold text-navy-950 sm:text-5xl">
              Partnership Model Finder.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/70">
              Final eligibility, commercial suitability, and approval always require direct
              consultation with LAX360 Pvt Ltd.
            </p>
          </div>

          <div className="space-y-6">
            {finderQuestions.map((q, idx) => (
              <fieldset
                key={q.id}
                className="rounded-sm border border-navy-950/12 bg-white p-6"
              >
                <legend className="font-display text-2xl font-semibold text-navy-950">
                  <span className="mr-2 font-mono text-xs text-champagne-600">0{idx + 1}</span>
                  {q.question}
                </legend>
                <div className="mt-4 grid grid-cols-1 gap-3">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.value;
                    return (
                      <label
                        key={opt.value}
                        className={`flex cursor-pointer items-center gap-3 rounded-sm border px-4 py-3 text-sm transition-colors ${
                          selected
                            ? 'border-navy-950 bg-navy-950 text-ivory-50'
                            : 'border-navy-950/15 bg-ivory-50 text-navy-900 hover:border-champagne-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          value={opt.value}
                          checked={selected}
                          onChange={() => {
                            setAnswers((prev) => ({ ...prev, [q.id]: opt.value }));
                            setResult(null);
                          }}
                          className="accent-champagne-400"
                        />
                        <span>{opt.label}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              disabled={!allAnswered}
              onClick={computeRecommendation}
              className="btn-primary-champagne disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Compass className="h-4 w-4" />
              <span>View Non-Binding Suggestion</span>
            </button>
            <button type="button" onClick={resetFinder} className="btn-outline-dark">
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>

          {result && (
            <div className="mt-10 rounded-sm border border-champagne-500/50 bg-navy-950 p-8 text-ivory-50 shadow-editorial-dark">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-300">
                <ShieldCheck className="h-4 w-4" />
                <span>Non-Binding Demonstration Suggestion</span>
              </div>
              <h3 className="mt-3 font-display text-4xl font-semibold">
                Suggested to Explore: {partnershipModels[result.modelId].shortTitle}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-200/80">
                {partnershipModels[result.modelId].shortDescription} Note: This result is strictly
                an exploratory guide based on your selected preferences — final suitability and
                approval require consultation with LAX360 Pvt Ltd.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to={partnershipModels[result.modelId].to} className="btn-primary-champagne">
                  <span>Explore {partnershipModels[result.modelId].shortTitle}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={`/consultation?model=${result.modelId}`}
                  className="btn-outline-light"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
