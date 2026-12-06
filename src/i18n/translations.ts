import type {
  CropId,
  NutrientStatus,
  PhAmendmentType,
  PhCategory,
  SeasonType,
  SoilPresetId,
  WaterRequirement,
} from '../utils/agronomy';

export type Language = 'en' | 'hi' | 'gu';

export interface TranslationBundle {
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
    recommendedCropLabel: string;
    suitabilityMatch: string;
    seasonLabel: string;
    waterNeedLabel: string;
    idealPhWindow: string;
    idealTempWindow: string;
    idealRainWindow: string;
    whyItFitsHeading: string;
    soilDiagnosticHeading: string;
    currentVsTarget: string;
    fertilizerPlanHeading: string;
    fertilizerSubtitle: string;
    perHectare: string;
    perAcre: string;
    noFertilizerNeeded: string;
    ureaTitle: string;
    ureaSubtitle: string;
    dapTitle: string;
    dapSubtitle: string;
    mopTitle: string;
    mopSubtitle: string;
    splitAdviceLabel: string;
    splitAdviceText: string;
    basalAdviceText: string;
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
    explainFit: (params: {
      cropName: string;
      ph: number;
      temp: number;
      rainfall: number;
      phFitLabel: string;
      climateFitLabel: string;
      nutrientSummary: string;
    }) => string;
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
      weatherErrorDenied: 'Location access was denied. Enter temperature and humidity manually.',
      weatherErrorUnavailable: 'Browser geolocation is unavailable on this device.',
      weatherErrorNetwork: 'Unable to fetch Open-Meteo weather data right now.',
      analyzeButton: 'Analyze Soil & Recommend',
      resetButton: 'Reset',
      staleWarning: 'Inputs changed since last analysis. Click Analyze Soil & Recommend to refresh.',
      fields: {
        nitrogen: { label: 'Nitrogen (N)', hint: 'Leaf & vegetative growth' },
        phosphorus: { label: 'Phosphorus (P)', hint: 'Root & flowering strength' },
        potassium: { label: 'Potassium (K)', hint: 'Disease & drought resilience' },
        ph: { label: 'Soil pH', hint: 'Acidity / alkalinity balance' },
        temperature: { label: 'Temperature', hint: 'Ambient field air temp' },
        humidity: { label: 'Relative Humidity', hint: 'Atmospheric moisture' },
        rainfall: { label: 'Seasonal Rainfall', hint: 'Expected crop-season rain' },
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
      emptyStep1Desc: 'Enter N, P, K (kg/ha) and soil pH from your Soil Health Card.',
      emptyStep2Title: '2. Local Weather',
      emptyStep2Desc: 'Use Detect Local Weather to auto-fill live temperature and humidity.',
      emptyStep3Title: '3. Precision Plan',
      emptyStep3Desc: 'Receive top crop matches and exact Urea, DAP, and MOP dosages.',
      currentSnapshotHeading: 'Current Input Preview',
      recommendedCropLabel: 'Top Recommended Crop',
      suitabilityMatch: 'Suitability Match',
      seasonLabel: 'Season',
      waterNeedLabel: 'Water Need',
      idealPhWindow: 'Ideal pH',
      idealTempWindow: 'Ideal Temp',
      idealRainWindow: 'Ideal Rainfall',
      whyItFitsHeading: 'Agronomic Suitability Analysis',
      soilDiagnosticHeading: 'NPK Nutrient Balance vs. Crop Target',
      currentVsTarget: 'Current / Target',
      fertilizerPlanHeading: 'Precision Fertilizer & Soil Amendment Plan',
      fertilizerSubtitle: 'Calculated to bridge nutrient gaps for the recommended crop.',
      perHectare: 'kg/ha',
      perAcre: 'kg/acre',
      noFertilizerNeeded: '0 kg/ha needed (Optimal)',
      ureaTitle: 'Urea (46% N)',
      ureaSubtitle: 'Nitrogen top-up after accounting for DAP nitrogen',
      dapTitle: 'DAP (18% N · 46% P₂O₅)',
      dapSubtitle: 'Basal phosphorus correction at sowing',
      mopTitle: 'MOP (60% K₂O)',
      mopSubtitle: 'Potash application for grain filling & vigor',
      splitAdviceLabel: 'Application Timing',
      splitAdviceText:
        'Apply full DAP and MOP as a basal dose at sowing. Split Urea into 2–3 applications (basal, active tillering/vegetative stage, and flowering initiation) to minimize leaching.',
      basalAdviceText:
        'Apply recommended DAP and MOP at sowing time near the root zone, and broadcast light Urea during early vegetative growth.',
      phStatusHeading: 'Soil pH Diagnostic',
      phAmendmentHeading: 'pH Correction Guidance',
      alternativeCropsHeading: 'Alternative Suitable Crops',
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
        excess: 'High / Sufficient',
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
          advice: 'Incorporate finely ground lime 3–4 weeks before sowing to raise pH toward 6.2.',
        },
        mild_lime: {
          title: 'Light Dolomitic Lime + Compost',
          advice: 'Apply light lime alongside farmyard manure to gently buffer soil acidity.',
        },
        none: {
          title: 'No pH Amendment Required',
          advice: 'Maintain current pH balance through regular organic matter incorporation.',
        },
        gypsum_mild: {
          title: 'Organic Compost + Light Gypsum',
          advice: 'Incorporate well-rotted compost or green manure to improve nutrient solubility.',
        },
        gypsum: {
          title: 'Agricultural Gypsum (CaSO₄) + Green Manure',
          advice: 'Apply gypsum and incorporate Dhaincha green manure to lower excess alkalinity.',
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
          summary: 'High-yielding cereal thriving in warm, humid conditions with abundant moisture and rich nitrogen.',
        },
        wheat: {
          name: 'Wheat',
          summary: 'Cool-season staple suited to neutral loamy soils with moderate moisture and balanced NPK.',
        },
        maize: {
          name: 'Maize (Corn)',
          summary: 'Versatile warm-season cereal performing best in well-drained neutral soils with strong nitrogen.',
        },
        cotton: {
          name: 'Cotton',
          summary: 'Deep-rooted fiber crop adapted to warm black cotton soils with moderate rainfall and good potash.',
        },
        sugarcane: {
          name: 'Sugarcane',
          summary: 'Long-duration cash crop demanding high nitrogen, potassium, warmth, and steady moisture.',
        },
        groundnut: {
          name: 'Groundnut (Peanut)',
          summary: 'Nitrogen-fixing oilseed legume well-suited to friable sandy-loam soils and moderate rainfall.',
        },
        chickpea: {
          name: 'Chickpea (Chana)',
          summary: 'Drought-resilient winter pulse ideal for residual moisture and low-nitrogen soils.',
        },
        soybean: {
          name: 'Soybean',
          summary: 'Protein-rich oilseed legume thriving in warm monsoon climates with adequate phosphorus.',
        },
        pearl_millet: {
          name: 'Pearl Millet (Bajra)',
          summary: 'Heat- and drought-hardy cereal ideal for arid zones, light soils, and low rainfall.',
        },
        finger_millet: {
          name: 'Finger Millet (Ragi)',
          summary: 'Nutritious hardy millet well adapted to acidic red and sandy-loam soils.',
        },
        potato: {
          name: 'Potato',
          summary: 'Cool-weather tuber crop favoring slightly acidic, loose soils rich in potassium and phosphorus.',
        },
        mustard: {
          name: 'Mustard',
          summary: 'Cool-season oilseed requiring low irrigation and neutral-to-slightly-alkaline soils.',
        },
      },
      explainFit: ({
        cropName,
        ph,
        temp,
        rainfall,
        phFitLabel,
        climateFitLabel,
        nutrientSummary,
      }) =>
        `${cropName} is recommended based on your current soil pH (${ph}, ${phFitLabel}), field climate (${temp}°C and ${rainfall} mm rainfall, ${climateFitLabel}), and ${nutrientSummary}.`,
      explainFertilizerNote: ({ cropName, urea, dap, mop }) => {
        if (urea === 0 && dap === 0 && mop === 0) {
          return `Your current soil NPK reserves already meet ${cropName}'s target levels. Focus on organic compost and micronutrient maintenance.`;
        }
        return `Targeted supplementation for ${cropName}: ${dap > 0 ? `apply ${dap} kg/ha DAP at sowing, ` : ''}${mop > 0 ? `apply ${mop} kg/ha MOP for root & grain strength, ` : ''}${urea > 0 ? `and supplement ${urea} kg/ha Urea in split doses.` : 'no extra Urea is needed.'}`;
      },
    },
  },
  hi: {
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
      weatherErrorDenied: 'लोकेशन अनुमति अस्वीकृत हुई। कृपया तापमान और आर्द्रता स्वयं दर्ज करें।',
      weatherErrorUnavailable: 'इस डिवाइस पर लोकेशन सेवा उपलब्ध नहीं है।',
      weatherErrorNetwork: 'अभी Open-Meteo मौसम डेटा प्राप्त नहीं हो सका।',
      analyzeButton: 'मिट्टी का विश्लेषण और सुझाव पाएं',
      resetButton: 'रीसेट',
      staleWarning: 'मान बदले गए हैं। नए परिणाम देखने के लिए विश्लेषण बटन दबाएं।',
      fields: {
        nitrogen: { label: 'नाइट्रोजन (N)', hint: 'पत्तों और वनस्पति वृद्धि के लिए' },
        phosphorus: { label: 'फॉस्फोरस (P)', hint: 'जड़ और फूल विकास के लिए' },
        potassium: { label: 'पोटाश (K)', hint: 'रोग और सूखा सहनशीलता' },
        ph: { label: 'मिट्टी का pH', hint: 'अम्लीयता / क्षारीयता संतुलन' },
        temperature: { label: 'तापमान', hint: 'खेत का परिवेश तापमान' },
        humidity: { label: 'सापेक्ष आर्द्रता', hint: 'वायुमंडलीय नमी' },
        rainfall: { label: 'मौसमी वर्षा', hint: 'फसल अवधि में अनुमानित बारिश' },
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
      emptyStep1Desc: 'अपने मृदा स्वास्थ्य कार्ड से N, P, K (किग्रा/हे.) और pH मान दर्ज करें।',
      emptyStep2Title: '2. स्थानीय मौसम',
      emptyStep2Desc: 'ताजा तापमान और नमी भरने के लिए स्थानीय मौसम बटन का उपयोग करें।',
      emptyStep3Title: '3. सटीक उर्वरक योजना',
      emptyStep3Desc: 'उपयुक्त फसल और यूरिया, डीएपी व पोटाश की सटीक मात्रा प्राप्त करें।',
      currentSnapshotHeading: 'वर्तमान इनपुट सारांश',
      recommendedCropLabel: 'सर्वोत्तम अनुशंसित फसल',
      suitabilityMatch: 'उपयुक्तता मिलान',
      seasonLabel: 'फसल ऋतु',
      waterNeedLabel: 'सिंचाई आवश्यकता',
      idealPhWindow: 'आदर्श pH',
      idealTempWindow: 'आदर्श तापमान',
      idealRainWindow: 'आदर्श वर्षा',
      whyItFitsHeading: 'कृषि उपयुक्तता विश्लेषण',
      soilDiagnosticHeading: 'फसल लक्ष्य की तुलना में NPK संतुलन',
      currentVsTarget: 'वर्तमान / लक्ष्य',
      fertilizerPlanHeading: 'सटीक उर्वरक और मिट्टी सुधार योजना',
      fertilizerSubtitle: 'अनुशंसित फसल की पोषक तत्व कमी को पूरा करने के लिए गणना।',
      perHectare: 'किग्रा/हे.',
      perAcre: 'किग्रा/एकड़',
      noFertilizerNeeded: '0 किग्रा/हे. (पर्याप्त मात्रा)',
      ureaTitle: 'यूरिया (46% N)',
      ureaSubtitle: 'DAP से मिलने वाली नाइट्रोजन घटाने के बाद अतिरिक्त खुराक',
      dapTitle: 'डीएपी / DAP (18% N · 46% P₂O₅)',
      dapSubtitle: 'बुवाई के समय फॉस्फोरस सुधार के लिए बेसल खुराक',
      mopTitle: 'म्यूरेट ऑफ पोटाश / MOP (60% K₂O)',
      mopSubtitle: 'दाने भरने और फसल मजबूती के लिए पोटाश',
      splitAdviceLabel: 'प्रयोग का समय',
      splitAdviceText:
        'बुवाई के समय पूरा DAP और MOP जड़ों के पास दें। यूरिया को 2–3 किस्तों में (बुवाई, कल्ले फूटने और फूल आने से पहले) डालें ताकि पोषक तत्व बर्बाद न हों।',
      basalAdviceText:
        'बुवाई के समय अनुशंसित DAP और MOP मिट्टी में मिलाएं, और प्रारंभिक वृद्धि के समय हल्का यूरिया छिड़कें।',
      phStatusHeading: 'मिट्टी pH स्थिति',
      phAmendmentHeading: 'pH सुधार सुझाव',
      alternativeCropsHeading: 'अन्य उपयुक्त फसल विकल्प',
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
          advice: 'pH को 6.2 के करीब लाने के लिए बुवाई से 3–4 सप्ताह पहले बारीक चूना मिट्टी में मिलाएं।',
        },
        mild_lime: {
          title: 'हल्का डोलोमाइट चूना + गोबर खाद',
          advice: 'अम्लीयता संतुलित रखने के लिए गोबर की सड़ी खाद के साथ हल्का चूना डालें।',
        },
        none: {
          title: 'pH सुधार की आवश्यकता नहीं',
          advice: 'नियमित जैविक खाद और फसल अवशेष से मिट्टी का संतुलन बनाए रखें।',
        },
        gypsum_mild: {
          title: 'जैविक खाद + हल्का जिप्सम',
          advice: 'पोषक तत्वों की घुलनशीलता बढ़ाने के लिए हरी खाद या कम्पोस्ट मिलाएं।',
        },
        gypsum: {
          title: 'कृषि जिप्सम (CaSO₄) + हरी खाद',
          advice: 'क्षारीयता कम करने के लिए जिप्सम डालें और ढैंचा की हरी खाद जोतें।',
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
          summary: 'गर्म, आर्द्र मौसम और पर्याप्त पानी व उच्च नाइट्रोजन में उत्तम उपज देने वाली फसल।',
        },
        wheat: {
          name: 'गेहूं',
          summary: 'ठंडे मौसम की मुख्य फसल जो संतुलित दोमट मिट्टी और मध्यम सिंचाई में अच्छा उत्पादन देती है।',
        },
        maize: {
          name: 'मक्का',
          summary: 'जल निकासी वाली तटस्थ मिट्टी और अच्छी नाइट्रोजन में तेजी से बढ़ने वाली फसल।',
        },
        cotton: {
          name: 'कपास',
          summary: 'गर्म जलवायु, मध्यम बारिश और गहरी काली मिट्टी के लिए उपयुक्त प्रमुख नकदी फसल।',
        },
        sugarcane: {
          name: 'गन्ना',
          summary: 'उच्च नाइट्रोजन, पोटाश और नियमित नमी की आवश्यकता वाली दीर्घकालिक लाभदायक फसल।',
        },
        groundnut: {
          name: 'मूंगफली',
          summary: 'भुरभुरी रेतीली-दोमट मिट्टी में उत्तम, जो जड़ों द्वारा नाइट्रोजन स्थिरीकरण करती है।',
        },
        chickpea: {
          name: 'चना',
          summary: 'कम नाइट्रोजन और सीमित नमी में भी अच्छी उपज देने वाली सर्दियों की दलहनी फसल।',
        },
        soybean: {
          name: 'सोयाबीन',
          summary: 'मानसून की गर्म जलवायु और पर्याप्त फॉस्फोरस वाली मिट्टी में श्रेष्ठ तिलहनी फसल।',
        },
        pearl_millet: {
          name: 'बाजरा',
          summary: 'अधिक गर्मी, कम बारिश और हल्की रेतीली मिट्टी के लिए सर्वाधिक उपयुक्त अनाज।',
        },
        finger_millet: {
          name: 'रागी (मडुआ)',
          summary: 'अम्लीय लाल और रेतीली मिट्टी में सहज उगने वाला पोषक मोटा अनाज।',
        },
        potato: {
          name: 'आलू',
          summary: 'ठंडे मौसम और पोटाश-फॉस्फोरस युक्त हल्की अम्लीय भुरभुरी मिट्टी के लिए उपयुक्त।',
        },
        mustard: {
          name: 'सरसों',
          summary: 'कम सिंचाई और सर्दियों के मौसम में बेहतरीन तेल उत्पादन देने वाली रबी फसल।',
        },
      },
      explainFit: ({
        cropName,
        ph,
        temp,
        rainfall,
        phFitLabel,
        climateFitLabel,
        nutrientSummary,
      }) =>
        `आपकी मिट्टी के pH (${ph}, ${phFitLabel}), खेत के मौसम (${temp}°C तापमान व ${rainfall} मिमी वर्षा, ${climateFitLabel}) और ${nutrientSummary} के आधार पर ${cropName} की अनुशंसा की गई है।`,
      explainFertilizerNote: ({ cropName, urea, dap, mop }) => {
        if (urea === 0 && dap === 0 && mop === 0) {
          return `${cropName} के लिए आपकी मिट्टी में NPK पहले से पर्याप्त हैं। जैविक खाद और सूक्ष्म पोषक तत्वों पर ध्यान दें।`;
        }
        return `${cropName} के लिए सटीक पोषण: ${dap > 0 ? `बुवाई पर ${dap} किग्रा/हे. DAP दें, ` : ''}${mop > 0 ? `मजबूती हेतु ${mop} किग्रा/हे. MOP डालें, ` : ''}${urea > 0 ? `तथा ${urea} किग्रा/हे. यूरिया किस्तों में उपयोग करें।` : 'अतिरिक्त यूरिया की आवश्यकता नहीं है।'}`;
      },
    },
  },
  gu: {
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
      subtitle: 'માટી ચકાસણીના આંકડા અને સ્થાનિક હવામાનની વિગતો દાખલ કરો.',
      soilNutrientsSection: 'મુખ્ય પોષક તત્વો અને માટીનો pH',
      climateSection: 'સ્થાનિક હવામાન અને વરસાદ',
      detectWeather: 'સ્થાનિક હવામાન શોધો',
      detectingWeather: 'હવામાન શોધી રહ્યું છે...',
      weatherUpdated: 'સ્થાનિક હવામાન મુજબ તાપમાન અને ભેજ અપડેટ થયા છે.',
      weatherErrorDenied: 'લોકેશન પરવાનગી નકારાઈ છે. તાપમાન અને ભેજ જાતે દાખલ કરો.',
      weatherErrorUnavailable: 'આ ઉપકરણ પર લોકેશન સેવા ઉપલબ્ધ નથી.',
      weatherErrorNetwork: 'અત્યારે Open-Meteo હવામાન ડેટા મળી શક્યો નથી.',
      analyzeButton: 'માટીનું વિશ્લેષણ અને ભલામણ',
      resetButton: 'રીસેટ',
      staleWarning: 'મૂલ્યો બદલાયા છે. નવી ભલામણ જોવા વિશ્લેષણ બટન દબાવો.',
      fields: {
        nitrogen: { label: 'નાઇટ્રોજન (N)', hint: 'પાંદડા અને વૃદ્ધિ માટે' },
        phosphorus: { label: 'ફોસ્ફરસ (P)', hint: 'મૂળ અને ફૂલના વિકાસ માટે' },
        potassium: { label: 'પોટાશ (K)', hint: 'રોગ અને દુષ્કાળ સામે રક્ષણ' },
        ph: { label: 'માટીનો pH', hint: 'એસિડિક / ક્ષારનું સંતુલન' },
        temperature: { label: 'તાપમાન', hint: 'ખેતરનું હવામાન તાપમાન' },
        humidity: { label: 'સાપેક્ષ ભેજ', hint: 'વાતાવરણમાં ભેજનું પ્રમાણ' },
        rainfall: { label: 'મોસમી વરસાદ', hint: 'પાકની ઋતુનો અંદાજિત વરસાદ' },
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
      emptyStep1Desc: 'તમારા સોઇલ હેલ્થ કાર્ડ મુજબ N, P, K (કિગ્રા/હે.) અને pH દાખલ કરો.',
      emptyStep2Title: '2. સ્થાનિક હવામાન',
      emptyStep2Desc: 'તાજું તાપમાન અને ભેજ ભરવા સ્થાનિક હવામાન બટનનો ઉપયોગ કરો.',
      emptyStep3Title: '3. ચોક્કસ ખાતર આયોજન',
      emptyStep3Desc: 'શ્રેષ્ઠ પાકની પસંદગી અને યુરિયા, DAP તથા MOP ની ચોક્કસ માત્રા મેળવો.',
      currentSnapshotHeading: 'હાલના ઇનપુટનો સારાંશ',
      recommendedCropLabel: 'શ્રેષ્ઠ ભલામણ કરેલ પાક',
      suitabilityMatch: 'અનુકૂળતા મેચ',
      seasonLabel: 'પાકની ઋતુ',
      waterNeedLabel: 'પાણીની જરૂરિયાત',
      idealPhWindow: 'આદર્શ pH',
      idealTempWindow: 'આદર્શ તાપમાન',
      idealRainWindow: 'આદર્શ વરસાદ',
      whyItFitsHeading: 'કૃષિ અનુકૂળતા વિશ્લેષણ',
      soilDiagnosticHeading: 'પાકના લક્ષ્ય સામે NPK સંતુલન',
      currentVsTarget: 'હાલનું / લક્ષ્ય',
      fertilizerPlanHeading: 'ચોક્કસ ખાતર અને માટી સુધારણા આયોજન',
      fertilizerSubtitle: 'ભલામણ કરેલ પાકની પોષક ઉણપ પૂરી કરવા માટેની ગણતરી.',
      perHectare: 'કિગ્રા/હે.',
      perAcre: 'કિગ્રા/એકર',
      noFertilizerNeeded: '0 કિગ્રા/હે. (પૂરતું પ્રમાણ)',
      ureaTitle: 'યુરિયા (46% N)',
      ureaSubtitle: 'DAP માંથી મળતા નાઇટ્રોજન બાદ વધારાની માત્રા',
      dapTitle: 'ડીએપી / DAP (18% N · 46% P₂O₅)',
      dapSubtitle: 'વાવણી સમયે ફોસ્ફરસની ઉણપ પૂરી કરવા માટે',
      mopTitle: 'મ્યુરેટ ઓફ પોટાશ / MOP (60% K₂O)',
      mopSubtitle: 'દાણા ભરાવ અને છોડની મજબૂતાઈ માટે પોટાશ',
      splitAdviceLabel: 'ખાતર આપવાનો સમય',
      splitAdviceText:
        'વાવણી સમયે સંપૂર્ણ DAP અને MOP જમીનમાં આપો. યુરિયાને 2–3 હપ્તામાં (વાવણી, ફૂટ અને ફૂલ આવતા પહેલાં) આપવાથી પોષક તત્વોનો વ્યય અટકે છે.',
      basalAdviceText:
        'વાવણી સમયે ભલામણ મુજબ DAP અને MOP મૂળ પાસે આપો, અને શરૂઆતના વિકાસ સમયે હળવું યુરિયા છાંટો.',
      phStatusHeading: 'માટી pH સ્થિતિ',
      phAmendmentHeading: 'pH સુધારણા માર્ગદર્શન',
      alternativeCropsHeading: 'અન્ય અનુકૂળ પાક વિકલ્પો',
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
          advice: 'pH ને 6.2 નજીક લાવવા વાવણીના 3–4 અઠવાડિયા પહેલાં બારીક ચૂનો જમીનમાં ભેળવો.',
        },
        mild_lime: {
          title: 'હળવો ડોલોમાઇટ ચૂનો + છાણિયું ખાતર',
          advice: 'એસિડિટી સંતુલિત કરવા કોહવાયેલા છાણિયા ખાતર સાથે હળવો ચૂનો આપો.',
        },
        none: {
          title: 'pH સુધારણાની જરૂર નથી',
          advice: 'નિયમિત સજીવ ખાતર દ્વારા માટીનું હાલનું સંતુલન જાળવી રાખો.',
        },
        gypsum_mild: {
          title: 'સજીવ ખાતર + હળવું જીપ્સમ',
          advice: 'પોષક તત્વોની દ્રાવ્યતા વધારવા કમ્પોસ્ટ અથવા લીલો પડવાશ ઉમેરો.',
        },
        gypsum: {
          title: 'કૃષિ જીપ્સમ (CaSO₄) + લીલો પડવાશ',
          advice: 'ક્ષાર ઘટાડવા જીપ્સમ આપો અને ઇક્કડ/ઢૈંચાનો લીલો પડવાશ જમીનમાં દબાવો.',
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
          summary: 'ગરમ, ભેજવાળું હવામાન, પૂરતું પાણી અને વધુ નાઇટ્રોજનમાં ઉત્તમ ઉત્પાદન આપતો પાક.',
        },
        wheat: {
          name: 'ઘઉં',
          summary: 'શિયાળાનો મુખ્ય પાક જે સંતુલિત ગોરાડુ માટી અને મધ્યમ પિયતમાં સારું ઉત્પાદન આપે છે.',
        },
        maize: {
          name: 'મકાઈ',
          summary: 'નિતારવાળી તટસ્થ માટી અને સારા નાઇટ્રોજન સાથે ઝડપથી વધતો અનાજ પાક.',
        },
        cotton: {
          name: 'કપાસ',
          summary: 'ગરમ હવામાન, મધ્યમ વરસાદ અને ઊંડી કાળી માટી માટે અનુકૂળ મુખ્ય રોકડિયો પાક.',
        },
        sugarcane: {
          name: 'શેરડી',
          summary: 'વધુ નાઇટ્રોજન, પોટાશ અને નિયમિત ભેજની જરૂરિયાત ધરાવતો વાર્ષિક રોકડિયો પાક.',
        },
        groundnut: {
          name: 'મગફળી',
          summary: 'પોચી રેતાળ-ગોરાડુ માટી માટે શ્રેષ્ઠ તેલીબિયાં પાક જે હવામાંથી નાઇટ્રોજન સ્થિર કરે છે.',
        },
        chickpea: {
          name: 'ચણા',
          summary: 'ઓછા નાઇટ્રોજન અને મર્યાદિત ભેજમાં પણ સારો ઉતારો આપતો શિયાળુ કઠોળ પાક.',
        },
        soybean: {
          name: 'સોયાબીન',
          summary: 'ચોમાસાના ગરમ વાતાવરણ અને પૂરતા ફોસ્ફરસવાળી જમીનમાં શ્રેષ્ઠ પાક.',
        },
        pearl_millet: {
          name: 'બાજરી',
          summary: 'વધુ ગરમી, ઓછા વરસાદ અને હળવી રેતાળ જમીન માટે સૌથી યોગ્ય ધાન્ય પાક.',
        },
        finger_millet: {
          name: 'રાગી (નાગલી)',
          summary: 'એસિડિક લાલ અને રેતાળ જમીનમાં સરળતાથી થતો પૌષ્ટિક હલકો ધાન્ય પાક.',
        },
        potato: {
          name: 'બટાટા',
          summary: 'ઠંડા હવામાન અને પોટાશ-ફોસ્ફરસથી ભરપૂર હળવી એસિડિક પોચી માટી માટે ઉત્તમ.',
        },
        mustard: {
          name: 'રાઈ (સરસવ)',
          summary: 'ઓછા પિયત અને શિયાળાના હવામાનમાં ઉત્તમ તેલ આપતો રવિ પાક.',
        },
      },
      explainFit: ({
        cropName,
        ph,
        temp,
        rainfall,
        phFitLabel,
        climateFitLabel,
        nutrientSummary,
      }) =>
        `તમારી માટીના pH (${ph}, ${phFitLabel}), ખેતરના હવામાન (${temp}°C તાપમાન અને ${rainfall} મીમી વરસાદ, ${climateFitLabel}) અને ${nutrientSummary} ના આધારે ${cropName} ની ભલામણ કરવામાં આવી છે.`,
      explainFertilizerNote: ({ cropName, urea, dap, mop }) => {
        if (urea === 0 && dap === 0 && mop === 0) {
          return `${cropName} માટે તમારી જમીનમાં હાલ NPK પૂરતા છે. છાણિયા ખાતર અને સૂક્ષ્મ તત્વોની જાળવણી પર ધ્યાન આપો.`;
        }
        return `${cropName} માટે ચોક્કસ પોષણ: ${dap > 0 ? `વાવણી સમયે ${dap} કિગ્રા/હે. DAP આપો, ` : ''}${mop > 0 ? `મજબૂતાઈ માટે ${mop} કિગ્રા/હે. MOP આપો, ` : ''}${urea > 0 ? `અને ${urea} કિગ્રા/હે. યુરિયા હપ્તાવાર આપો.` : 'વધારાના યુરિયાની જરૂર નથી.'}`;
      },
    },
  },
};
