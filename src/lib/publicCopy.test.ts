import test from 'node:test';
import assert from 'node:assert/strict';
import { safePublicCopy, safeRegionCopy } from './publicCopy';

test('keeps honest copy as written', () => {
  assert.equal(safePublicCopy('صيانة منزلية في محافظة البحيرة', 'x'), 'صيانة منزلية في محافظة البحيرة');
});

test('replaces promises the center cannot prove with the fallback', () => {
  for (const claim of ['خدمة 24 ساعة', 'قطع غيار أصلية', 'ضمان مضمون', 'خدمة فورية', 'معتمد رسميا']) {
    assert.equal(safePublicCopy(claim, 'بديل'), 'بديل', claim);
  }
});

test('replaces areas outside the service area', () => {
  assert.equal(safePublicCopy('نخدم الغربية والشرقية', 'بديل'), 'بديل');
  assert.equal(safeRegionCopy('القاهرة'), 'محافظة البحيرة');
});
