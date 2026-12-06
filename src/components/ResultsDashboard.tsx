import {
  AlertTriangle,
  CheckCircle2,
  Droplets,
  Info,
  Leaf,
  Scale,
  Sprout,
  Sun,
  TrendingUp,
} from 'lucide-react';
import type {
  AgronomyRecommendation,
  SoilClimateInput,
} from '../utils/agronomy';
import type { TranslationBundle } from '../i18n/translations';

interface ResultsDashboardProps {
  t: TranslationBundle;
  recommendation: AgronomyRecommendation | null;
  currentInputs: SoilClimateInput;
}

function FitIndicator({
  label,
  level,
  levelLabel,
}: {
  label: string;
  level: 'optimal' | 'acceptable' | 'limiting';
  levelLabel: string;
}) {
  const Icon =
    level === 'optimal'
      ? CheckCircle2
      : level === 'acceptable'
        ? Info
        : AlertTriangle;

  const textClass =
    level === 'optimal'
      ? 'text-emerald-800'
      : level === 'acceptable'
        ? 'text-slate-700'
        : 'text-amber-800';

  return (
    <div className="py-2 sm:py-0 sm:px-4 first:sm:pl-0 last:sm:pr-0 flex items-center justify-between gap-2">
      <span className="text-xs font-medium text-slate-500">{label}</span>
      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${textClass}`}>
        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{levelLabel}</span>
      </span>
    </div>
  );
}

export function ResultsDashboard({
  t,
  recommendation,
  currentInputs,
}: ResultsDashboardProps) {
  if (!recommendation) {
    return (
      <section
        aria-labelledby="results-empty-heading"
        className="bg-white rounded-xl border border-[#E2DDD3] p-6 sm:p-8 flex flex-col justify-between gap-8"
      >
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#ECFDF5] text-[#065F46]">
            <Sprout className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2
            id="results-empty-heading"
            className="text-2xl font-bold text-slate-900 text-balance"
          >
            {t.results.emptyTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            {t.results.emptySubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#EFECE4] border-y border-[#EFECE4] py-5">
          <div className="pb-4 sm:pb-0 sm:pr-5 space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">
              {t.results.emptyStep1Title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.results.emptyStep1Desc}
            </p>
          </div>
          <div className="py-4 sm:py-0 sm:px-5 space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">
              {t.results.emptyStep2Title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.results.emptyStep2Desc}
            </p>
          </div>
          <div className="pt-4 sm:pt-0 sm:pl-5 space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">
              {t.results.emptyStep3Title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.results.emptyStep3Desc}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-slate-600">
            {t.results.currentSnapshotHeading}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#FAF8F3] rounded-lg px-4 py-3.5">
            <div>
              <div className="text-xs text-slate-500">N · P · K</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {currentInputs.nitrogen} · {currentInputs.phosphorus} ·{' '}
                {currentInputs.potassium}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">
                {t.inputPanel.fields.ph.label}
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {currentInputs.ph}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">
                {t.inputPanel.fields.temperature.label}
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {currentInputs.temperature} {t.inputPanel.units.celsius}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">
                {t.inputPanel.fields.rainfall.label}
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {currentInputs.rainfall} {t.inputPanel.units.mm}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const { topCrop, alternatives, nutrientDiagnostics, fertilizerPlan, inputSnapshot } =
    recommendation;
  const cropInfo = t.results.crops[topCrop.crop.id];
  const phAmendmentInfo = t.results.phAmendments[fertilizerPlan.phAmendment];

  const nutrientIssues = nutrientDiagnostics.filter((d) => d.status === 'deficient');
  const nutrientSummaryText =
    nutrientIssues.length === 0
      ? t.results.fitFactors.optimal
      : `${nutrientIssues
          .map((d) => t.inputPanel.fields[d.nutrient].label)
          .join(', ')} — ${t.results.nutrientStatus.deficient}`;

  const explanationText = t.results.explainFit({
    cropName: cropInfo.name,
    ph: inputSnapshot.ph,
    temp: inputSnapshot.temperature,
    rainfall: inputSnapshot.rainfall,
    phFitLabel: t.results.fitFactors[topCrop.phFit],
    climateFitLabel: t.results.fitFactors[topCrop.climateFit],
    nutrientSummary: nutrientSummaryText,
  });

  const fertilizerNoteText = t.results.explainFertilizerNote({
    cropName: cropInfo.name,
    urea: fertilizerPlan.ureaKgPerHa,
    dap: fertilizerPlan.dapKgPerHa,
    mop: fertilizerPlan.mopKgPerHa,
  });

  return (
    <div className="space-y-5" data-testid="results-dashboard">
      {/* 1. Primary Crop Recommendation Hero Card */}
      <section
        aria-labelledby="top-crop-heading"
        className="bg-white rounded-xl border border-[#E2DDD3] overflow-hidden"
      >
        <div className="bg-[#065F46] px-6 py-5 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-emerald-100">
              {t.results.recommendedCropLabel}
            </p>
            <h2
              id="top-crop-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              {cropInfo.name}
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-100">
              <span>{t.results.seasons[topCrop.crop.season]}</span>
              <span aria-hidden="true">·</span>
              <span>
                {t.results.waterNeedLabel}:{' '}
                {t.results.waterLevels[topCrop.crop.water]}
              </span>
            </div>
          </div>

          <div className="sm:text-right shrink-0">
            <div className="text-xs font-medium text-emerald-100">
              {t.results.suitabilityMatch}
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-bold tabular-nums text-white">
              {topCrop.matchPercent}%
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {cropInfo.summary}
          </p>

          {/* Ideal Crop Windows */}
          <div className="grid grid-cols-3 gap-4 border-t border-[#EFECE4] pt-4">
            <div>
              <div className="text-xs text-slate-500">
                {t.results.idealPhWindow}
              </div>
              <div className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {topCrop.crop.idealPh[0]} – {topCrop.crop.idealPh[1]}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">
                {t.results.idealTempWindow}
              </div>
              <div className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {topCrop.crop.idealTemp[0]}–{topCrop.crop.idealTemp[1]}{' '}
                {t.inputPanel.units.celsius}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">
                {t.results.idealRainWindow}
              </div>
              <div className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {topCrop.crop.idealRainfall[0]}–{topCrop.crop.idealRainfall[1]}{' '}
                {t.inputPanel.units.mm}
              </div>
            </div>
          </div>

          {/* Fit Factors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#EFECE4] border-y border-[#EFECE4] py-2 sm:py-3">
            <FitIndicator
              label={t.results.fitFactors.ph}
              level={topCrop.phFit}
              levelLabel={t.results.fitFactors[topCrop.phFit]}
            />
            <FitIndicator
              label={t.results.fitFactors.climate}
              level={topCrop.climateFit}
              levelLabel={t.results.fitFactors[topCrop.climateFit]}
            />
            <FitIndicator
              label={t.results.fitFactors.nutrients}
              level={topCrop.nutrientFit}
              levelLabel={t.results.fitFactors[topCrop.nutrientFit]}
            />
          </div>

          <div className="bg-[#FAF8F3] rounded-lg p-4 space-y-1">
            <h3 className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-[#065F46]" aria-hidden="true" />
              <span>{t.results.whyItFitsHeading}</span>
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {explanationText}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Soil NPK Diagnostic & pH Balance */}
      <section
        aria-labelledby="soil-diagnostic-heading"
        className="bg-white rounded-xl border border-[#E2DDD3] p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3
            id="soil-diagnostic-heading"
            className="text-base font-bold text-slate-900 flex items-center gap-2"
          >
            <Scale className="w-4 h-4 text-[#065F46]" aria-hidden="true" />
            <span>{t.results.soilDiagnosticHeading}</span>
          </h3>
          <span className="text-xs font-medium text-slate-500">
            {t.results.currentVsTarget}
          </span>
        </div>

        <div className="space-y-4">
          {nutrientDiagnostics.map((diag) => {
            const label = t.inputPanel.fields[diag.nutrient].label;
            const statusText = t.results.nutrientStatus[diag.status];
            const maxScale = Math.max(diag.target * 1.4, diag.current, 100);
            const currentPct = Math.min(100, (diag.current / maxScale) * 100);
            const targetPct = Math.min(100, (diag.target / maxScale) * 100);

            const barColor =
              diag.status === 'deficient'
                ? 'bg-amber-600'
                : diag.status === 'optimal'
                  ? 'bg-[#065F46]'
                  : 'bg-sky-700';

            const StatusIcon =
              diag.status === 'deficient' ? AlertTriangle : CheckCircle2;

            return (
              <div key={diag.nutrient} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-slate-900">{label}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs sm:text-sm font-semibold text-slate-800 tabular-nums">
                      {diag.current} / {diag.target} {t.inputPanel.units.kgHa}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        diag.status === 'deficient'
                          ? 'text-amber-800'
                          : diag.status === 'optimal'
                            ? 'text-emerald-800'
                            : 'text-sky-800'
                      }`}
                    >
                      <StatusIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{statusText}</span>
                    </span>
                  </div>
                </div>

                <div className="relative h-3 rounded-full bg-[#EFECE4] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                    style={{ width: `${currentPct}%` }}
                  />
                  <div
                    title={`Target: ${diag.target}`}
                    className="absolute top-0 bottom-0 w-0.5 bg-slate-900/70"
                    style={{ left: `${targetPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Soil pH Diagnostic Row */}
        <div className="border-t border-[#EFECE4] pt-5 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#EFECE4]">
          <div className="pb-4 md:pb-0 md:pr-5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600">
                {t.results.phStatusHeading}
              </span>
              <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                {inputSnapshot.ph} pH ·{' '}
                {t.results.phCategories[fertilizerPlan.phCategory]}
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.results.phExplanations[fertilizerPlan.phCategory]}
            </p>
          </div>

          <div className="pt-4 md:pt-0 md:pl-5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600">
                {t.results.phAmendmentHeading}
              </span>
              {fertilizerPlan.phAmendmentKgPerHa > 0 && (
                <span className="font-mono text-xs font-semibold text-[#065F46] tabular-nums">
                  ~{fertilizerPlan.phAmendmentKgPerHa} {t.results.perHectare}
                </span>
              )}
            </div>
            <div className="text-sm font-semibold text-slate-900">
              {phAmendmentInfo.title}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {phAmendmentInfo.advice}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Precision Fertilizer Schedule */}
      <section
        aria-labelledby="fertilizer-plan-heading"
        className="bg-white rounded-xl border border-[#E2DDD3] p-6 space-y-5"
      >
        <div>
          <h3
            id="fertilizer-plan-heading"
            className="text-base font-bold text-slate-900 flex items-center gap-2"
          >
            <Leaf className="w-4 h-4 text-[#065F46]" aria-hidden="true" />
            <span>{t.results.fertilizerPlanHeading}</span>
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            {t.results.fertilizerSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#EFECE4] border-y border-[#EFECE4] py-4">
          {[
            {
              title: t.results.ureaTitle,
              subtitle: t.results.ureaSubtitle,
              kgHa: fertilizerPlan.ureaKgPerHa,
              kgAcre: fertilizerPlan.ureaKgPerAcre,
            },
            {
              title: t.results.dapTitle,
              subtitle: t.results.dapSubtitle,
              kgHa: fertilizerPlan.dapKgPerHa,
              kgAcre: fertilizerPlan.dapKgPerAcre,
            },
            {
              title: t.results.mopTitle,
              subtitle: t.results.mopSubtitle,
              kgHa: fertilizerPlan.mopKgPerHa,
              kgAcre: fertilizerPlan.mopKgPerAcre,
            },
          ].map((item, idx) => (
            <div
              key={item.title}
              className={`flex flex-col justify-between gap-3 ${
                idx === 0
                  ? 'pb-4 sm:pb-0 sm:pr-5'
                  : idx === 1
                    ? 'py-4 sm:py-0 sm:px-5'
                    : 'pt-4 sm:pt-0 sm:pl-5'
              }`}
            >
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
              <div>
                {item.kgHa > 0 ? (
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xl font-bold text-[#065F46] tabular-nums">
                      {item.kgHa} {t.results.perHectare}
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                      {item.kgAcre} {t.results.perAcre}
                    </span>
                  </div>
                ) : (
                  <span className="text-xs font-semibold text-emerald-800">
                    {t.results.noFertilizerNeeded}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-[#ECFDF5] p-4 space-y-2">
          <p className="text-sm font-medium text-emerald-950 leading-relaxed">
            {fertilizerNoteText}
          </p>
          <p className="text-xs text-emerald-900 leading-relaxed">
            <span className="font-semibold">{t.results.splitAdviceLabel}: </span>
            {fertilizerPlan.splitApplicationRequired
              ? t.results.splitAdviceText
              : t.results.basalAdviceText}
          </p>
        </div>
      </section>

      {/* 4. Alternative Suitable Crops */}
      <section
        aria-labelledby="alt-crops-heading"
        className="bg-white rounded-xl border border-[#E2DDD3] p-6 space-y-4"
      >
        <h3
          id="alt-crops-heading"
          className="text-base font-bold text-slate-900 flex items-center gap-2"
        >
          <Sun className="w-4 h-4 text-[#065F46]" aria-hidden="true" />
          <span>{t.results.alternativeCropsHeading}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#EFECE4] border-t border-[#EFECE4] pt-4">
          {alternatives.map((alt, idx) => {
            const altInfo = t.results.crops[alt.crop.id];
            return (
              <div
                key={alt.crop.id}
                className={`space-y-1.5 ${
                  idx === 0
                    ? 'pb-4 sm:pb-0 sm:pr-5'
                    : idx === 1
                      ? 'py-4 sm:py-0 sm:px-5'
                      : 'pt-4 sm:pt-0 sm:pl-5'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-900">
                    {altInfo.name}
                  </h4>
                  <span className="font-mono text-sm font-bold text-[#065F46] tabular-nums shrink-0">
                    {alt.matchPercent}%
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span>{t.results.seasons[alt.crop.season]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Droplets className="w-3 h-3" aria-hidden="true" />
                    {t.results.waterLevels[alt.crop.water]}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {altInfo.summary}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
