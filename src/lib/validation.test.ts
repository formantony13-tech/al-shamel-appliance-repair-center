import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEgyptianPhone } from './validation';

test('accepts Egyptian mobile numbers in every common spelling', () => {
  for (const input of ['01026663706', '+201026663706', '00201026663706', '201026663706', '010 2666 3706', '010-2666-3706']) {
    const r = validateEgyptianPhone(input);
    assert.equal(r.isValid, true, input);
    assert.equal(r.normalized, '01026663706', input);
  }
});

test('accepts a mobile typed without the leading zero', () => {
  assert.equal(validateEgyptianPhone('1026663706').normalized, '01026663706');
});

test('accepts all four mobile prefixes', () => {
  for (const prefix of ['010', '011', '012', '015']) {
    assert.equal(validateEgyptianPhone(`${prefix}12345678`).isValid, true, prefix);
  }
});

test('accepts a landline with area code', () => {
  assert.equal(validateEgyptianPhone('0453456789').isValid, true);
});

test('rejects numbers that only look like phone numbers', () => {
  for (const input of ['9234567890', '5551234567', '0130000000000', '01312345678', '0101234', 'abcdefghijk', '', '   ']) {
    assert.equal(validateEgyptianPhone(input).isValid, false, JSON.stringify(input));
  }
});

test('gives an Arabic error message when invalid', () => {
  const r = validateEgyptianPhone('12345');
  assert.equal(r.isValid, false);
  assert.match(r.error ?? '', /[\u0600-\u06FF]/);
});
