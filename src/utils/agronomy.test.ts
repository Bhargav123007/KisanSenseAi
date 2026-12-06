import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SOIL_PRESETS,
  analyzeSoilAndRecommend,
  buildOpenMeteoUrl,
  clampParameter,
  classifyPh,
  parseOpenMeteoResponse,
} from './agronomy';

test('Alluvial Soil - High N recommends rice or sugarcane and minimal urea', () => {
  const preset = SOIL_PRESETS.find((p) => p.id === 'alluvial_high_n');
  assert.ok(preset, 'Alluvial preset exists');

  const result = analyzeSoilAndRecommend(preset.values);
  assert.ok(
    result.topCrop.crop.id === 'rice' || result.topCrop.crop.id === 'sugarcane',
    `Expected rice or sugarcane, got ${result.topCrop.crop.id}`
  );
  assert.ok(result.topCrop.matchPercent >= 80);
  assert.equal(result.fertilizerPlan.ureaKgPerHa, 0);
  assert.equal(result.alternatives.length, 3);
});

test('Black Cotton Soil - Low P recommends cotton and prescribes DAP', () => {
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
});

test('Sandy Soil - Acidic recommends acid-tolerant crop and agricultural lime', () => {
  const preset = SOIL_PRESETS.find((p) => p.id === 'sandy_acidic');
  assert.ok(preset, 'Sandy acidic preset exists');

  const result = analyzeSoilAndRecommend(preset.values);
  assert.ok(
    ['finger_millet', 'groundnut', 'potato'].includes(result.topCrop.crop.id),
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
    ['pearl_millet', 'chickpea'].includes(result.topCrop.crop.id),
    `Expected dryland crop, got ${result.topCrop.crop.id}`
  );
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
