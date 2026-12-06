import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  Droplets,
  Info,
  Leaf,
  Scale,
  Sprout,
  Square,
  TrendingUp,
  Volume2,
} from 'lucide-react';
import type {
  AgronomyRecommendation,
  MarketDemandLevel,
  SoilClimateInput,
} from '../utils/agronomy';
import type { TranslationBundle } from '../i18n/translations';
import { NutrientGapChart } from './NutrientGapChart';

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
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${textClass}`}
      >
        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{levelLabel}</span>
      </span>
    </div>
  );
}

function getDemandBadgeClasses(level: MarketDemandLevel): string {
  if (level === 'very_high') {
    return 'bg-emerald-50 text-emerald-900 border-emerald-200';
  }
  if (level === 'high') {
    return 'bg-amber-50 text-amber-900 border-amber-200';
  }
  return 'bg-slate-100 text-slate-800 border-slate-200';
}

export function ResultsDashboard({
  t,
  recommendation,
  currentInputs,
}: ResultsDashboardProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceUnsupported, setVoiceUnsupported] = useState(false);

  // Stop active voice synthesis when recommendation changes, language changes, or unmounted
  useEffect(() => {
    setVoiceUnsupported(false);
    setIsSpeaking(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [recommendation, t.speechLocale]);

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

  const {
    topCrop,
    topThree,
    nutrientDiagnostics,
    fertilizerPlan,
    inputSnapshot,
  } = recommendation;
  const cropInfo = t.results.crops[topCrop.crop.id];
  const phAmendmentInfo = t.results.phAmendments[fertilizerPlan.phAmendment];

  const deficientNutrients = nutrientDiagnostics
    .filter((d) => d.status === 'deficient')
    .map((d) => t.inputPanel.fields[d.nutrient].label);

  const whyBullets = t.results.buildWhyBullets({
    cropName: cropInfo.name,
    seasonLabel: t.results.seasons[topCrop.crop.season],
    harvestDays: topCrop.crop.harvestDays,
    waterLabel: t.results.waterLevels[topCrop.crop.water],
    temp: inputSnapshot.temperature,
    humidity: inputSnapshot.humidity,
    rainfall: inputSnapshot.rainfall,
    ph: inputSnapshot.ph,
    phCategoryLabel: t.results.phCategories[fertilizerPlan.phCategory],
    phFitLabel: t.results.fitFactors[topCrop.phFit],
    climateFitLabel: t.results.fitFactors[topCrop.climateFit],
    urea: fertilizerPlan.ureaKgPerHa,
    dap: fertilizerPlan.dapKgPerHa,
    mop: fertilizerPlan.mopKgPerHa,
    deficientNutrients,
    phAmendmentTitle: phAmendmentInfo.title,
    needsPhAmendment: fertilizerPlan.phAmendmentKgPerHa > 0,
  });

  const fertilizerNoteText = t.results.explainFertilizerNote({
    cropName: cropInfo.name,
    urea: fertilizerPlan.ureaKgPerHa,
    dap: fertilizerPlan.dapKgPerHa,
    mop: fertilizerPlan.mopKgPerHa,
  });

  const organicSteps = t.results.buildOrganicSteps(
    fertilizerPlan.organicAlternative,
    fertilizerPlan.phAmendment
  );

  const handleToggleSpeech = () => {
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      setVoiceUnsupported(true);
      return;
    }

    const synth = window.speechSynthesis;
    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }

    synth.cancel();

    const spokenScript = [
      `${cropInfo.name} — ${topCrop.matchPercent}%.`,
      ...whyBullets,
      fertilizerNoteText,
    ].join(' ');

    const utterance = new SpeechSynthesisUtterance(spokenScript);
    utterance.lang = t.speechLocale;
    utterance.rate = 0.95;

    const voices = synth.getVoices();
    const langPrefix = t.speechLocale.split('-')[0];
    const matchingVoice =
      voices.find((v) => v.lang.toLowerCase() === t.speechLocale.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = (event) => {
      setIsSpeaking(false);
      if (event.error !== 'canceled' && event.error !== 'interrupted') {
        setVoiceUnsupported(true);
      }
    };

    setVoiceUnsupported(false);
    setIsSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <div className="space-y-5" data-testid="results-dashboard">
      {/* 1. Primary Crop Hero Card + Crop Info Cards + Top 3 Matches */}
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

          {/* Crop Info Cards for #1 Crop: Season, Harvest Time, Water Needs, Market Demand */}
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-[#EFECE4] pt-4"
            data-testid="crop-info-cards"
          >
            <div className="bg-[#FAF8F3] rounded-lg px-3.5 py-3 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar className="w-3.5 h-3.5 text-[#065F46]" aria-hidden="true" />
                <span>{t.results.seasonLabel}</span>
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {t.results.seasons[topCrop.crop.season]}
              </div>
            </div>

            <div className="bg-[#FAF8F3] rounded-lg px-3.5 py-3 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5 text-[#065F46]" aria-hidden="true" />
                <span>{t.results.harvestTimeLabel}</span>
              </div>
              <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {topCrop.crop.harvestDays[0]}–{topCrop.crop.harvestDays[1]}{' '}
                {t.results.daysUnit}
              </div>
            </div>

            <div className="bg-[#FAF8F3] rounded-lg px-3.5 py-3 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Droplets className="w-3.5 h-3.5 text-[#065F46]" aria-hidden="true" />
                <span>{t.results.waterNeedLabel}</span>
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {t.results.waterLevels[topCrop.crop.water]}
              </div>
            </div>

            <div className="bg-[#FAF8F3] rounded-lg px-3.5 py-3 space-y-1.5">
              <div className="text-xs text-slate-500">
                {t.results.marketDemandLabel}
              </div>
              <div>
                <span
                  data-testid="market-demand-badge"
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-semibold whitespace-nowrap ${getDemandBadgeClasses(
                    topCrop.crop.marketDemand
                  )}`}
                >
                  <TrendingUp className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{t.results.marketDemands[topCrop.crop.marketDemand]}</span>
                </span>
              </div>
            </div>
          </div>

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

          {/* Top 3 Recommended Crops Comparison Strip */}
          <div className="space-y-3" data-testid="top-three-crops">
            <h3 className="text-xs font-semibold text-slate-600">
              {t.results.topThreeHeading}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#EFECE4] border border-[#EFECE4] rounded-lg overflow-hidden">
              {topThree.map((match, idx) => {
                const info = t.results.crops[match.crop.id];
                const isFirst = idx === 0;
                return (
                  <div
                    key={match.crop.id}
                    className={`p-3.5 space-y-1.5 ${
                      isFirst ? 'bg-[#ECFDF5]/70' : 'bg-white'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-1.5 min-w-0">
                        <span className="font-mono text-xs font-bold text-[#065F46] shrink-0">
                          #{idx + 1}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 truncate">
                          {info.name}
                        </h4>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#065F46] tabular-nums shrink-0">
                        {match.matchPercent}%
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 tabular-nums">
                      <span>{t.results.seasons[match.crop.season]}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {match.crop.harvestDays[0]}–{match.crop.harvestDays[1]}{' '}
                        {t.results.daysUnit}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {info.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Simple Explanation ("Why this works for your farm") + Voice Assist */}
      <section
        aria-labelledby="why-works-heading"
        className="bg-white rounded-xl border border-[#E2DDD3] p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3
            id="why-works-heading"
            className="text-base font-bold text-slate-900 flex items-center gap-2"
          >
            <Sprout className="w-4 h-4 text-[#065F46]" aria-hidden="true" />
            <span>{t.results.whyItFitsHeading}</span>
          </h3>

          <button
            type="button"
            onClick={handleToggleSpeech}
            aria-pressed={isSpeaking}
            data-testid="listen-advice-button"
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] ${
              isSpeaking
                ? 'bg-slate-900 text-white hover:bg-slate-800'
                : 'border border-[#065F46]/30 bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5]'
            }`}
          >
            {isSpeaking ? (
              <Square className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isSpeaking
                ? t.results.stopListeningButton
                : t.results.listenButton}
            </span>
          </button>
        </div>

        {voiceUnsupported && (
          <div
            role="status"
            className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900"
          >
            {t.results.voiceUnsupported}
          </div>
        )}

        <ul
          className="space-y-2.5 text-sm text-slate-700 leading-relaxed"
          data-testid="why-it-works-list"
        >
          {whyBullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle2
                className="w-4 h-4 text-[#065F46] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Fertilizer & Nutrient Gap Analyzer (Visual Comparison Bar Chart + pH Balance) */}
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
        </div>

        <NutrientGapChart t={t} diagnostics={nutrientDiagnostics} />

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

      {/* 4. Precision Fertilizer Schedule + Organic Alternative */}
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
              key: 'urea',
              title: t.results.ureaTitle,
              subtitle: t.results.ureaSubtitle,
              kgHa: fertilizerPlan.ureaKgPerHa,
              kgAcre: fertilizerPlan.ureaKgPerAcre,
              extra: null,
            },
            {
              key: 'dap',
              title: t.results.dapTitle,
              subtitle: t.results.dapSubtitle,
              kgHa: fertilizerPlan.dapKgPerHa,
              kgAcre: fertilizerPlan.dapKgPerAcre,
              extra:
                fertilizerPlan.sspKgPerHa > 0
                  ? t.results.sspAlternative(
                      fertilizerPlan.sspKgPerHa,
                      fertilizerPlan.ureaWithSspKgPerHa
                    )
                  : null,
            },
            {
              key: 'mop',
              title: t.results.mopTitle,
              subtitle: t.results.mopSubtitle,
              kgHa: fertilizerPlan.mopKgPerHa,
              kgAcre: fertilizerPlan.mopKgPerAcre,
              extra: null,
            },
          ].map((item, idx) => (
            <div
              key={item.key}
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
              <div className="space-y-1.5">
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
                {item.extra && (
                  <p className="text-[11px] text-slate-600 leading-snug bg-[#FAF8F3] rounded-md px-2.5 py-1.5">
                    {item.extra}
                  </p>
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

        {/* Organic & Bio-Fertilizer Alternative */}
        <div
          className="border-t border-[#EFECE4] pt-5 space-y-3"
          data-testid="organic-alternative"
        >
          <div>
            <h4 className="text-sm font-bold text-slate-900">
              {t.results.organicHeading}
            </h4>
            <p className="text-xs text-slate-600 mt-0.5">
              {t.results.organicSubtitle}
            </p>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
            {organicSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Leaf
                  className="w-3.5 h-3.5 text-[#065F46] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
