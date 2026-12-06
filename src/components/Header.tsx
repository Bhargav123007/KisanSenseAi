import { FlaskConical, Languages, Sprout } from 'lucide-react';
import { SOIL_PRESETS, type SoilPresetId } from '../utils/agronomy';
import type { Language, TranslationBundle } from '../i18n/translations';

interface HeaderProps {
  t: TranslationBundle;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  selectedPreset: SoilPresetId | '';
  onSelectPreset: (presetId: SoilPresetId) => void;
}

const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'gu', label: 'ગુજરાતી' },
];

export function Header({
  t,
  language,
  onLanguageChange,
  selectedPreset,
  onSelectPreset,
}: HeaderProps) {
  return (
    <header className="bg-white border-b border-[#E2DDD3]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#065F46] text-white shrink-0">
            <Sprout className="w-5 h-5" aria-hidden="true" />
          </span>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap">
            {t.appTitle}
          </h1>
        </div>

        {/* Zone 2: Sample Soil Data Preset Selector */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
          <label
            htmlFor="soil-preset-select"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0"
          >
            <FlaskConical className="w-4 h-4 text-[#065F46]" aria-hidden="true" />
            <span>{t.loadSampleLabel}</span>
          </label>
          <select
            id="soil-preset-select"
            value={selectedPreset}
            onChange={(e) => {
              const value = e.target.value as SoilPresetId | '';
              if (value) {
                onSelectPreset(value);
              }
            }}
            className="w-full sm:w-64 rounded-lg border border-slate-300 bg-[#FAF8F3] px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/20 transition-colors cursor-pointer"
          >
            <option value="">{t.selectPresetPlaceholder}</option>
            {SOIL_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {t.presets[preset.id]}
              </option>
            ))}
          </select>
        </div>

        {/* Zone 3: Language Toggle (English / Hindi / Gujarati) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 whitespace-nowrap sr-only sm:not-sr-only">
            <Languages className="w-4 h-4 text-slate-500" aria-hidden="true" />
            <span>{t.languageLabel}</span>
          </span>
          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center p-1 rounded-lg bg-[#F1ECE1] border border-[#E2DDD3]"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const isActive = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLanguageChange(opt.code)}
                  aria-pressed={isActive}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#065F46] ${
                    isActive
                      ? 'bg-[#065F46] text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-white/60'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
