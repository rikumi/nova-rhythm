import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const readText = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const outfits = JSON.parse(readText('../../public/data/outfits.json')).items;

test('frontend ELEMENTS mapping follows game elementType enum (3=地/SE, 4=风/AE)', () => {
  const source = readText('../../src/main.tsx');
  const match = source.match(/const ELEMENTS = \[([^\]]+)\];/);
  assert.ok(match, 'ELEMENTS constant must exist in src/main.tsx');
  const elements = [...match[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
  assert.deepEqual(elements, ['无', '水', '火', '地', '风', '光', '暗', '无']);

  const byCode = new Map(outfits.map(item => [item.code, item]));
  for (const item of outfits) {
    assert.ok(Number.isInteger(item.element) && item.element >= 1 && item.element <= 7, `${item.code}: invalid element ${item.element}`);
  }
  assert.equal(elements[byCode.get('4072').element], '风');
  assert.equal(elements[byCode.get('4073').element], '风');
  assert.equal(elements[byCode.get('4068').element], '地');
  assert.equal(elements[byCode.get('4069').element], '地');
});
