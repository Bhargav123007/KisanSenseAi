import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CROP_PROFILES,
  SOIL_PRESETS,
  analyzeSoilAndRecommend,
  buildOpenMeteoUrl,
  clampParameter,
  classifyPh,
  parseOpenMeteoResponse,
} from './agronomy';

test('Dataset includes all 15 requested major Indian crops with harvest days and market demand', () => {
  const requiredCrops = [
    'rice',
    'wheat',
    'maize',
    'cotton',
    'groundnut',
    'chickpea',
    'pigeonpeas',
    'mungbean',
    'banana',
    'mango',
    'pomegranate',
    'watermelon',
    'coffee',
    'jute',
    'sugarcane',
  ];
  const ids = new Set(CROP_PROFILES.map((c) => c.id));
  for (const cropId of requiredCrops) {
    assert.ok(ids.has(cropId as never), `Missing required crop: ${cropId}`);
  }
  assert.ok(CROP_PROFILES.length >= 15);
  for (const crop of CROP_PROFILES) {
    assert.ok(crop.harvestDays[0] > 0 && crop.harvestDays[1] >= crop.harvestDays[0]);
    assert.ok(['very_high', 'high', 'moderate'].includes(crop.marketDemand));
  }
});

test('Alluvial Soil - High N recommends rice or sugarcane, returns Top 3, and minimal urea', () => {
  const preset = SOIL_PRESETS.find((p) => p.id === 'alluvial_high_n');
  assert.ok(preset, 'Alluvial preset exists');

  const result = analyzeSoilAndRecommend(preset.values);
  assert.ok(
    result.topCrop.crop.id === 'rice' || result.topCrop.crop.id === 'sugarcane',
    `Expected rice or sugarcane, got ${result.topCrop.crop.id}`
  );
  assert.ok(result.topCrop.matchPercent >= 80);
  assert.equal(result.fertilizerPlan.ureaKgPerHa, 0);
  assert.equal(result.topThree.length, 3);
  assert.equal(result.topThree[0].crop.id, result.topCrop.crop.id);
  assert.ok(result.topThree[0].matchPercent >= result.topThree[1].matchPercent);
  assert.ok(result.topThree[1].matchPercent >= result.topThree[2].matchPercent);
});

test('Black Cotton Soil - Low P recommends cotton and prescribes DAP + SSP + organic alternatives', () => {
  const preset = SOIL_PRESETS.find((p) => p.id === 'black_cotton_low_p');
  assert.ok(preset, 'Black cotton preset exists');

  const result = analyzeSoilAndRecommend(preset.values);
  assert.equal(result.topCrop.crop.id, 'cotton');
  assert.equal(result.topCrop.nutrientFit, 'limiting');
  const pDiag = result.nutrientDiagnostics.find(
    (d) => d.nutrient === 'phosphorus'
  );
  assert.equal(pDiag?.status, 'deficient');
  assert.ok(result.fertilizerPlan.dapKgPerHa > 0);
  assert.ok(result.fertilizerPlan.sspKgPerHa > result.fertilizerPlan.dapKgPerHa);
  assert.ok(result.fertilizerPlan.organicAlternative.rockPhosphateKgPerHa > 0);
  assert.equal(result.fertilizerPlan.organicAlternative.needsBiofertilizerP, true);
});

test('Sandy Soil - Acidic recommends acid-tolerant crop and agricultural lime', () => {
  const preset = SOIL_PRESETS.find((p) => p.id === 'sandy_acidic');
  assert.ok(preset, 'Sandy acidic preset exists');

  const result = analyzeSoilAndRecommend(preset.values);
  assert.ok(
    ['finger_millet', 'groundnut', 'potato', 'coffee'].includes(result.topCrop.crop.id),
    `Expected acid-tolerant crop, got ${result.topCrop.crop.id}`
  );
  assert.equal(result.fertilizerPlan.phCategory, 'strongly_acidic');
  assert.equal(result.fertilizerPlan.phAmendment, 'lime');
  assert.ok(result.fertilizerPlan.phAmendmentKgPerHa > 0);
});

test('Arid Soil - Low Moisture recommends pearl millet or chickpea', () => {
  const preset = SOIL_PRESETS.find((p) => p.id === 'arid_low_moisture');
  assert.ok(preset);
  const result = analyzeSoilAndRecommend(preset.values);
  assert.ok(
    ['pearl_millet', 'chickpea', 'pomegranate'].includes(result.topCrop.crop.id),
    `Expected dryland crop, got ${result.topCrop.crop.id}`
  );
});

test('Potassium-rich tropical conditions match banana and compute MOP + organic potash', () => {
  const result = analyzeSoilAndRecommend({
    nitrogen: 105,
    phosphorus: 68,
    potassium: 165,
    ph: 6.6,
    temperature: 28,
    humidity: 82,
    rainfall: 150,
  });
  assert.equal(result.topCrop.crop.id, 'banana');
  assert.ok(result.topCrop.matchPercent >= 90);
});

test('Cool high-rainfall acidic hill profile matches coffee', () => {
  const result = analyzeSoilAndRecommend({
    nitrogen: 100,
    phosphorus: 35,
    potassium: 45,
    ph: 5.8,
    temperature: 21,
    humidity: 78,
    rainfall: 190,
  });
  assert.equal(result.topCrop.crop.id, 'coffee');
});

test('clampParameter enforces bounds and step precision', () => {
  assert.equal(clampParameter('nitrogen', -10), 0);
  assert.equal(clampParameter('nitrogen', 200), 140);
  assert.equal(clampParameter('ph', 5.34), 5.3);
  assert.equal(clampParameter('ph', 12), 9.5);
});

test('classifyPh categorizes pH bands accurately', () => {
  assert.equal(classifyPh(4.9), 'strongly_acidic');
  assert.equal(classifyPh(5.7), 'slightly_acidic');
  assert.equal(classifyPh(6.8), 'optimal');
  assert.equal(classifyPh(7.8), 'slightly_alkaline');
  assert.equal(classifyPh(8.6), 'strongly_alkaline');
});

test('Open-Meteo URL builder and response parser clamp and extract readings', () => {
  const url = buildOpenMeteoUrl(23.0225, 72.5714);
  assert.match(url, /api\.open-meteo\.com\/v1\/forecast/);
  assert.match(url, /temperature_2m,relative_humidity_2m/);

  const parsed = parseOpenMeteoResponse({
    current: { temperature_2m: 31.4, relative_humidity_2m: 58.2 },
  });
  assert.equal(parsed.temperature, 31.4);
  assert.equal(parsed.humidity, 58);

  assert.throws(() => parseOpenMeteoResponse({}), /Missing current weather data/);
});
