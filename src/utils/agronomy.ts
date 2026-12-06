export type CropId =
  | 'rice'
  | 'wheat'
  | 'maize'
  | 'cotton'
  | 'sugarcane'
  | 'groundnut'
  | 'chickpea'
  | 'soybean'
  | 'pearl_millet'
  | 'finger_millet'
  | 'potato'
  | 'mustard';

export type SoilPresetId =
  | 'alluvial_high_n'
  | 'black_cotton_low_p'
  | 'sandy_acidic'
  | 'loamy_balanced'
  | 'arid_low_moisture';

export type NutrientStatus = 'deficient' | 'optimal' | 'excess';
export type PhCategory =
  | 'strongly_acidic'
  | 'slightly_acidic'
  | 'optimal'
  | 'slightly_alkaline'
  | 'strongly_alkaline';

export type SeasonType = 'kharif' | 'rabi' | 'annual' | 'zaid';
export type WaterRequirement = 'high' | 'moderate' | 'low';

export interface SoilClimateInput {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  ph: number;
  temperature: number;
  humidity: number;
  rainfall: number;
}

export interface ParameterBound {
  min: number;
  max: number;
  step: number;
  unit: string;
}

export const PARAMETER_BOUNDS: Record<keyof SoilClimateInput, ParameterBound> = {
  nitrogen: { min: 0, max: 140, step: 1, unit: 'kg/ha' },
  phosphorus: { min: 0, max: 145, step: 1, unit: 'kg/ha' },
  potassium: { min: 0, max: 205, step: 1, unit: 'kg/ha' },
  ph: { min: 3.5, max: 9.5, step: 0.1, unit: 'pH' },
  temperature: { min: 5, max: 48, step: 0.5, unit: '°C' },
  humidity: { min: 10, max: 100, step: 1, unit: '%' },
  rainfall: { min: 10, max: 350, step: 1, unit: 'mm' },
};

export interface SoilPreset {
  id: SoilPresetId;
  values: SoilClimateInput;
}

export const SOIL_PRESETS: SoilPreset[] = [
  {
    id: 'alluvial_high_n',
    values: {
      nitrogen: 112,
      phosphorus: 48,
      potassium: 54,
      ph: 6.8,
      temperature: 27,
      humidity: 80,
      rainfall: 195,
    },
  },
  {
    id: 'black_cotton_low_p',
    values: {
      nitrogen: 65,
      phosphorus: 16,
      potassium: 62,
      ph: 7.7,
      temperature: 30,
      humidity: 54,
      rainfall: 78,
    },
  },
  {
    id: 'sandy_acidic',
    values: {
      nitrogen: 28,
      phosphorus: 22,
      potassium: 34,
      ph: 5.1,
      temperature: 24,
      humidity: 68,
      rainfall: 92,
    },
  },
  {
    id: 'loamy_balanced',
    values: {
      nitrogen: 82,
      phosphorus: 52,
      potassium: 58,
      ph: 6.6,
      temperature: 20,
      humidity: 62,
      rainfall: 72,
    },
  },
  {
    id: 'arid_low_moisture',
    values: {
      nitrogen: 24,
      phosphorus: 18,
      potassium: 32,
      ph: 7.9,
      temperature: 34,
      humidity: 34,
      rainfall: 38,
    },
  },
];

export const DEFAULT_SOIL_INPUT: SoilClimateInput = {
  nitrogen: 75,
  phosphorus: 42,
  potassium: 48,
  ph: 6.5,
  temperature: 26,
  humidity: 65,
  rainfall: 95,
};

interface RangeSpec {
  min: number;
  max: number;
  tolerance: number;
  weight: number;
}

export interface CropProfile {
  id: CropId;
  season: SeasonType;
  water: WaterRequirement;
  targetNPK: { n: number; p: number; k: number };
  idealPh: [number, number];
  idealTemp: [number, number];
  idealRainfall: [number, number];
  ranges: {
    nitrogen: RangeSpec;
    phosphorus: RangeSpec;
    potassium: RangeSpec;
    ph: RangeSpec;
    temperature: RangeSpec;
    humidity: RangeSpec;
    rainfall: RangeSpec;
  };
}

export const CROP_PROFILES: CropProfile[] = [
  {
    id: 'rice',
    season: 'kharif',
    water: 'high',
    targetNPK: { n: 100, p: 50, k: 50 },
    idealPh: [5.5, 7.0],
    idealTemp: [22, 34],
    idealRainfall: [150, 280],
    ranges: {
      nitrogen: { min: 80, max: 125, tolerance: 45, weight: 1.3 },
      phosphorus: { min: 35, max: 65, tolerance: 35, weight: 1.0 },
      potassium: { min: 35, max: 65, tolerance: 35, weight: 1.0 },
      ph: { min: 5.5, max: 7.0, tolerance: 1.2, weight: 1.6 },
      temperature: { min: 22, max: 34, tolerance: 8, weight: 1.6 },
      humidity: { min: 70, max: 92, tolerance: 22, weight: 1.3 },
      rainfall: { min: 150, max: 290, tolerance: 75, weight: 2.0 },
    },
  },
  {
    id: 'wheat',
    season: 'rabi',
    water: 'moderate',
    targetNPK: { n: 90, p: 50, k: 45 },
    idealPh: [6.0, 7.6],
    idealTemp: [12, 24],
    idealRainfall: [45, 105],
    ranges: {
      nitrogen: { min: 70, max: 115, tolerance: 45, weight: 1.2 },
      phosphorus: { min: 38, max: 68, tolerance: 35, weight: 1.0 },
      potassium: { min: 32, max: 62, tolerance: 35, weight: 0.9 },
      ph: { min: 6.0, max: 7.6, tolerance: 1.2, weight: 1.6 },
      temperature: { min: 12, max: 24, tolerance: 7, weight: 2.0 },
      humidity: { min: 45, max: 72, tolerance: 22, weight: 1.0 },
      rainfall: { min: 45, max: 105, tolerance: 55, weight: 1.5 },
    },
  },
  {
    id: 'maize',
    season: 'kharif',
    water: 'moderate',
    targetNPK: { n: 85, p: 50, k: 50 },
    idealPh: [5.8, 7.3],
    idealTemp: [18, 30],
    idealRainfall: [60, 125],
    ranges: {
      nitrogen: { min: 65, max: 105, tolerance: 40, weight: 1.2 },
      phosphorus: { min: 35, max: 65, tolerance: 30, weight: 1.0 },
      potassium: { min: 35, max: 65, tolerance: 35, weight: 0.9 },
      ph: { min: 5.8, max: 7.3, tolerance: 1.2, weight: 1.5 },
      temperature: { min: 18, max: 30, tolerance: 8, weight: 1.5 },
      humidity: { min: 50, max: 78, tolerance: 22, weight: 1.0 },
      rainfall: { min: 60, max: 125, tolerance: 55, weight: 1.5 },
    },
  },
  {
    id: 'cotton',
    season: 'kharif',
    water: 'moderate',
    targetNPK: { n: 80, p: 45, k: 55 },
    idealPh: [6.2, 8.2],
    idealTemp: [22, 36],
    idealRainfall: [55, 110],
    ranges: {
      nitrogen: { min: 55, max: 100, tolerance: 45, weight: 1.1 },
      phosphorus: { min: 25, max: 58, tolerance: 35, weight: 0.9 },
      potassium: { min: 40, max: 80, tolerance: 40, weight: 1.1 },
      ph: { min: 6.2, max: 8.2, tolerance: 1.1, weight: 1.7 },
      temperature: { min: 22, max: 36, tolerance: 7, weight: 1.7 },
      humidity: { min: 42, max: 70, tolerance: 20, weight: 1.2 },
      rainfall: { min: 55, max: 110, tolerance: 50, weight: 1.6 },
    },
  },
  {
    id: 'sugarcane',
    season: 'annual',
    water: 'high',
    targetNPK: { n: 120, p: 55, k: 75 },
    idealPh: [6.0, 7.8],
    idealTemp: [24, 35],
    idealRainfall: [120, 240],
    ranges: {
      nitrogen: { min: 95, max: 140, tolerance: 45, weight: 1.3 },
      phosphorus: { min: 35, max: 70, tolerance: 35, weight: 1.0 },
      potassium: { min: 55, max: 110, tolerance: 45, weight: 1.2 },
      ph: { min: 6.0, max: 7.8, tolerance: 1.2, weight: 1.5 },
      temperature: { min: 24, max: 35, tolerance: 7, weight: 1.6 },
      humidity: { min: 65, max: 88, tolerance: 22, weight: 1.2 },
      rainfall: { min: 120, max: 240, tolerance: 70, weight: 1.8 },
    },
  },
  {
    id: 'groundnut',
    season: 'kharif',
    water: 'moderate',
    targetNPK: { n: 30, p: 55, k: 45 },
    idealPh: [5.4, 7.0],
    idealTemp: [22, 33],
    idealRainfall: [50, 110],
    ranges: {
      nitrogen: { min: 15, max: 50, tolerance: 35, weight: 1.2 },
      phosphorus: { min: 35, max: 75, tolerance: 35, weight: 1.1 },
      potassium: { min: 30, max: 65, tolerance: 35, weight: 1.0 },
      ph: { min: 5.4, max: 7.0, tolerance: 1.2, weight: 1.7 },
      temperature: { min: 22, max: 33, tolerance: 7, weight: 1.5 },
      humidity: { min: 50, max: 78, tolerance: 22, weight: 1.0 },
      rainfall: { min: 50, max: 110, tolerance: 50, weight: 1.5 },
    },
  },
  {
    id: 'chickpea',
    season: 'rabi',
    water: 'low',
    targetNPK: { n: 30, p: 55, k: 40 },
    idealPh: [6.0, 8.0],
    idealTemp: [15, 28],
    idealRainfall: [30, 75],
    ranges: {
      nitrogen: { min: 15, max: 50, tolerance: 35, weight: 1.2 },
      phosphorus: { min: 35, max: 75, tolerance: 35, weight: 1.1 },
      potassium: { min: 25, max: 65, tolerance: 35, weight: 0.9 },
      ph: { min: 6.0, max: 8.0, tolerance: 1.2, weight: 1.5 },
      temperature: { min: 15, max: 28, tolerance: 8, weight: 1.5 },
      humidity: { min: 28, max: 60, tolerance: 22, weight: 1.4 },
      rainfall: { min: 30, max: 75, tolerance: 40, weight: 1.8 },
    },
  },
  {
    id: 'soybean',
    season: 'kharif',
    water: 'moderate',
    targetNPK: { n: 35, p: 65, k: 50 },
    idealPh: [6.0, 7.6],
    idealTemp: [20, 32],
    idealRainfall: [65, 130],
    ranges: {
      nitrogen: { min: 20, max: 65, tolerance: 40, weight: 1.1 },
      phosphorus: { min: 30, max: 80, tolerance: 40, weight: 1.0 },
      potassium: { min: 35, max: 75, tolerance: 35, weight: 1.0 },
      ph: { min: 6.0, max: 7.6, tolerance: 1.2, weight: 1.6 },
      temperature: { min: 20, max: 32, tolerance: 7, weight: 1.5 },
      humidity: { min: 52, max: 80, tolerance: 20, weight: 1.1 },
      rainfall: { min: 65, max: 130, tolerance: 50, weight: 1.5 },
    },
  },
  {
    id: 'pearl_millet',
    season: 'kharif',
    water: 'low',
    targetNPK: { n: 50, p: 30, k: 30 },
    idealPh: [5.5, 8.2],
    idealTemp: [26, 39],
    idealRainfall: [25, 65],
    ranges: {
      nitrogen: { min: 15, max: 65, tolerance: 40, weight: 1.2 },
      phosphorus: { min: 12, max: 45, tolerance: 30, weight: 1.1 },
      potassium: { min: 15, max: 50, tolerance: 30, weight: 1.0 },
      ph: { min: 5.5, max: 8.2, tolerance: 1.2, weight: 1.5 },
      temperature: { min: 26, max: 39, tolerance: 7, weight: 1.8 },
      humidity: { min: 22, max: 55, tolerance: 22, weight: 1.5 },
      rainfall: { min: 25, max: 65, tolerance: 35, weight: 2.0 },
    },
  },
  {
    id: 'finger_millet',
    season: 'kharif',
    water: 'low',
    targetNPK: { n: 45, p: 35, k: 35 },
    idealPh: [4.6, 6.5],
    idealTemp: [20, 31],
    idealRainfall: [60, 120],
    ranges: {
      nitrogen: { min: 15, max: 60, tolerance: 35, weight: 1.3 },
      phosphorus: { min: 15, max: 48, tolerance: 30, weight: 1.1 },
      potassium: { min: 20, max: 55, tolerance: 30, weight: 1.1 },
      ph: { min: 4.6, max: 6.5, tolerance: 1.1, weight: 2.1 },
      temperature: { min: 20, max: 31, tolerance: 7, weight: 1.4 },
      humidity: { min: 50, max: 82, tolerance: 22, weight: 1.1 },
      rainfall: { min: 60, max: 120, tolerance: 45, weight: 1.5 },
    },
  },
  {
    id: 'potato',
    season: 'rabi',
    water: 'moderate',
    targetNPK: { n: 100, p: 70, k: 95 },
    idealPh: [4.8, 6.2],
    idealTemp: [14, 24],
    idealRainfall: [55, 115],
    ranges: {
      nitrogen: { min: 60, max: 120, tolerance: 50, weight: 1.1 },
      phosphorus: { min: 45, max: 90, tolerance: 45, weight: 1.1 },
      potassium: { min: 50, max: 125, tolerance: 55, weight: 1.1 },
      ph: { min: 4.8, max: 6.2, tolerance: 1.2, weight: 1.9 },
      temperature: { min: 14, max: 24, tolerance: 7, weight: 1.9 },
      humidity: { min: 55, max: 85, tolerance: 22, weight: 1.0 },
      rainfall: { min: 55, max: 115, tolerance: 45, weight: 1.3 },
    },
  },
  {
    id: 'mustard',
    season: 'rabi',
    water: 'low',
    targetNPK: { n: 65, p: 40, k: 35 },
    idealPh: [6.0, 7.6],
    idealTemp: [12, 24],
    idealRainfall: [30, 70],
    ranges: {
      nitrogen: { min: 40, max: 85, tolerance: 40, weight: 1.1 },
      phosphorus: { min: 25, max: 55, tolerance: 30, weight: 1.0 },
      potassium: { min: 20, max: 50, tolerance: 30, weight: 0.9 },
      ph: { min: 6.0, max: 7.6, tolerance: 1.1, weight: 1.5 },
      temperature: { min: 12, max: 24, tolerance: 7, weight: 1.8 },
      humidity: { min: 35, max: 65, tolerance: 22, weight: 1.2 },
      rainfall: { min: 30, max: 70, tolerance: 35, weight: 1.6 },
    },
  },
];

export function clampParameter(
  key: keyof SoilClimateInput,
  value: number
): number {
  const { min, max, step } = PARAMETER_BOUNDS[key];
  if (!Number.isFinite(value)) return min;
  const clamped = Math.min(max, Math.max(min, value));
  if (step < 1) {
    return Math.round(clamped * 10) / 10;
  }
  return Math.round(clamped);
}

function scoreRange(value: number, spec: RangeSpec): number {
  if (value >= spec.min && value <= spec.max) {
    return 1;
  }
  const distance = value < spec.min ? spec.min - value : value - spec.max;
  const ratio = distance / spec.tolerance;
  return Math.max(0.05, Math.exp(-(ratio * ratio) * 1.1));
}

export interface CropMatch {
  crop: CropProfile;
  matchPercent: number;
  phFit: 'optimal' | 'acceptable' | 'limiting';
  climateFit: 'optimal' | 'acceptable' | 'limiting';
  nutrientFit: 'optimal' | 'acceptable' | 'limiting';
}

export interface NutrientDiagnostic {
  nutrient: 'nitrogen' | 'phosphorus' | 'potassium';
  current: number;
  target: number;
  deficit: number;
  status: NutrientStatus;
}

export type PhAmendmentType =
  | 'lime'
  | 'mild_lime'
  | 'none'
  | 'gypsum_mild'
  | 'gypsum';

export interface FertilizerPlan {
  ureaKgPerHa: number;
  dapKgPerHa: number;
  mopKgPerHa: number;
  ureaKgPerAcre: number;
  dapKgPerAcre: number;
  mopKgPerAcre: number;
  phCategory: PhCategory;
  phAmendment: PhAmendmentType;
  phAmendmentKgPerHa: number;
  splitApplicationRequired: boolean;
}

export interface AgronomyRecommendation {
  topCrop: CropMatch;
  alternatives: CropMatch[];
  nutrientDiagnostics: NutrientDiagnostic[];
  fertilizerPlan: FertilizerPlan;
  inputSnapshot: SoilClimateInput;
}

function toFitLevel(score: number): 'optimal' | 'acceptable' | 'limiting' {
  if (score >= 0.85) return 'optimal';
  if (score >= 0.55) return 'acceptable';
  return 'limiting';
}

export function classifyPh(ph: number): PhCategory {
  if (ph < 5.5) return 'strongly_acidic';
  if (ph < 6.0) return 'slightly_acidic';
  if (ph <= 7.5) return 'optimal';
  if (ph <= 8.2) return 'slightly_alkaline';
  return 'strongly_alkaline';
}

export function analyzeSoilAndRecommend(
  rawInput: SoilClimateInput
): AgronomyRecommendation {
  const input: SoilClimateInput = {
    nitrogen: clampParameter('nitrogen', rawInput.nitrogen),
    phosphorus: clampParameter('phosphorus', rawInput.phosphorus),
    potassium: clampParameter('potassium', rawInput.potassium),
    ph: clampParameter('ph', rawInput.ph),
    temperature: clampParameter('temperature', rawInput.temperature),
    humidity: clampParameter('humidity', rawInput.humidity),
    rainfall: clampParameter('rainfall', rawInput.rainfall),
  };

  const scored: CropMatch[] = CROP_PROFILES.map((crop) => {
    const keys = Object.keys(crop.ranges) as (keyof SoilClimateInput)[];
    let weightedSum = 0;
    let totalWeight = 0;

    const factorScores = {} as Record<keyof SoilClimateInput, number>;
    for (const k of keys) {
      const s = scoreRange(input[k], crop.ranges[k]);
      factorScores[k] = s;
      weightedSum += s * crop.ranges[k].weight;
      totalWeight += crop.ranges[k].weight;
    }

    const rawScore = (weightedSum / totalWeight) * 100;
    const matchPercent = Math.min(99, Math.max(20, Math.round(rawScore)));

    const climateAvg =
      (factorScores.temperature +
        factorScores.humidity +
        factorScores.rainfall) /
      3;

    const deficitCount = [
      crop.targetNPK.n - input.nitrogen,
      crop.targetNPK.p - input.phosphorus,
      crop.targetNPK.k - input.potassium,
    ].filter((d) => d > 8).length;

    const maxDeficit = Math.max(
      crop.targetNPK.n - input.nitrogen,
      crop.targetNPK.p - input.phosphorus,
      crop.targetNPK.k - input.potassium
    );

    const nutrientFit: 'optimal' | 'acceptable' | 'limiting' =
      deficitCount === 0
        ? 'optimal'
        : maxDeficit > 25 || deficitCount >= 2
          ? 'limiting'
          : 'acceptable';

    return {
      crop,
      matchPercent,
      phFit: toFitLevel(factorScores.ph),
      climateFit: toFitLevel(climateAvg),
      nutrientFit,
    };
  }).sort((a, b) => b.matchPercent - a.matchPercent);

  const topCrop = scored[0];
  const alternatives = scored.slice(1, 4);
  const targets = topCrop.crop.targetNPK;

  const buildDiagnostic = (
    nutrient: 'nitrogen' | 'phosphorus' | 'potassium',
    current: number,
    target: number
  ): NutrientDiagnostic => {
    const deficit = target - current;
    let status: NutrientStatus = 'optimal';
    if (deficit > 8) status = 'deficient';
    else if (deficit < -18) status = 'excess';
    return {
      nutrient,
      current,
      target,
      deficit,
      status,
    };
  };

  const nutrientDiagnostics: NutrientDiagnostic[] = [
    buildDiagnostic('nitrogen', input.nitrogen, targets.n),
    buildDiagnostic('phosphorus', input.phosphorus, targets.p),
    buildDiagnostic('potassium', input.potassium, targets.k),
  ];

  // Calculate practical fertilizer dosage (kg/ha)
  const pDeficit = Math.max(0, targets.p - input.phosphorus);
  const dapKgPerHa = pDeficit > 8 ? Math.round(pDeficit / 0.46) : 0;

  // DAP supplies 18% N alongside 46% P2O5
  const nFromDap = dapKgPerHa * 0.18;
  const remainingNDeficit = Math.max(0, targets.n - input.nitrogen - nFromDap);
  const ureaKgPerHa =
    remainingNDeficit > 8 ? Math.round(remainingNDeficit / 0.46) : 0;

  const kDeficit = Math.max(0, targets.k - input.potassium);
  const mopKgPerHa = kDeficit > 8 ? Math.round(kDeficit / 0.6) : 0;

  const toAcre = (kgHa: number) => Math.round(kgHa * 0.4047);

  const phCategory = classifyPh(input.ph);
  let phAmendment: PhAmendmentType = 'none';
  let phAmendmentKgPerHa = 0;

  if (phCategory === 'strongly_acidic') {
    phAmendment = 'lime';
    phAmendmentKgPerHa = Math.max(400, Math.round((6.2 - input.ph) * 1100));
  } else if (phCategory === 'slightly_acidic') {
    phAmendment = 'mild_lime';
    phAmendmentKgPerHa = 300;
  } else if (phCategory === 'slightly_alkaline') {
    phAmendment = 'gypsum_mild';
    phAmendmentKgPerHa = 350;
  } else if (phCategory === 'strongly_alkaline') {
    phAmendment = 'gypsum';
    phAmendmentKgPerHa = Math.max(500, Math.round((input.ph - 7.5) * 950));
  }

  return {
    topCrop,
    alternatives,
    nutrientDiagnostics,
    fertilizerPlan: {
      ureaKgPerHa,
      dapKgPerHa,
      mopKgPerHa,
      ureaKgPerAcre: toAcre(ureaKgPerHa),
      dapKgPerAcre: toAcre(dapKgPerHa),
      mopKgPerAcre: toAcre(mopKgPerHa),
      phCategory,
      phAmendment,
      phAmendmentKgPerHa,
      splitApplicationRequired: ureaKgPerHa >= 65,
    },
    inputSnapshot: input,
  };
}

export function buildOpenMeteoUrl(latitude: number, longitude: number): string {
  const lat = Number(latitude.toFixed(4));
  const lon = Number(longitude.toFixed(4));
  return `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m`;
}

export interface DetectedWeather {
  temperature: number;
  humidity: number;
}

export function parseOpenMeteoResponse(payload: unknown): DetectedWeather {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Invalid weather response');
  }
  const current = (payload as { current?: Record<string, unknown> }).current;
  if (!current || typeof current !== 'object') {
    throw new Error('Missing current weather data');
  }

  const rawTemp = Number(current.temperature_2m);
  const rawHumidity = Number(current.relative_humidity_2m);

  if (!Number.isFinite(rawTemp) || !Number.isFinite(rawHumidity)) {
    throw new Error('Invalid temperature or humidity reading');
  }

  return {
    temperature: clampParameter('temperature', rawTemp),
    humidity: clampParameter('humidity', rawHumidity),
  };
}
