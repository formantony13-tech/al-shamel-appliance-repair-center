import test from 'node:test';
import assert from 'node:assert/strict';
import { generateBookingId } from './ids';

// Same pattern as isSecureTrackingId() in firestore.rules. If the two drift apart, bookings stop saving.
const RULES_PATTERN = /^BK-[0-9]{4}-[A-F0-9]{24}$/;

test('tracking code matches the format the Firestore rules accept', () => {
  for (let i = 0; i < 200; i++) assert.match(generateBookingId(), RULES_PATTERN);
});

test('tracking codes do not repeat', () => {
  const seen = new Set<string>();
  for (let i = 0; i < 5000; i++) seen.add(generateBookingId());
  assert.equal(seen.size, 5000);
});

test('firestore.rules still uses the same pattern', async () => {
  const { readFileSync } = await import('node:fs');
  const rules = readFileSync(new URL('../../firestore.rules', import.meta.url), 'utf8');
  assert.ok(rules.includes("id.matches('^BK-[0-9]{4}-[A-F0-9]{24}$')"));
});
