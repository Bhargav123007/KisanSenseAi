import {
  CloudRain,
  Droplets,
  Gauge,
  Loader2,
  MapPin,
  RotateCcw,
  SearchCheck,
  Thermometer,
} from 'lucide-react';
import {
  PARAMETER_BOUNDS,
  type SoilClimateInput,
} from '../utils/agronomy';
import type { TranslationBundle } from '../i18n/translations';

export type WeatherStatus =
  | { state: 'idle' }
  | { state: 'loading' }
  | { state: 'success' }
  | { state: 'error'; reason: 'denied' | 'unavailable' | 'network' };

interface SoilInputPanelProps {
  t: TranslationBundle;
  values: SoilClimateInput;
  onChange: (key: keyof SoilClimateInput, value: number) => void;
  onDetectWeather: () => void;
  weatherStatus: WeatherStatus;
  onAnalyze: () => void;
  onReset: () => void;
  isStale: boolean;
}

interface SliderFieldProps {
  id: keyof SoilClimateInput;
  label: string;
  hint: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

function SliderField({
  id,
  label,
  hint,
  unit,
  value,
  min,
  max,
  step,
  onChange,
}: SliderFieldProps) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <div>
          <label
            htmlFor={`input-${id}`}
            className="block text-sm font-semibold text-slate-900"
          >
            {label}
          </label>
          <p className="text-xs text-slate-500">{hint}</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <input
            id={`input-${id}`}
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => {
              const parsed = parseFloat(e.target.value);
              if (!Number.isNaN(parsed)) {
                onChange(parsed);
              }
            }}
            onBlur={(e) => {
              const parsed = parseFloat(e.target.value);
              if (Number.isNaN(parsed)) {
                onChange(min);
              } else {
                onChange(Math.min(max, Math.max(min, parsed)));
              }
            }}
            className="w-20 rounded-md border border-slate-300 bg-[#FAF8F3] px-2.5 py-1.5 text-right font-mono text-sm font-semibold text-slate-900 tabular-nums focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/20"
          />
          <span className="w-12 text-xs font-medium text-slate-600 tabular-nums">
            {unit}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] text-slate-400 tabular-nums w-7">
          {min}
        </span>
        <input
          aria-label={`${label} slider`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          style={{
            background: `linear-gradient(to right, #065F46 0%, #065F46 ${pct}%, #E2DDD3 ${pct}%, #E2DDD3 100%)`,
          }}
          className="soil-slider w-full"
        />
        <span className="font-mono text-[11px] text-slate-400 tabular-nums w-8 text-right">
          {max}
        </span>
      </div>
    </div>
  );
}

export function SoilInputPanel({
  t,
  values,
  onChange,
  onDetectWeather,
  weatherStatus,
  onAnalyze,
  onReset,
  isStale,
}: SoilInputPanelProps) {
  const { fields, units } = t.inputPanel;

  const weatherMessage =
    weatherStatus.state === 'success'
      ? t.inputPanel.weatherUpdated
      : weatherStatus.state === 'error'
        ? weatherStatus.reason === 'denied'
          ? t.inputPanel.weatherErrorDenied
          : weatherStatus.reason === 'unavailable'
            ? t.inputPanel.weatherErrorUnavailable
            : t.inputPanel.weatherErrorNetwork
        : null;

  return (
    <section
      aria-labelledby="soil-input-heading"
      className="bg-white rounded-xl border border-[#E2DDD3] p-5 space-y-4"
    >
      <div className="border-b border-[#EFECE4] pb-3">
        <h2
          id="soil-input-heading"
          className="text-lg font-bold text-slate-900"
        >
          {t.inputPanel.heading}
        </h2>
        <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
          {t.inputPanel.subtitle}
        </p>
      </div>

      {/* Group 1: Primary Soil Nutrients & pH */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <Gauge className="w-4 h-4 text-[#065F46]" aria-hidden="true" />
          <span>{t.inputPanel.soilNutrientsSection}</span>
        </div>

        <div className="space-y-3">
          <SliderField
            id="nitrogen"
            label={fields.nitrogen.label}
            hint={fields.nitrogen.hint}
            unit={units.kgHa}
            value={values.nitrogen}
            min={PARAMETER_BOUNDS.nitrogen.min}
            max={PARAMETER_BOUNDS.nitrogen.max}
            step={PARAMETER_BOUNDS.nitrogen.step}
            onChange={(val) => onChange('nitrogen', val)}
          />
          <SliderField
            id="phosphorus"
            label={fields.phosphorus.label}
            hint={fields.phosphorus.hint}
            unit={units.kgHa}
            value={values.phosphorus}
            min={PARAMETER_BOUNDS.phosphorus.min}
            max={PARAMETER_BOUNDS.phosphorus.max}
            step={PARAMETER_BOUNDS.phosphorus.step}
            onChange={(val) => onChange('phosphorus', val)}
          />
          <SliderField
            id="potassium"
            label={fields.potassium.label}
            hint={fields.potassium.hint}
            unit={units.kgHa}
            value={values.potassium}
            min={PARAMETER_BOUNDS.potassium.min}
            max={PARAMETER_BOUNDS.potassium.max}
            step={PARAMETER_BOUNDS.potassium.step}
            onChange={(val) => onChange('potassium', val)}
          />
          <SliderField
            id="ph"
            label={fields.ph.label}
            hint={fields.ph.hint}
            unit={units.ph}
            value={values.ph}
            min={PARAMETER_BOUNDS.ph.min}
            max={PARAMETER_BOUNDS.ph.max}
            step={PARAMETER_BOUNDS.ph.step}
            onChange={(val) => onChange('ph', val)}
          />
        </div>
      </div>

      <hr className="border-[#EFECE4]" />

      {/* Group 2: Climate & Weather Auto-Detect */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <Thermometer className="w-4 h-4 text-[#065F46]" aria-hidden="true" />
            <span>{t.inputPanel.climateSection}</span>
          </div>

          <button
            type="button"
            onClick={onDetectWeather}
            disabled={weatherStatus.state === 'loading'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#065F46]/30 bg-[#ECFDF5] px-3 py-1.5 text-xs font-semibold text-[#065F46] hover:bg-[#D1FAE5] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {weatherStatus.state === 'loading' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {weatherStatus.state === 'loading'
                ? t.inputPanel.detectingWeather
                : t.inputPanel.detectWeather}
            </span>
          </button>
        </div>

        {weatherMessage && (
          <div
            role="status"
            className={`rounded-lg border px-3 py-2 text-xs font-medium ${
              weatherStatus.state === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            {weatherMessage}
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-start gap-2.5">
            <Thermometer
              className="w-4 h-4 text-slate-400 mt-1 shrink-0 hidden sm:block"
              aria-hidden="true"
            />
            <div className="flex-1">
              <SliderField
                id="temperature"
                label={fields.temperature.label}
                hint={fields.temperature.hint}
                unit={units.celsius}
                value={values.temperature}
                min={PARAMETER_BOUNDS.temperature.min}
                max={PARAMETER_BOUNDS.temperature.max}
                step={PARAMETER_BOUNDS.temperature.step}
                onChange={(val) => onChange('temperature', val)}
              />
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Droplets
              className="w-4 h-4 text-slate-400 mt-1 shrink-0 hidden sm:block"
              aria-hidden="true"
            />
            <div className="flex-1">
              <SliderField
                id="humidity"
                label={fields.humidity.label}
                hint={fields.humidity.hint}
                unit={units.percent}
                value={values.humidity}
                min={PARAMETER_BOUNDS.humidity.min}
                max={PARAMETER_BOUNDS.humidity.max}
                step={PARAMETER_BOUNDS.humidity.step}
                onChange={(val) => onChange('humidity', val)}
              />
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CloudRain
              className="w-4 h-4 text-slate-400 mt-1 shrink-0 hidden sm:block"
              aria-hidden="true"
            />
            <div className="flex-1">
              <SliderField
                id="rainfall"
                label={fields.rainfall.label}
                hint={fields.rainfall.hint}
                unit={units.mm}
                value={values.rainfall}
                min={PARAMETER_BOUNDS.rainfall.min}
                max={PARAMETER_BOUNDS.rainfall.max}
                step={PARAMETER_BOUNDS.rainfall.step}
                onChange={(val) => onChange('rainfall', val)}
              />
            </div>
          </div>
        </div>
      </div>

      {isStale && (
        <div
          role="status"
          className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900"
        >
          {t.inputPanel.staleWarning}
        </div>
      )}

      {/* Primary Action Row */}
      <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="button"
          onClick={onAnalyze}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#065F46] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#044E3A] active:translate-y-px transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
        >
          <SearchCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.inputPanel.analyzeButton}</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
        >
          <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.inputPanel.resetButton}</span>
        </button>
      </div>
    </section>
  );
}
