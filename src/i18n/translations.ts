import type {
  CropId,
  MarketDemandLevel,
  NutrientStatus,
  OrganicAlternativePlan,
  PhAmendmentType,
  PhCategory,
  SeasonType,
  SoilPresetId,
  WaterRequirement,
} from '../utils/agronomy';

export type Language = 'en' | 'hi' | 'gu';

export interface WhyBulletParams {
  cropName: string;
  seasonLabel: string;
  harvestDays: [number, number];
  waterLabel: string;
  temp: number;
  humidity: number;
  rainfall: number;
  ph: number;
  phCategoryLabel: string;
  phFitLabel: string;
  climateFitLabel: string;
  urea: number;
  dap: number;
  mop: number;
  deficientNutrients: string[];
  phAmendmentTitle: string;
  needsPhAmendment: boolean;
}

export interface TranslationBundle {
  speechLocale: string;
  appTitle: string;
  loadSampleLabel: string;
  selectPresetPlaceholder: string;
  languageLabel: string;
  presets: Record<SoilPresetId, string>;
  inputPanel: {
    heading: string;
    subtitle: string;
    soilNutrientsSection: string;
    climateSection: string;
    detectWeather: string;
    detectingWeather: string;
    weatherUpdated: string;
    weatherErrorDenied: string;
    weatherErrorUnavailable: string;
    weatherErrorNetwork: string;
    analyzeButton: string;
    resetButton: string;
    staleWarning: string;
    fields: {
      nitrogen: { label: string; hint: string };
      phosphorus: { label: string; hint: string };
      potassium: { label: string; hint: string };
      ph: { label: string; hint: string };
      temperature: { label: string; hint: string };
      humidity: { label: string; hint: string };
      rainfall: { label: string; hint: string };
    };
    units: {
      kgHa: string;
      ph: string;
      celsius: string;
      percent: string;
      mm: string;
    };
  };
  results: {
    emptyTitle: string;
    emptySubtitle: string;
    emptyStep1Title: string;
    emptyStep1Desc: string;
    emptyStep2Title: string;
    emptyStep2Desc: string;
    emptyStep3Title: string;
    emptyStep3Desc: string;
    currentSnapshotHeading: string;
    topThreeHeading: string;
    recommendedCropLabel: string;
    suitabilityMatch: string;
    seasonLabel: string;
    harvestTimeLabel: string;
    daysUnit: string;
    waterNeedLabel: string;
    marketDemandLabel: string;
    marketDemands: Record<MarketDemandLevel, string>;
    idealPhWindow: string;
    idealTempWindow: string;
    idealRainWindow: string;
    whyItFitsHeading: string;
    listenButton: string;
    stopListeningButton: string;
    voiceUnsupported: string;
    soilDiagnosticHeading: string;
    currentVsTarget: string;
    chartUserSoil: string;
    chartCropTarget: string;
    gapDeficit: string;
    gapSurplus: string;
    fertilizerPlanHeading: string;
    fertilizerSubtitle: string;
    perHectare: string;
    perAcre: string;
    noFertilizerNeeded: string;
    ureaTitle: string;
    ureaSubtitle: string;
    dapTitle: string;
    dapSubtitle: string;
    sspAlternative: (sspKgHa: number, ureaWithSspKgHa: number) => string;
    mopTitle: string;
    mopSubtitle: string;
    splitAdviceLabel: string;
    splitAdviceText: string;
    basalAdviceText: string;
    organicHeading: string;
    organicSubtitle: string;
    buildOrganicSteps: (
      organic: OrganicAlternativePlan,
      phAmendment: PhAmendmentType
    ) => string[];
    phStatusHeading: string;
    phAmendmentHeading: string;
    alternativeCropsHeading: string;
    fitFactors: {
      ph: string;
      climate: string;
      nutrients: string;
      optimal: string;
      acceptable: string;
      limiting: string;
    };
    nutrientStatus: Record<NutrientStatus, string>;
    phCategories: Record<PhCategory, string>;
    phExplanations: Record<PhCategory, string>;
    phAmendments: Record<PhAmendmentType, { title: string; advice: string }>;
    seasons: Record<SeasonType, string>;
    waterLevels: Record<WaterRequirement, string>;
    crops: Record<CropId, { name: string; summary: string }>;
    buildWhyBullets: (params: WhyBulletParams) => string[];
    explainFertilizerNote: (params: {
      cropName: string;
      urea: number;
      dap: number;
      mop: number;
    }) => string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    speechLocale: 'en-IN',
    appTitle: 'KisanSense AI',
    loadSampleLabel: 'Load Sample Soil Data',
    selectPresetPlaceholder: 'Select soil preset...',
    languageLabel: 'Language',
    presets: {
      alluvial_high_n: 'Alluvial Soil - High N',
      black_cotton_low_p: 'Black Cotton Soil - Low P',
      sandy_acidic: 'Sandy Soil - Acidic',
      loamy_balanced: 'Loamy Soil - Balanced',
      arid_low_moisture: 'Arid Soil - Low Moisture',
    },
    inputPanel: {
      heading: 'Soil & Climate Parameters',
      subtitle: 'Adjust laboratory soil test values and local weather conditions.',
      soilNutrientsSection: 'Primary Soil Nutrients & pH',
      climateSection: 'Local Climate & Moisture',
      detectWeather: 'Detect Local Weather',
      detectingWeather: 'Detecting weather...',
      weatherUpdated: 'Temperature and humidity synced from local weather.',
      weatherErrorDenied:
        'Location access was denied. Enter temperature and humidity manually.',
      weatherErrorUnavailable:
        'Browser geolocation is unavailable on this device.',
      weatherErrorNetwork:
        'Unable to fetch Open-Meteo weather data right now.',
      analyzeButton: 'Analyze Soil & Recommend',
      resetButton: 'Reset',
      staleWarning:
        'Inputs changed since last analysis. Click Analyze Soil & Recommend to refresh.',
      fields: {
        nitrogen: { label: 'Nitrogen (N)', hint: 'Leaf & vegetative growth' },
        phosphorus: {
          label: 'Phosphorus (P)',
          hint: 'Root & flowering strength',
        },
        potassium: {
          label: 'Potassium (K)',
          hint: 'Disease & drought resilience',
        },
        ph: { label: 'Soil pH', hint: 'Acidity / alkalinity balance' },
        temperature: { label: 'Temperature', hint: 'Ambient field air temp' },
        humidity: {
          label: 'Relative Humidity',
          hint: 'Atmospheric moisture',
        },
        rainfall: {
          label: 'Seasonal Rainfall',
          hint: 'Expected crop-season rain',
        },
      },
      units: {
        kgHa: 'kg/ha',
        ph: 'pH',
        celsius: '°C',
        percent: '%',
        mm: 'mm',
      },
    },
    results: {
      emptyTitle: 'Ready for Soil & Crop Analysis',
      emptySubtitle:
        'Configure your NPK soil values, pH, and local weather on the left, or choose a soil preset from the header, then click Analyze Soil & Recommend.',
      emptyStep1Title: '1. Soil Nutrients & pH',
      emptyStep1Desc:
        'Enter N, P, K (kg/ha) and soil pH from your Soil Health Card.',
      emptyStep2Title: '2. Local Weather',
      emptyStep2Desc:
        'Use Detect Local Weather to auto-fill live temperature and humidity.',
      emptyStep3Title: '3. Precision Plan',
      emptyStep3Desc:
        'Receive top 3 crop matches, visual NPK gaps, and exact fertilizer dosages.',
      currentSnapshotHeading: 'Current Input Preview',
      topThreeHeading: 'Top 3 Recommended Crops',
      recommendedCropLabel: '#1 Best Crop Match',
      suitabilityMatch: 'Suitability Match',
      seasonLabel: 'Season',
      harvestTimeLabel: 'Harvest Time',
      daysUnit: 'days',
      waterNeedLabel: 'Water Needs',
      marketDemandLabel: 'Market Demand',
      marketDemands: {
        very_high: 'Very High Demand',
        high: 'High Demand',
        moderate: 'Steady Demand',
      },
      idealPhWindow: 'Ideal pH',
      idealTempWindow: 'Ideal Temp',
      idealRainWindow: 'Ideal Rainfall',
      whyItFitsHeading: 'Why this works for your farm',
      listenButton: 'Listen to Advice',
      stopListeningButton: 'Stop Listening',
      voiceUnsupported: 'Voice playback is not supported on this browser.',
      soilDiagnosticHeading: 'NPK Nutrient Gap Analyzer',
      currentVsTarget: 'Your Soil vs. Ideal Crop Requirement',
      chartUserSoil: 'User Soil',
      chartCropTarget: 'Ideal Crop Requirement',
      gapDeficit: 'Deficit',
      gapSurplus: 'Surplus',
      fertilizerPlanHeading: 'Precision Fertilizer & Soil Amendment Plan',
      fertilizerSubtitle:
        'Calculated in kg/hectare to bridge nutrient gaps for the #1 recommended crop.',
      perHectare: 'kg/ha',
      perAcre: 'kg/acre',
      noFertilizerNeeded: '0 kg/ha needed (Optimal)',
      ureaTitle: 'Urea (46% N)',
      ureaSubtitle: 'Nitrogen top-up after accounting for DAP nitrogen',
      dapTitle: 'DAP (18% N · 46% P₂O₅)',
      dapSubtitle: 'Basal phosphorus correction at sowing',
      sspAlternative: (sspKgHa, ureaWithSspKgHa) =>
        `Or SSP (16% P₂O₅) alternative: ${sspKgHa} kg/ha (adds sulfur; use ${ureaWithSspKgHa} kg/ha Urea instead).`,
      mopTitle: 'MOP (60% K₂O)',
      mopSubtitle: 'Potash application for grain filling & vigor',
      splitAdviceLabel: 'Application Timing',
      splitAdviceText:
        'Apply full DAP (or SSP) and MOP as a basal dose at sowing. Split Urea into 2–3 applications (basal, active vegetative stage, and flowering initiation) to minimize leaching.',
      basalAdviceText:
        'Apply recommended DAP (or SSP) and MOP at sowing time near the root zone, and broadcast light Urea during early vegetative growth.',
      organicHeading: 'Organic & Bio-Fertilizer Alternative',
      organicSubtitle:
        'Natural nutrient sources you can substitute or combine to build long-term soil health.',
      buildOrganicSteps: (organic, phAmendment) => {
        const steps: string[] = [
          `Basal Compost: Apply ${organic.fymTonnesPerHa} tonnes/ha well-rotted Farmyard Manure (FYM) or compost 2 weeks before sowing.`,
        ];
        if (organic.vermicompostKgPerHa > 0) {
          steps.push(
            `Organic Nitrogen: Apply ${organic.vermicompostKgPerHa} kg/ha Vermicompost + ${organic.neemCakeKgPerHa} kg/ha Neem Cake, and treat seeds with Azotobacter/Rhizobium biofertilizer.`
          );
        }
        if (organic.rockPhosphateKgPerHa > 0) {
          steps.push(
            `Organic Phosphorus: Apply ${organic.rockPhosphateKgPerHa} kg/ha Rock Phosphate (or Bone Meal) enriched with PSB (Phosphate Solubilizing Bacteria) biofertilizer.`
          );
        }
        if (organic.woodAshKgPerHa > 0) {
          steps.push(
            `Organic Potassium: Apply ${organic.woodAshKgPerHa} kg/ha Wood Ash or potash-rich compost with KMB (Potash Mobilizing Bacteria).`
          );
        }
        if (organic.needsGreenManure) {
          steps.push(
            phAmendment === 'gypsum' || phAmendment === 'gypsum_mild'
              ? 'Soil Conditioning: Plough in Dhaincha or Sunhemp green manure before sowing to lower alkalinity and unlock micronutrients.'
              : 'Green Manure Boost: Grow and plough in Sunhemp or Cowpea green manure to naturally replenish nitrogen.'
          );
        }
        return steps;
      },
      phStatusHeading: 'Soil pH Diagnostic',
      phAmendmentHeading: 'pH Correction Guidance',
      alternativeCropsHeading: 'Runner-Up Crop Matches (#2 & #3)',
      fitFactors: {
        ph: 'Soil pH',
        climate: 'Climate',
        nutrients: 'NPK Balance',
        optimal: 'Optimal',
        acceptable: 'Acceptable',
        limiting: 'Needs Correction',
      },
      nutrientStatus: {
        deficient: 'Deficient',
        optimal: 'Optimal',
        excess: 'Sufficient / High',
      },
      phCategories: {
        strongly_acidic: 'Strongly Acidic',
        slightly_acidic: 'Slightly Acidic',
        optimal: 'Neutral / Optimal',
        slightly_alkaline: 'Slightly Alkaline',
        strongly_alkaline: 'Strongly Alkaline',
      },
      phExplanations: {
        strongly_acidic:
          'Soil pH below 5.5 restricts phosphorus uptake and increases aluminum toxicity risk.',
        slightly_acidic:
          'Mildly acidic conditions suit acid-tolerant crops; adding organic compost helps buffer pH.',
        optimal:
          'Soil pH is in the ideal 6.0–7.5 window for maximum macronutrient and micronutrient availability.',
        slightly_alkaline:
          'Mildly alkaline pH can reduce phosphorus and zinc availability; prefer band placement of P.',
        strongly_alkaline:
          'High alkalinity locks up phosphorus, iron, and zinc. Soil reclamation is recommended before sowing.',
      },
      phAmendments: {
        lime: {
          title: 'Agricultural Lime (CaCO₃)',
          advice:
            'Incorporate finely ground lime 3–4 weeks before sowing to raise pH toward 6.2.',
        },
        mild_lime: {
          title: 'Light Dolomitic Lime + Compost',
          advice:
            'Apply light lime alongside farmyard manure to gently buffer soil acidity.',
        },
        none: {
          title: 'No pH Amendment Required',
          advice:
            'Maintain current pH balance through regular organic matter incorporation.',
        },
        gypsum_mild: {
          title: 'Organic Compost + Light Gypsum',
          advice:
            'Incorporate well-rotted compost or green manure to improve nutrient solubility.',
        },
        gypsum: {
          title: 'Agricultural Gypsum (CaSO₄) + Green Manure',
          advice:
            'Apply gypsum and incorporate Dhaincha green manure to lower excess alkalinity.',
        },
      },
      seasons: {
        kharif: 'Kharif (Monsoon)',
        rabi: 'Rabi (Winter)',
        annual: 'Annual / Perennial',
        zaid: 'Zaid (Summer)',
      },
      waterLevels: {
        high: 'High',
        moderate: 'Moderate',
        low: 'Low / Drought-Tolerant',
      },
      crops: {
        rice: {
          name: 'Rice (Paddy)',
          summary:
            'High-yielding cereal thriving in warm, humid conditions with abundant moisture and rich nitrogen.',
        },
        wheat: {
          name: 'Wheat',
          summary:
            'Cool-season staple suited to neutral loamy soils with moderate moisture and balanced NPK.',
        },
        maize: {
          name: 'Maize (Corn)',
          summary:
            'Versatile warm-season cereal performing best in well-drained neutral soils with strong nitrogen.',
        },
        cotton: {
          name: 'Cotton',
          summary:
            'Deep-rooted fiber crop adapted to warm black cotton soils with moderate rainfall and good potash.',
        },
        groundnut: {
          name: 'Groundnut (Peanut)',
          summary:
            'Nitrogen-fixing oilseed legume well-suited to friable sandy-loam soils and moderate rainfall.',
        },
        chickpea: {
          name: 'Chickpea (Chana)',
          summary:
            'Drought-resilient winter pulse ideal for residual moisture and low-nitrogen soils.',
        },
        pigeonpeas: {
          name: 'Pigeonpeas (Tur / Arhar)',
          summary:
            'Deep-rooted drought-hardy pulse that thrives in warm monsoon conditions with low nitrogen input.',
        },
        mungbean: {
          name: 'Mungbean (Moong)',
          summary:
            'Fast-maturing summer/monsoon pulse ideal for short crop windows and soil nitrogen enrichment.',
        },
        banana: {
          name: 'Banana',
          summary:
            'High-value tropical fruit crop thriving in warm humid climates with heavy potassium and steady water.',
        },
        mango: {
          name: 'Mango',
          summary:
            'Warm-climate perennial orchard crop suited to deep well-drained soils and strong potash support.',
        },
        pomegranate: {
          name: 'Pomegranate',
          summary:
            'High-demand arid/semi-arid fruit crop tolerating warm dry weather and neutral-to-alkaline soils.',
        },
        watermelon: {
          name: 'Watermelon',
          summary:
            'Fast-harvest warm-season vine crop performing best in friable soils with balanced NPK and warmth.',
        },
        coffee: {
          name: 'Coffee',
          summary:
            'Shade-loving highland plantation crop suited to mildly acidic soils, cool temperatures, and high rainfall.',
        },
        jute: {
          name: 'Jute',
          summary:
            'Warm-monsoon fiber crop thriving in high humidity, heavy rainfall, and fertile alluvial soils.',
        },
        sugarcane: {
          name: 'Sugarcane',
          summary:
            'Long-duration cash crop demanding high nitrogen, potassium, warmth, and steady moisture.',
        },
        soybean: {
          name: 'Soybean',
          summary:
            'Protein-rich oilseed legume thriving in warm monsoon climates with adequate phosphorus.',
        },
        pearl_millet: {
          name: 'Pearl Millet (Bajra)',
          summary:
            'Heat- and drought-hardy cereal ideal for arid zones, light soils, and low rainfall.',
        },
        finger_millet: {
          name: 'Finger Millet (Ragi)',
          summary:
            'Nutritious hardy millet well adapted to acidic red and sandy-loam soils.',
        },
        potato: {
          name: 'Potato',
          summary:
            'Cool-weather tuber crop favoring slightly acidic, loose soils rich in potassium and phosphorus.',
        },
        mustard: {
          name: 'Mustard',
          summary:
            'Cool-season oilseed requiring low irrigation and neutral-to-slightly-alkaline soils.',
        },
      },
      buildWhyBullets: ({
        cropName,
        seasonLabel,
        harvestDays,
        waterLabel,
        temp,
        humidity,
        rainfall,
        ph,
        phCategoryLabel,
        phFitLabel,
        climateFitLabel,
        urea,
        dap,
        mop,
        deficientNutrients,
        phAmendmentTitle,
        needsPhAmendment,
      }) => [
        `Weather match (${climateFitLabel}): Your field temperature (${temp}°C), ${humidity}% humidity, and ${rainfall} mm rainfall align well with ${cropName}'s growing window.`,
        `Soil pH (${ph} · ${phCategoryLabel} — ${phFitLabel}): ${needsPhAmendment ? `Add ${phAmendmentTitle} before sowing so ${cropName} roots can absorb phosphorus and micronutrients smoothly.` : `Your soil pH is already friendly for ${cropName} roots to absorb nutrients cleanly.`}`,
        deficientNutrients.length === 0
          ? `Nutrient strength: Your soil's N, P, and K already match ${cropName}'s requirements — only maintenance compost is needed.`
          : `Nutrient gap fix: ${deficientNutrients.join(', ')} ${deficientNutrients.length === 1 ? 'is' : 'are'} below target. Applying ${[dap > 0 ? `${dap} kg/ha DAP` : '', mop > 0 ? `${mop} kg/ha MOP` : '', urea > 0 ? `${urea} kg/ha Urea` : ''].filter(Boolean).join(', ')} will support strong yield.`,
        `Crop cycle & water plan: ${cropName} is a ${seasonLabel} crop ready in ${harvestDays[0]}–${harvestDays[1]} days with ${waterLabel.toLowerCase()} water needs.`,
      ],
      explainFertilizerNote: ({ cropName, urea, dap, mop }) => {
        if (urea === 0 && dap === 0 && mop === 0) {
          return `Your current soil NPK reserves already meet ${cropName}'s target levels. Focus on organic compost and micronutrient maintenance.`;
        }
        return `Targeted supplementation for ${cropName}: ${dap > 0 ? `apply ${dap} kg/ha DAP at sowing, ` : ''}${mop > 0 ? `apply ${mop} kg/ha MOP for root & grain strength, ` : ''}${urea > 0 ? `and supplement ${urea} kg/ha Urea in split doses.` : 'no extra Urea is needed.'}`;
      },
    },
  },
  hi: {
    speechLocale: 'hi-IN',
    appTitle: 'किसानसेंस AI',
    loadSampleLabel: 'नमूना मिट्टी डेटा लोड करें',
    selectPresetPlaceholder: 'मिट्टी का नमूना चुनें...',
    languageLabel: 'भाषा',
    presets: {
      alluvial_high_n: 'जलोढ़ मिट्टी - उच्च नाइट्रोजन (N)',
      black_cotton_low_p: 'काली कपास मिट्टी - कम फॉस्फोरस (P)',
      sandy_acidic: 'रेतीली मिट्टी - अम्लीय (Acidic)',
      loamy_balanced: 'दोमट मिट्टी - संतुलित',
      arid_low_moisture: 'शुष्क मिट्टी - कम नमी',
    },
    inputPanel: {
      heading: 'मिट्टी और जलवायु पैरामीटर',
      subtitle: 'अपनी मिट्टी परीक्षण रिपोर्ट और स्थानीय मौसम के मान दर्ज करें।',
      soilNutrientsSection: 'प्रमुख पोषक तत्व और मिट्टी का pH',
      climateSection: 'स्थानीय मौसम और वर्षा',
      detectWeather: 'स्थानीय मौसम पता करें',
      detectingWeather: 'मौसम प्राप्त हो रहा है...',
      weatherUpdated: 'स्थानीय मौसम से तापमान और आर्द्रता अपडेट हो गई है।',
      weatherErrorDenied:
        'लोकेशन अनुमति अस्वीकृत हुई। कृपया तापमान और आर्द्रता स्वयं दर्ज करें।',
      weatherErrorUnavailable: 'इस डिवाइस पर लोकेशन सेवा उपलब्ध नहीं है।',
      weatherErrorNetwork: 'अभी Open-Meteo मौसम डेटा प्राप्त नहीं हो सका।',
      analyzeButton: 'मिट्टी का विश्लेषण और सुझाव पाएं',
      resetButton: 'रीसेट',
      staleWarning:
        'मान बदले गए हैं। नए परिणाम देखने के लिए विश्लेषण बटन दबाएं।',
      fields: {
        nitrogen: {
          label: 'नाइट्रोजन (N)',
          hint: 'पत्तों और वनस्पति वृद्धि के लिए',
        },
        phosphorus: {
          label: 'फॉस्फोरस (P)',
          hint: 'जड़ और फूल विकास के लिए',
        },
        potassium: { label: 'पोटाश (K)', hint: 'रोग और सूखा सहनशीलता' },
        ph: { label: 'मिट्टी का pH', hint: 'अम्लीयता / क्षारीयता संतुलन' },
        temperature: { label: 'तापमान', hint: 'खेत का परिवेश तापमान' },
        humidity: { label: 'सापेक्ष आर्द्रता', hint: 'वायुमंडलीय नमी' },
        rainfall: {
          label: 'मौसमी वर्षा',
          hint: 'फसल अवधि में अनुमानित बारिश',
        },
      },
      units: {
        kgHa: 'किग्रा/हे.',
        ph: 'pH',
        celsius: '°C',
        percent: '%',
        mm: 'मिमी',
      },
    },
    results: {
      emptyTitle: 'मिट्टी और फसल विश्लेषण के लिए तैयार',
      emptySubtitle:
        'बाईं ओर मिट्टी के NPK, pH और मौसम का विवरण भरें या ऊपर से मिट्टी का नमूना चुनें, फिर विश्लेषण बटन पर क्लिक करें।',
      emptyStep1Title: '1. पोषक तत्व और pH',
      emptyStep1Desc:
        'अपने मृदा स्वास्थ्य कार्ड से N, P, K (किग्रा/हे.) और pH मान दर्ज करें।',
      emptyStep2Title: '2. स्थानीय मौसम',
      emptyStep2Desc:
        'ताजा तापमान और नमी भरने के लिए स्थानीय मौसम बटन का उपयोग करें।',
      emptyStep3Title: '3. सटीक उर्वरक योजना',
      emptyStep3Desc:
        'शीर्ष 3 उपयुक्त फसलें, NPK तुलना चार्ट और सटीक उर्वरक मात्रा प्राप्त करें।',
      currentSnapshotHeading: 'वर्तमान इनपुट सारांश',
      topThreeHeading: 'शीर्ष 3 अनुशंसित फसलें',
      recommendedCropLabel: '#1 सर्वोत्तम फसल मिलान',
      suitabilityMatch: 'उपयुक्तता मिलान',
      seasonLabel: 'फसल ऋतु',
      harvestTimeLabel: 'कटाई अवधि',
      daysUnit: 'दिन',
      waterNeedLabel: 'सिंचाई आवश्यकता',
      marketDemandLabel: 'बाजार मांग',
      marketDemands: {
        very_high: 'अत्यधिक मांग',
        high: 'उच्च मांग',
        moderate: 'स्थिर मांग',
      },
      idealPhWindow: 'आदर्श pH',
      idealTempWindow: 'आदर्श तापमान',
      idealRainWindow: 'आदर्श वर्षा',
      whyItFitsHeading: 'यह आपके खेत के लिए क्यों उपयुक्त है',
      listenButton: 'सलाह सुनें',
      stopListeningButton: 'सुनना बंद करें',
      voiceUnsupported: 'इस ब्राउज़र में वॉइस प्लेबैक उपलब्ध नहीं है।',
      soilDiagnosticHeading: 'NPK पोषक तत्व अंतर विश्लेषण',
      currentVsTarget: 'आपकी मिट्टी बनाम आदर्श फसल आवश्यकता',
      chartUserSoil: 'आपकी मिट्टी',
      chartCropTarget: 'आदर्श फसल आवश्यकता',
      gapDeficit: 'कमी',
      gapSurplus: 'अधिकता',
      fertilizerPlanHeading: 'सटीक उर्वरक और मिट्टी सुधार योजना',
      fertilizerSubtitle:
        '#1 अनुशंसित फसल के लिए किग्रा/हेक्टेयर में सटीक पोषक गणना।',
      perHectare: 'किग्रा/हे.',
      perAcre: 'किग्रा/एकड़',
      noFertilizerNeeded: '0 किग्रा/हे. (पर्याप्त मात्रा)',
      ureaTitle: 'यूरिया (46% N)',
      ureaSubtitle: 'DAP से मिलने वाली नाइट्रोजन घटाने के बाद अतिरिक्त खुराक',
      dapTitle: 'डीएपी / DAP (18% N · 46% P₂O₅)',
      dapSubtitle: 'बुवाई के समय फॉस्फोरस सुधार के लिए बेसल खुराक',
      sspAlternative: (sspKgHa, ureaWithSspKgHa) =>
        `या SSP (16% P₂O₅) विकल्प: ${sspKgHa} किग्रा/हे. (सल्फर भी मिलता है; इसके साथ ${ureaWithSspKgHa} किग्रा/हे. यूरिया दें)।`,
      mopTitle: 'म्यूरेट ऑफ पोटाश / MOP (60% K₂O)',
      mopSubtitle: 'दाने भरने और फसल मजबूती के लिए पोटाश',
      splitAdviceLabel: 'प्रयोग का समय',
      splitAdviceText:
        'बुवाई के समय पूरा DAP (या SSP) और MOP जड़ों के पास दें। यूरिया को 2–3 किस्तों में (बुवाई, कल्ले फूटने और फूल आने से पहले) डालें।',
      basalAdviceText:
        'बुवाई के समय अनुशंसित DAP (या SSP) और MOP मिट्टी में मिलाएं, और प्रारंभिक वृद्धि के समय हल्का यूरिया छिड़कें।',
      organicHeading: 'जैविक और बायो-उर्वरक विकल्प',
      organicSubtitle:
        'रासायनिक खाद के स्थान पर या साथ में मिट्टी की दीर्घकालिक उर्वरता बढ़ाने का प्राकृतिक तरीका।',
      buildOrganicSteps: (organic, phAmendment) => {
        const steps: string[] = [
          `बेसल कम्पोस्ट: बुवाई से 2 सप्ताह पहले ${organic.fymTonnesPerHa} टन/हे. सड़ी गोबर खाद (FYM) या कम्पोस्ट मिलाएं।`,
        ];
        if (organic.vermicompostKgPerHa > 0) {
          steps.push(
            `जैविक नाइट्रोजन: ${organic.vermicompostKgPerHa} किग्रा/हे. वर्मीकम्पोस्ट + ${organic.neemCakeKgPerHa} किग्रा/हे. नीम खली डालें और बीज को एजोटोबैक्टर/राइजोबियम से उपचारित करें।`
          );
        }
        if (organic.rockPhosphateKgPerHa > 0) {
          steps.push(
            `जैविक फॉस्फोरस: PSB (फॉस्फेट घुलनशील बैक्टीरिया) के साथ ${organic.rockPhosphateKgPerHa} किग्रा/हे. रॉक फॉस्फेट या बोन मील का उपयोग करें।`
          );
        }
        if (organic.woodAshKgPerHa > 0) {
          steps.push(
            `जैविक पोटाश: KMB (पोटाश मोबिलाइजिंग बैक्टीरिया) के साथ ${organic.woodAshKgPerHa} किग्रा/हे. लकड़ी की राख या पोटाश युक्त कम्पोस्ट मिलाएं।`
          );
        }
        if (organic.needsGreenManure) {
          steps.push(
            phAmendment === 'gypsum' || phAmendment === 'gypsum_mild'
              ? 'मिट्टी सुधार: क्षारीयता कम करने के लिए बुवाई से पहले ढैंचा या सनई की हरी खाद जोतें।'
              : 'हरी खाद: नाइट्रोजन बढ़ाने के लिए सनई या लोबिया की हरी खाद मिट्टी में दबाएं।'
          );
        }
        return steps;
      },
      phStatusHeading: 'मिट्टी pH स्थिति',
      phAmendmentHeading: 'pH सुधार सुझाव',
      alternativeCropsHeading: 'अन्य शीर्ष फसल विकल्प (#2 और #3)',
      fitFactors: {
        ph: 'मिट्टी pH',
        climate: 'जलवायु',
        nutrients: 'NPK संतुलन',
        optimal: 'उत्तम',
        acceptable: 'स्वीकार्य',
        limiting: 'सुधार आवश्यक',
      },
      nutrientStatus: {
        deficient: 'कमी',
        optimal: 'संतुलित',
        excess: 'पर्याप्त / अधिक',
      },
      phCategories: {
        strongly_acidic: 'अत्यधिक अम्लीय',
        slightly_acidic: 'हल्की अम्लीय',
        optimal: 'तटस्थ / सर्वोत्तम',
        slightly_alkaline: 'हल्की क्षारीय',
        strongly_alkaline: 'अत्यधिक क्षारीय',
      },
      phExplanations: {
        strongly_acidic:
          '5.5 से कम pH होने पर फॉस्फोरस का अवशोषण रुकता है और जड़ों पर विपरीत प्रभाव पड़ता है।',
        slightly_acidic:
          'हल्की अम्लीय मिट्टी कुछ फसलों के लिए अच्छी है; जैविक खाद से pH संतुलित रहता है।',
        optimal:
          '6.0–7.5 का pH मान सभी मुख्य और सूक्ष्म पोषक तत्वों की उपलब्धता के लिए सर्वोत्तम है।',
        slightly_alkaline:
          'हल्की क्षारीय मिट्टी में फॉस्फोरस और जिंक की उपलब्धता घटती है; उर्वरक कतार में दें।',
        strongly_alkaline:
          'अधिक क्षारीयता से फॉस्फोरस, आयरन और जिंक अवरुद्ध हो जाते हैं। बुवाई से पहले मिट्टी सुधार आवश्यक है।',
      },
      phAmendments: {
        lime: {
          title: 'कृषि चूना (CaCO₃)',
          advice:
            'pH को 6.2 के करीब लाने के लिए बुवाई से 3–4 सप्ताह पहले बारीक चूना मिट्टी में मिलाएं।',
        },
        mild_lime: {
          title: 'हल्का डोलोमाइट चूना + गोबर खाद',
          advice:
            'अम्लीयता संतुलित रखने के लिए गोबर की सड़ी खाद के साथ हल्का चूना डालें।',
        },
        none: {
          title: 'pH सुधार की आवश्यकता नहीं',
          advice:
            'नियमित जैविक खाद और फसल अवशेष से मिट्टी का संतुलन बनाए रखें।',
        },
        gypsum_mild: {
          title: 'जैविक खाद + हल्का जिप्सम',
          advice:
            'पोषक तत्वों की घुलनशीलता बढ़ाने के लिए हरी खाद या कम्पोस्ट मिलाएं।',
        },
        gypsum: {
          title: 'कृषि जिप्सम (CaSO₄) + हरी खाद',
          advice:
            'क्षारीयता कम करने के लिए जिप्सम डालें और ढैंचा की हरी खाद जोतें।',
        },
      },
      seasons: {
        kharif: 'खरीफ (मानसून)',
        rabi: 'रबी (सर्दी)',
        annual: 'वार्षिक फसल',
        zaid: 'जायद (गर्मी)',
      },
      waterLevels: {
        high: 'अधिक',
        moderate: 'मध्यम',
        low: 'कम / सूखा सहनशील',
      },
      crops: {
        rice: {
          name: 'धान (चावल)',
          summary:
            'गर्म, आर्द्र मौसम और पर्याप्त पानी व उच्च नाइट्रोजन में उत्तम उपज देने वाली फसल।',
        },
        wheat: {
          name: 'गेहूं',
          summary:
            'ठंडे मौसम की मुख्य फसल जो संतुलित दोमट मिट्टी और मध्यम सिंचाई में अच्छा उत्पादन देती है।',
        },
        maize: {
          name: 'मक्का',
          summary:
            'जल निकासी वाली तटस्थ मिट्टी और अच्छी नाइट्रोजन में तेजी से बढ़ने वाली फसल।',
        },
        cotton: {
          name: 'कपास',
          summary:
            'गर्म जलवायु, मध्यम बारिश और गहरी काली मिट्टी के लिए उपयुक्त प्रमुख नकदी फसल।',
        },
        groundnut: {
          name: 'मूंगफली',
          summary:
            'भुरभुरी रेतीली-दोमट मिट्टी में उत्तम, जो जड़ों द्वारा नाइट्रोजन स्थिरीकरण करती है।',
        },
        chickpea: {
          name: 'चना',
          summary:
            'कम नाइट्रोजन और सीमित नमी में भी अच्छी उपज देने वाली सर्दियों की दलहनी फसल।',
        },
        pigeonpeas: {
          name: 'अरहर / तुअर',
          summary:
            'कम नाइट्रोजन और मानसून के गर्म मौसम में गहराई से नमी खींचने वाली मजबूत दलहनी फसल।',
        },
        mungbean: {
          name: 'मूंग',
          summary:
            '60–75 दिनों में पकने वाली त्वरित दलहनी फसल जो मिट्टी में प्राकृतिक नाइट्रोजन बढ़ाती है।',
        },
        banana: {
          name: 'केला',
          summary:
            'गर्म आर्द्र जलवायु, भरपूर पोटाश और नियमित सिंचाई में उच्च मुनाफा देने वाली फल फसल।',
        },
        mango: {
          name: 'आम',
          summary:
            'गर्म जलवायु और अच्छी जल निकासी वाली मिट्टी में पोटाश सहायता के साथ श्रेष्ठ बागवानी फसल।',
        },
        pomegranate: {
          name: 'अनार',
          summary:
            'कम पानी, शुष्क-गर्म मौसम और उच्च बाजार मांग वाली लाभदायक बागवानी फसल।',
        },
        watermelon: {
          name: 'तरबूज',
          summary:
            'गर्मी के मौसम में भुरभुरी मिट्टी और संतुलित NPK के साथ कम समय में तैयार होने वाली फसल।',
        },
        coffee: {
          name: 'कॉफी',
          summary:
            'हल्की अम्लीय मिट्टी, ठंडे पहाड़ी तापमान और अधिक वर्षा के लिए उपयुक्त नकदी फसल।',
        },
        jute: {
          name: 'जूट (पटसन)',
          summary:
            'अधिक नमी, भारी मानसूनी बारिश और उपजाऊ जलोढ़ मिट्टी में बढ़ने वाली रेशेदार फसल।',
        },
        sugarcane: {
          name: 'गन्ना',
          summary:
            'उच्च नाइट्रोजन, पोटाश और नियमित नमी की आवश्यकता वाली दीर्घकालिक लाभदायक फसल।',
        },
        soybean: {
          name: 'सोयाबीन',
          summary:
            'मानसून की गर्म जलवायु और पर्याप्त फॉस्फोरस वाली मिट्टी में श्रेष्ठ तिलहनी फसल।',
        },
        pearl_millet: {
          name: 'बाजरा',
          summary:
            'अधिक गर्मी, कम बारिश और हल्की रेतीली मिट्टी के लिए सर्वाधिक उपयुक्त अनाज।',
        },
        finger_millet: {
          name: 'रागी (मडुआ)',
          summary:
            'अम्लीय लाल और रेतीली मिट्टी में सहज उगने वाला पोषक मोटा अनाज।',
        },
        potato: {
          name: 'आलू',
          summary:
            'ठंडे मौसम और पोटाश-फॉस्फोरस युक्त हल्की अम्लीय भुरभुरी मिट्टी के लिए उपयुक्त।',
        },
        mustard: {
          name: 'सरसों',
          summary:
            'कम सिंचाई और सर्दियों के मौसम में बेहतरीन तेल उत्पादन देने वाली रबी फसल।',
        },
      },
      buildWhyBullets: ({
        cropName,
        seasonLabel,
        harvestDays,
        waterLabel,
        temp,
        humidity,
        rainfall,
        ph,
        phCategoryLabel,
        phFitLabel,
        climateFitLabel,
        urea,
        dap,
        mop,
        deficientNutrients,
        phAmendmentTitle,
        needsPhAmendment,
      }) => [
        `मौसम अनुकूलता (${climateFitLabel}): आपके खेत का तापमान (${temp}°C), ${humidity}% नमी और ${rainfall} मिमी वर्षा ${cropName} के लिए बिल्कुल सही हैं।`,
        `मिट्टी का pH (${ph} · ${phCategoryLabel} — ${phFitLabel}): ${needsPhAmendment ? `जड़ों द्वारा पोषक तत्वों के बेहतर अवशोषण के लिए बुवाई से पहले ${phAmendmentTitle} मिलाएं।` : `आपका pH ${cropName} की जड़ों द्वारा पोषण लेने के लिए पहले से अनुकूल है।`}`,
        deficientNutrients.length === 0
          ? `पोषक तत्व स्थिति: आपकी मिट्टी में N, P और K पहले से ${cropName} के लिए पर्याप्त हैं — केवल जैविक खाद से रखरखाव करें।`
          : `पोषण कमी सुधार: ${deficientNutrients.join(', ')} की कमी है। ${[dap > 0 ? `${dap} किग्रा/हे. DAP` : '', mop > 0 ? `${mop} किग्रा/हे. MOP` : '', urea > 0 ? `${urea} किग्रा/हे. यूरिया` : ''].filter(Boolean).join(', ')} देने से भरपूर उपज मिलेगी।`,
        `फसल चक्र और पानी: ${cropName} एक ${seasonLabel} फसल है जो ${harvestDays[0]}–${harvestDays[1]} दिनों में तैयार होती है और इसमें ${waterLabel} पानी की जरूरत होती है।`,
      ],
      explainFertilizerNote: ({ cropName, urea, dap, mop }) => {
        if (urea === 0 && dap === 0 && mop === 0) {
          return `${cropName} के लिए आपकी मिट्टी में NPK पहले से पर्याप्त हैं। जैविक खाद और सूक्ष्म पोषक तत्वों पर ध्यान दें।`;
        }
        return `${cropName} के लिए सटीक पोषण: ${dap > 0 ? `बुवाई पर ${dap} किग्रा/हे. DAP दें, ` : ''}${mop > 0 ? `मजबूती हेतु ${mop} किग्रा/हे. MOP डालें, ` : ''}${urea > 0 ? `तथा ${urea} किग्रा/हे. यूरिया किस्तों में उपयोग करें।` : 'अतिरिक्त यूरिया की आवश्यकता नहीं है।'}`;
      },
    },
  },
  gu: {
    speechLocale: 'gu-IN',
    appTitle: 'કિસાનસેન્સ AI',
    loadSampleLabel: 'નમૂના માટી ડેટા લોડ કરો',
    selectPresetPlaceholder: 'માટીનો પ્રકાર પસંદ કરો...',
    languageLabel: 'ભાષા',
    presets: {
      alluvial_high_n: 'કાંપની માટી - વધુ નાઇટ્રોજન (N)',
      black_cotton_low_p: 'કાળી કપાસની માટી - ઓછો ફોસ્ફરસ (P)',
      sandy_acidic: 'રેતાળ માટી - એસિડિક (Acidic)',
      loamy_balanced: 'ગોરાડુ માટી - સંતુલિત',
      arid_low_moisture: 'સૂકી માટી - ઓછો ભેજ',
    },
    inputPanel: {
      heading: 'માટી અને હવામાનના પરિમાણો',
      subtitle:
        'માટી ચકાસણીના આંકડા અને સ્થાનિક હવામાનની વિગતો દાખલ કરો.',
      soilNutrientsSection: 'મુખ્ય પોષક તત્વો અને માટીનો pH',
      climateSection: 'સ્થાનિક હવામાન અને વરસાદ',
      detectWeather: 'સ્થાનિક હવામાન શોધો',
      detectingWeather: 'હવામાન શોધી રહ્યું છે...',
      weatherUpdated:
        'સ્થાનિક હવામાન મુજબ તાપમાન અને ભેજ અપડેટ થયા છે.',
      weatherErrorDenied:
        'લોકેશન પરવાનગી નકારાઈ છે. તાપમાન અને ભેજ જાતે દાખલ કરો.',
      weatherErrorUnavailable: 'આ ઉપકરણ પર લોકેશન સેવા ઉપલબ્ધ નથી.',
      weatherErrorNetwork: 'અત્યારે Open-Meteo હવામાન ડેટા મળી શક્યો નથી.',
      analyzeButton: 'માટીનું વિશ્લેષણ અને ભલામણ',
      resetButton: 'રીસેટ',
      staleWarning:
        'મૂલ્યો બદલાયા છે. નવી ભલામણ જોવા વિશ્લેષણ બટન દબાવો.',
      fields: {
        nitrogen: { label: 'નાઇટ્રોજન (N)', hint: 'પાંદડા અને વૃદ્ધિ માટે' },
        phosphorus: {
          label: 'ફોસ્ફરસ (P)',
          hint: 'મૂળ અને ફૂલના વિકાસ માટે',
        },
        potassium: { label: 'પોટાશ (K)', hint: 'રોગ અને દુષ્કાળ સામે રક્ષણ' },
        ph: { label: 'માટીનો pH', hint: 'એસિડિક / ક્ષારનું સંતુલન' },
        temperature: { label: 'તાપમાન', hint: 'ખેતરનું હવામાન તાપમાન' },
        humidity: { label: 'સાપેક્ષ ભેજ', hint: 'વાતાવરણમાં ભેજનું પ્રમાણ' },
        rainfall: {
          label: 'મોસમી વરસાદ',
          hint: 'પાકની ઋતુનો અંદાજિત વરસાદ',
        },
      },
      units: {
        kgHa: 'કિગ્રા/હે.',
        ph: 'pH',
        celsius: '°C',
        percent: '%',
        mm: 'મીમી',
      },
    },
    results: {
      emptyTitle: 'માટી અને પાક વિશ્લેષણ માટે તૈયાર',
      emptySubtitle:
        'ડાબી બાજુ માટીના NPK, pH અને હવામાનના મૂલ્યો સેટ કરો અથવા ઉપરથી માટીનો નમૂનો પસંદ કરો, પછી વિશ્લેષણ બટન ક્લિક કરો.',
      emptyStep1Title: '1. પોષક તત્વો અને pH',
      emptyStep1Desc:
        'તમારા સોઇલ હેલ્થ કાર્ડ મુજબ N, P, K (કિગ્રા/હે.) અને pH દાખલ કરો.',
      emptyStep2Title: '2. સ્થાનિક હવામાન',
      emptyStep2Desc:
        'તાજું તાપમાન અને ભેજ ભરવા સ્થાનિક હવામાન બટનનો ઉપયોગ કરો.',
      emptyStep3Title: '3. ચોક્કસ ખાતર આયોજન',
      emptyStep3Desc:
        'ટોચના 3 પાક, NPK તુલના ચાર્ટ અને યુરિયા, DAP તથા MOP ની ચોક્કસ માત્રા મેળવો.',
      currentSnapshotHeading: 'હાલના ઇનપુટનો સારાંશ',
      topThreeHeading: 'ટોચના 3 ભલામણ કરેલ પાકો',
      recommendedCropLabel: '#1 શ્રેષ્ઠ પાક મેચ',
      suitabilityMatch: 'અનુકૂળતા મેચ',
      seasonLabel: 'પાકની ઋતુ',
      harvestTimeLabel: 'લણણી સમય',
      daysUnit: 'દિવસ',
      waterNeedLabel: 'પાણીની જરૂરિયાત',
      marketDemandLabel: 'બજાર માંગ',
      marketDemands: {
        very_high: 'ખૂબ ઊંચી માંગ',
        high: 'ઊંચી માંગ',
        moderate: 'સ્થિર માંગ',
      },
      idealPhWindow: 'આદર્શ pH',
      idealTempWindow: 'આદર્શ તાપમાન',
      idealRainWindow: 'આદર્શ વરસાદ',
      whyItFitsHeading: 'આ તમારા ખેતર માટે કેમ યોગ્ય છે',
      listenButton: 'સલાહ સાંભળો',
      stopListeningButton: 'સાંભળવાનું બંધ કરો',
      voiceUnsupported: 'આ બ્રાઉઝરમાં વૉઇસ પ્લેબેક સપોર્ટેડ નથી.',
      soilDiagnosticHeading: 'NPK પોષક તફાવત વિશ્લેષક',
      currentVsTarget: 'તમારી માટી વિરુદ્ધ આદર્શ પાક જરૂરિયાત',
      chartUserSoil: 'તમારી માટી',
      chartCropTarget: 'આદર્શ પાક જરૂરિયાત',
      gapDeficit: 'ઉણપ',
      gapSurplus: 'વધારો',
      fertilizerPlanHeading: 'ચોક્કસ ખાતર અને માટી સુધારણા આયોજન',
      fertilizerSubtitle:
        '#1 ભલામણ કરેલ પાક માટે કિગ્રા/હેક્ટરમાં ચોક્કસ ખાતર ગણતરી.',
      perHectare: 'કિગ્રા/હે.',
      perAcre: 'કિગ્રા/એકર',
      noFertilizerNeeded: '0 કિગ્રા/હે. (પૂરતું પ્રમાણ)',
      ureaTitle: 'યુરિયા (46% N)',
      ureaSubtitle: 'DAP માંથી મળતા નાઇટ્રોજન બાદ વધારાની માત્રા',
      dapTitle: 'ડીએપી / DAP (18% N · 46% P₂O₅)',
      dapSubtitle: 'વાવણી સમયે ફોસ્ફરસની ઉણપ પૂરી કરવા માટે',
      sspAlternative: (sspKgHa, ureaWithSspKgHa) =>
        `અથવા SSP (16% P₂O₅) વિકલ્પ: ${sspKgHa} કિગ્રા/હે. (સલ્ફર પણ મળે છે; સાથે ${ureaWithSspKgHa} કિગ્રા/હે. યુરિયા વાપરો).`,
      mopTitle: 'મ્યુરેટ ઓફ પોટાશ / MOP (60% K₂O)',
      mopSubtitle: 'દાણા ભરાવ અને છોડની મજબૂતાઈ માટે પોટાશ',
      splitAdviceLabel: 'ખાતર આપવાનો સમય',
      splitAdviceText:
        'વાવણી સમયે સંપૂર્ણ DAP (અથવા SSP) અને MOP જમીનમાં આપો. યુરિયાને 2–3 હપ્તામાં (વાવણી, ફૂટ અને ફૂલ આવતા પહેલાં) આપો.',
      basalAdviceText:
        'વાવણી સમયે ભલામણ મુજબ DAP (અથવા SSP) અને MOP મૂળ પાસે આપો, અને શરૂઆતના વિકાસ સમયે હળવું યુરિયા છાંટો.',
      organicHeading: 'સજીવ અને જૈવિક ખાતર વિકલ્પ',
      organicSubtitle:
        'રાસાયણિક ખાતરના વિકલ્પ તરીકે જમીનની લાંબા ગાળાની ફળદ્રુપતા વધારવાનો કુદરતી ઉપાય.',
      buildOrganicSteps: (organic, phAmendment) => {
        const steps: string[] = [
          `બેઝલ કમ્પોસ્ટ: વાવણીના 2 અઠવાડિયા પહેલાં ${organic.fymTonnesPerHa} ટન/હે. કોહવાયેલું છાણિયું ખાતર (FYM) અથવા કમ્પોસ્ટ ભેળવો.`,
        ];
        if (organic.vermicompostKgPerHa > 0) {
          steps.push(
            `સજીવ નાઇટ્રોજન: ${organic.vermicompostKgPerHa} કિગ્રા/હે. વર્મીકમ્પોસ્ટ + ${organic.neemCakeKgPerHa} કિગ્રા/હે. લીમડાનો ખોળ આપો અને બીજને એઝોટોબેક્ટર/રાઇઝોબિયમથી પટ આપો.`
          );
        }
        if (organic.rockPhosphateKgPerHa > 0) {
          steps.push(
            `સજીવ ફોસ્ફરસ: PSB (ફોસ્ફેટ દ્રાવ્ય બેક્ટેરિયા) સાથે ${organic.rockPhosphateKgPerHa} કિગ્રા/હે. રોક ફોસ્ફેટ અથવા બોન મીલનો ઉપયોગ કરો.`
          );
        }
        if (organic.woodAshKgPerHa > 0) {
          steps.push(
            `સજીવ પોટાશ: KMB (પોટાશ મોબિલાઇઝિંગ બેક્ટેરિયા) સાથે ${organic.woodAshKgPerHa} કિગ્રા/હે. લાકડાની રાખ અથવા પોટાશયુક્ત કમ્પોસ્ટ ઉમેરો.`
          );
        }
        if (organic.needsGreenManure) {
          steps.push(
            phAmendment === 'gypsum' || phAmendment === 'gypsum_mild'
              ? 'માટી સુધારણા: ક્ષાર ઘટાડવા વાવણી પહેલાં ઇક્કડ/ઢૈંચા અથવા શણનો લીલો પડવાશ જમીનમાં દબાવો.'
              : 'લીલો પડવાશ: કુદરતી નાઇટ્રોજન વધારવા શણ અથવા ચોળાનો લીલો પડવાશ જમીનમાં ભેળવો.'
          );
        }
        return steps;
      },
      phStatusHeading: 'માટી pH સ્થિતિ',
      phAmendmentHeading: 'pH સુધારણા માર્ગદર્શન',
      alternativeCropsHeading: 'અન્ય ટોચના પાક વિકલ્પો (#2 અને #3)',
      fitFactors: {
        ph: 'માટી pH',
        climate: 'હવામાન',
        nutrients: 'NPK સંતુલન',
        optimal: 'ઉત્તમ',
        acceptable: 'સ્વીકાર્ય',
        limiting: 'સુધારો જરૂરી',
      },
      nutrientStatus: {
        deficient: 'ઉણપ',
        optimal: 'સંતુલિત',
        excess: 'પૂરતું / વધુ',
      },
      phCategories: {
        strongly_acidic: 'વધુ એસિડિક',
        slightly_acidic: 'હળવી એસિડિક',
        optimal: 'તટસ્થ / શ્રેષ્ઠ',
        slightly_alkaline: 'હળવી ક્ષારયુક્ત',
        strongly_alkaline: 'વધુ ક્ષારયુક્ત',
      },
      phExplanations: {
        strongly_acidic:
          '5.5 થી ઓછો pH ફોસ્ફરસના શોષણને અવરોધે છે અને મૂળના વિકાસને નુકસાન કરે છે.',
        slightly_acidic:
          'હળવી એસિડિક માટી કેટલાક પાકો માટે સારી છે; છાણિયું ખાતર ઉમેરવાથી pH જળવાઈ રહે છે.',
        optimal:
          '6.0–7.5 નો pH તમામ મુખ્ય અને સૂક્ષ્મ પોષક તત્વોની ઉપલબ્ધતા માટે શ્રેષ્ઠ છે.',
        slightly_alkaline:
          'હળવી ક્ષારયુક્ત માટીમાં ફોસ્ફરસ અને ઝિંકની ઉપલબ્ધતા ઘટે છે; ચાસમાં ખાતર આપવું.',
        strongly_alkaline:
          'વધુ ક્ષારને કારણે ફોસ્ફરસ, આયર્ન અને ઝિંક બંધાઈ જાય છે. વાવણી પહેલાં સુધારો જરૂરી છે.',
      },
      phAmendments: {
        lime: {
          title: 'કૃષિ ચૂનો (CaCO₃)',
          advice:
            'pH ને 6.2 નજીક લાવવા વાવણીના 3–4 અઠવાડિયા પહેલાં બારીક ચૂનો જમીનમાં ભેળવો.',
        },
        mild_lime: {
          title: 'હળવો ડોલોમાઇટ ચૂનો + છાણિયું ખાતર',
          advice:
            'એસિડિટી સંતુલિત કરવા કોહવાયેલા છાણિયા ખાતર સાથે હળવો ચૂનો આપો.',
        },
        none: {
          title: 'pH સુધારણાની જરૂર નથી',
          advice:
            'નિયમિત સજીવ ખાતર દ્વારા માટીનું હાલનું સંતુલન જાળવી રાખો.',
        },
        gypsum_mild: {
          title: 'સજીવ ખાતર + હળવું જીપ્સમ',
          advice:
            'પોષક તત્વોની દ્રાવ્યતા વધારવા કમ્પોસ્ટ અથવા લીલો પડવાશ ઉમેરો.',
        },
        gypsum: {
          title: 'કૃષિ જીપ્સમ (CaSO₄) + લીલો પડવાશ',
          advice:
            'ક્ષાર ઘટાડવા જીપ્સમ આપો અને ઇક્કડ/ઢૈંચાનો લીલો પડવાશ જમીનમાં દબાવો.',
        },
      },
      seasons: {
        kharif: 'ખરીફ (ચોમાસુ)',
        rabi: 'રવિ (શિયાળો)',
        annual: 'વાર્ષિક પાક',
        zaid: 'ઉનાળુ પાક',
      },
      waterLevels: {
        high: 'વધુ',
        moderate: 'મધ્યમ',
        low: 'ઓછું / દુષ્કાળ સહનશીલ',
      },
      crops: {
        rice: {
          name: 'ડાંગર (ચોખા)',
          summary:
            'ગરમ, ભેજવાળું હવામાન, પૂરતું પાણી અને વધુ નાઇટ્રોજનમાં ઉત્તમ ઉત્પાદન આપતો પાક.',
        },
        wheat: {
          name: 'ઘઉં',
          summary:
            'શિયાળાનો મુખ્ય પાક જે સંતુલિત ગોરાડુ માટી અને મધ્યમ પિયતમાં સારું ઉત્પાદન આપે છે.',
        },
        maize: {
          name: 'મકાઈ',
          summary:
            'નિતારવાળી તટસ્થ માટી અને સારા નાઇટ્રોજન સાથે ઝડપથી વધતો અનાજ પાક.',
        },
        cotton: {
          name: 'કપાસ',
          summary:
            'ગરમ હવામાન, મધ્યમ વરસાદ અને ઊંડી કાળી માટી માટે અનુકૂળ મુખ્ય રોકડિયો પાક.',
        },
        groundnut: {
          name: 'મગફળી',
          summary:
            'પોચી રેતાળ-ગોરાડુ માટી માટે શ્રેષ્ઠ તેલીબિયાં પાક જે હવામાંથી નાઇટ્રોજન સ્થિર કરે છે.',
        },
        chickpea: {
          name: 'ચણા',
          summary:
            'ઓછા નાઇટ્રોજન અને મર્યાદિત ભેજમાં પણ સારો ઉતારો આપતો શિયાળુ કઠોળ પાક.',
        },
        pigeonpeas: {
          name: 'તુવેર (અરહર)',
          summary:
            'ઓછા નાઇટ્રોજન અને ગરમ ચોમાસામાં ઊંડા મૂળ દ્વારા ટકી રહેતો શ્રેષ્ઠ કઠોળ પાક.',
        },
        mungbean: {
          name: 'મગ',
          summary:
            '60–75 દિવસમાં તૈયાર થતો ટૂંકા ગાળાનો કઠોળ પાક જે જમીનમાં નાઇટ્રોજન વધારે છે.',
        },
        banana: {
          name: 'કેળાં',
          summary:
            'ગરમ ભેજવાળા વાતાવરણ, ભરપૂર પોટાશ અને નિયમિત પિયતમાં ઊંચું વળતર આપતો પાક.',
        },
        mango: {
          name: 'કેરી (આંબો)',
          summary:
            'ગરમ હવામાન અને સારા નિતારવાળી જમીનમાં પોટાશ સાથે ઉત્તમ ઉત્પાદન આપતો બાગાયતી પાક.',
        },
        pomegranate: {
          name: 'દાડમ',
          summary:
            'ઓછા પાણી, સૂકા-ગરમ હવામાન અને ઊંચી બજાર માંગ ધરાવતો નફાકારક ફળ પાક.',
        },
        watermelon: {
          name: 'તરબૂચ',
          summary:
            'ઉનાળાની ગરમીમાં પોચી જમીન અને સંતુલિત NPK સાથે ઝડપથી તૈયાર થતો પાક.',
        },
        coffee: {
          name: 'કોફી',
          summary:
            'હળવી એસિડિક જમીન, ઠંડા તાપમાન અને વધુ વરસાદવાળા વિસ્તાર માટે યોગ્ય પાક.',
        },
        jute: {
          name: 'શણ (જ્યુટ)',
          summary:
            'વધુ ભેજ, ભારે વરસાદ અને ફળદ્રુપ કાંપની જમીનમાં ઊગતો રેસાદાર પાક.',
        },
        sugarcane: {
          name: 'શેરડી',
          summary:
            'વધુ નાઇટ્રોજન, પોટાશ અને નિયમિત ભેજની જરૂરિયાત ધરાવતો વાર્ષિક રોકડિયો પાક.',
        },
        soybean: {
          name: 'સોયાબીન',
          summary:
            'ચોમાસાના ગરમ વાતાવરણ અને પૂરતા ફોસ્ફરસવાળી જમીનમાં શ્રેષ્ઠ પાક.',
        },
        pearl_millet: {
          name: 'બાજરી',
          summary:
            'વધુ ગરમી, ઓછા વરસાદ અને હળવી રેતાળ જમીન માટે સૌથી યોગ્ય ધાન્ય પાક.',
        },
        finger_millet: {
          name: 'રાગી (નાગલી)',
          summary:
            'એસિડિક લાલ અને રેતાળ જમીનમાં સરળતાથી થતો પૌષ્ટિક હલકો ધાન્ય પાક.',
        },
        potato: {
          name: 'બટાટા',
          summary:
            'ઠંડા હવામાન અને પોટાશ-ફોસ્ફરસથી ભરપૂર હળવી એસિડિક પોચી માટી માટે ઉત્તમ.',
        },
        mustard: {
          name: 'રાઈ (સરસવ)',
          summary:
            'ઓછા પિયત અને શિયાળાના હવામાનમાં ઉત્તમ તેલ આપતો રવિ પાક.',
        },
      },
      buildWhyBullets: ({
        cropName,
        seasonLabel,
        harvestDays,
        waterLabel,
        temp,
        humidity,
        rainfall,
        ph,
        phCategoryLabel,
        phFitLabel,
        climateFitLabel,
        urea,
        dap,
        mop,
        deficientNutrients,
        phAmendmentTitle,
        needsPhAmendment,
      }) => [
        `હવામાન અનુકૂળતા (${climateFitLabel}): તમારા ખેતરનું તાપમાન (${temp}°C), ${humidity}% ભેજ અને ${rainfall} મીમી વરસાદ ${cropName} માટે એકદમ યોગ્ય છે.`,
        `માટીનો pH (${ph} · ${phCategoryLabel} — ${phFitLabel}): ${needsPhAmendment ? `મૂળ દ્વારા પોષક તત્વો સારી રીતે શોષાય તે માટે વાવણી પહેલાં ${phAmendmentTitle} ઉમેરો.` : `તમારી માટીનો pH ${cropName} ના મૂળ માટે પહેલેથી જ અનુકૂળ છે.`}`,
        deficientNutrients.length === 0
          ? `પોષક તત્વોની સ્થિતિ: તમારી જમીનમાં N, P અને K પહેલેથી જ ${cropName} માટે પૂરતા છે — માત્ર છાણિયા ખાતરથી જાળવણી કરો.`
          : `પોષક ઉણપ સુધારો: ${deficientNutrients.join(', ')} ઓછું છે. ${[dap > 0 ? `${dap} કિગ્રા/હે. DAP` : '', mop > 0 ? `${mop} કિગ્રા/હે. MOP` : '', urea > 0 ? `${urea} કિગ્રા/હે. યુરિયા` : ''].filter(Boolean).join(', ')} આપવાથી સારો ઉતારો મળશે.`,
        `પાક સમય અને પિયત: ${cropName} એ ${seasonLabel} પાક છે જે ${harvestDays[0]}–${harvestDays[1]} દિવસમાં તૈયાર થાય છે અને તેને ${waterLabel} પાણીની જરૂર રહે છે.`,
      ],
      explainFertilizerNote: ({ cropName, urea, dap, mop }) => {
        if (urea === 0 && dap === 0 && mop === 0) {
          return `${cropName} માટે તમારી જમીનમાં હાલ NPK પૂરતા છે. છાણિયા ખાતર અને સૂક્ષ્મ તત્વોની જાળવણી પર ધ્યાન આપો.`;
        }
        return `${cropName} માટે ચોક્કસ પોષણ: ${dap > 0 ? `વાવણી સમયે ${dap} કિગ્રા/હે. DAP આપો, ` : ''}${mop > 0 ? `મજબૂતાઈ માટે ${mop} કિગ્રા/હે. MOP આપો, ` : ''}${urea > 0 ? `અને ${urea} કિગ્રા/હે. યુરિયા હપ્તાવાર આપો.` : 'વધારાના યુરિયાની જરૂર નથી.'}`;
      },
    },
  },
};
