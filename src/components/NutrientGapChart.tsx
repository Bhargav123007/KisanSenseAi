import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { NutrientDiagnostic } from '../utils/agronomy';
import type { TranslationBundle } from '../i18n/translations';

interface NutrientGapChartProps {
  t: TranslationBundle;
  diagnostics: NutrientDiagnostic[];
}

export function NutrientGapChart({ t, diagnostics }: NutrientGapChartProps) {
  const rawMax = Math.max(
    100,
    ...diagnostics.flatMap((d) => [d.current, d.target])
  );
  // Round ceiling up to nearest 25 for clean axis ticks
  const axisMax = Math.ceil((rawMax * 1.15) / 25) * 25;
  const midTick = Math.round(axisMax / 2);

  return (
    <div
      className="space-y-4"
      data-testid="nutrient-comparison-chart"
      role="region"
      aria-label={t.results.soilDiagnosticHeading}
    >
      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-slate-500 font-medium">
          {t.results.currentVsTarget} ({t.inputPanel.units.kgHa})
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center gap-1.5">
            <span className="inline-flex items-center gap-0.5" aria-hidden="true">
              <span className="w-2.5 h-3 rounded-l-xs bg-[#065F46] inline-block" />
              <span className="w-2.5 h-3 rounded-r-xs bg-amber-600 inline-block" />
            </span>
            <span className="font-medium text-slate-700">
              {t.results.chartUserSoil}
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-xs bg-slate-600 inline-block"
              aria-hidden="true"
            />
            <span className="font-medium text-slate-700">
              {t.results.chartCropTarget}
            </span>
          </div>
        </div>
      </div>

      {/* Grouped Vertical Bar Chart */}
      <div className="rounded-lg border border-[#EFECE4] bg-[#FAF8F3] p-4 sm:p-5">
        <div className="flex gap-3">
          {/* Y-Axis Scale */}
          <div
            className="flex flex-col justify-between text-right font-mono text-[11px] text-slate-500 tabular-nums h-44 pt-5 pb-1 select-none shrink-0 w-9"
            aria-hidden="true"
          >
            <span>{axisMax}</span>
            <span>{midTick}</span>
            <span>0</span>
          </div>

          {/* Plot Area */}
          <div className="relative flex-1 h-44 pt-5 border-b border-l border-slate-300">
            {/* Horizontal Reference Gridlines */}
            <div
              className="absolute inset-x-0 top-5 border-t border-dashed border-slate-300/80 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 top-[55%] border-t border-dashed border-slate-300/80 pointer-events-none"
              aria-hidden="true"
            />

            {/* 3 Nutrient Bar Groups */}
            <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-6 h-full items-end px-2 sm:px-6">
              {diagnostics.map((diag) => {
                const userPct = Math.max(
                  4,
                  Math.min(100, (diag.current / axisMax) * 100)
                );
                const targetPct = Math.max(
                  4,
                  Math.min(100, (diag.target / axisMax) * 100)
                );
                const userBarColor =
                  diag.status === 'deficient'
                    ? 'bg-amber-600'
                    : diag.status === 'optimal'
                      ? 'bg-[#065F46]'
                      : 'bg-sky-700';

                return (
                  <div
                    key={diag.nutrient}
                    className="flex items-end justify-center gap-1.5 sm:gap-3 h-full"
                  >
                    {/* User Soil Bar */}
                    <div className="flex flex-col items-center justify-end h-full">
                      <span className="font-mono text-[11px] sm:text-xs font-bold text-slate-900 tabular-nums mb-1">
                        {diag.current}
                      </span>
                      <div
                        className={`w-7 sm:w-11 rounded-t-md transition-all duration-300 ${userBarColor}`}
                        style={{ height: `${userPct}%` }}
                        title={`${t.results.chartUserSoil}: ${diag.current} ${t.inputPanel.units.kgHa}`}
                      />
                    </div>

                    {/* Ideal Crop Target Bar */}
                    <div className="flex flex-col items-center justify-end h-full">
                      <span className="font-mono text-[11px] sm:text-xs font-semibold text-slate-600 tabular-nums mb-1">
                        {diag.target}
                      </span>
                      <div
                        className="w-7 sm:w-11 rounded-t-md bg-slate-600 transition-all duration-300"
                        style={{ height: `${targetPct}%` }}
                        title={`${t.results.chartCropTarget}: ${diag.target} ${t.inputPanel.units.kgHa}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* X-Axis Labels & Gap Deltas */}
        <div className="flex gap-3 mt-3">
          <div className="w-9 shrink-0" aria-hidden="true" />
          <div className="flex-1 grid grid-cols-3 gap-2 sm:gap-6 px-1 sm:px-4">
            {diagnostics.map((diag) => {
              const label = t.inputPanel.fields[diag.nutrient].label;
              const statusLabel = t.results.nutrientStatus[diag.status];
              const StatusIcon =
                diag.status === 'deficient' ? AlertTriangle : CheckCircle2;
              const delta = diag.current - diag.target;
              const deltaText =
                diag.status === 'deficient'
                  ? `${t.results.gapDeficit}: ${Math.abs(delta)} ${t.inputPanel.units.kgHa}`
                  : delta > 0
                    ? `${t.results.gapSurplus}: +${delta} ${t.inputPanel.units.kgHa}`
                    : statusLabel;

              return (
                <div
                  key={diag.nutrient}
                  className="text-center space-y-0.5"
                >
                  <div className="text-xs sm:text-sm font-semibold text-slate-900">
                    {label}
                  </div>
                  <div
                    className={`inline-flex items-center justify-center gap-1 text-[11px] sm:text-xs font-semibold tabular-nums ${
                      diag.status === 'deficient'
                        ? 'text-amber-800'
                        : diag.status === 'optimal'
                          ? 'text-emerald-800'
                          : 'text-sky-800'
                    }`}
                  >
                    <StatusIcon className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{deltaText}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
