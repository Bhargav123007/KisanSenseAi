import { useState } from 'react';
import { Header } from './components/Header';
import {
  SoilInputPanel,
  type WeatherStatus,
} from './components/SoilInputPanel';
import { ResultsDashboard } from './components/ResultsDashboard';
import { TRANSLATIONS, type Language } from './i18n/translations';
import {
  DEFAULT_SOIL_INPUT,
  SOIL_PRESETS,
  analyzeSoilAndRecommend,
  buildOpenMeteoUrl,
  clampParameter,
  parseOpenMeteoResponse,
  type AgronomyRecommendation,
  type SoilClimateInput,
  type SoilPresetId,
} from './utils/agronomy';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [selectedPreset, setSelectedPreset] = useState<SoilPresetId | ''>('');
  const [inputs, setInputs] = useState<SoilClimateInput>(DEFAULT_SOIL_INPUT);
  const [recommendation, setRecommendation] =
    useState<AgronomyRecommendation | null>(null);
  const [isStale, setIsStale] = useState(false);
  const [weatherStatus, setWeatherStatus] = useState<WeatherStatus>({
    state: 'idle',
  });

  const t = TRANSLATIONS[language];

  const handleFieldChange = (key: keyof SoilClimateInput, value: number) => {
    const clamped = clampParameter(key, value);
    setInputs((prev) => ({ ...prev, [key]: clamped }));
    setSelectedPreset('');
    if (recommendation !== null) {
      setIsStale(true);
    }
  };

  const handleSelectPreset = (presetId: SoilPresetId) => {
    const preset = SOIL_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setSelectedPreset(presetId);
    setInputs({ ...preset.values });
    setWeatherStatus({ state: 'idle' });
    if (recommendation !== null) {
      setIsStale(true);
    }
  };

  const handleAnalyze = () => {
    const result = analyzeSoilAndRecommend(inputs);
    setRecommendation(result);
    setIsStale(false);
  };

  const handleReset = () => {
    setInputs(DEFAULT_SOIL_INPUT);
    setSelectedPreset('');
    setRecommendation(null);
    setIsStale(false);
    setWeatherStatus({ state: 'idle' });
  };

  const handleDetectWeather = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setWeatherStatus({ state: 'error', reason: 'unavailable' });
      return;
    }

    setWeatherStatus({ state: 'loading' });

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const url = buildOpenMeteoUrl(
            position.coords.latitude,
            position.coords.longitude
          );
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          const json: unknown = await response.json();
          const detected = parseOpenMeteoResponse(json);
          setInputs((prev) => ({
            ...prev,
            temperature: detected.temperature,
            humidity: detected.humidity,
          }));
          setSelectedPreset('');
          setWeatherStatus({ state: 'success' });
          if (recommendation !== null) {
            setIsStale(true);
          }
        } catch {
          setWeatherStatus({ state: 'error', reason: 'network' });
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setWeatherStatus({ state: 'error', reason: 'denied' });
        } else {
          setWeatherStatus({ state: 'error', reason: 'unavailable' });
        }
      },
      { timeout: 10000, maximumAge: 300000 }
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EC] text-slate-900">
      <Header
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        selectedPreset={selectedPreset}
        onSelectPreset={handleSelectPreset}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <SoilInputPanel
              t={t}
              values={inputs}
              onChange={handleFieldChange}
              onDetectWeather={handleDetectWeather}
              weatherStatus={weatherStatus}
              onAnalyze={handleAnalyze}
              onReset={handleReset}
              isStale={isStale}
            />
          </div>

          <div className="lg:col-span-7">
            <ResultsDashboard
              t={t}
              recommendation={recommendation}
              currentInputs={inputs}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
