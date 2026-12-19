import test from 'node:test';
import assert from 'node:assert/strict';

// Minimal in-memory localStorage so the browser-only code can run in Node.
const store = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
};

const { checkSpamSubmission, recordSubmission } = await import('./spamProtection');

test('a filled honeypot field is blocked', () => {
  store.clear();
  assert.equal(checkSpamSubmission({ honeypot: 'bot' }).allowed, false);
});

test('a form submitted too fast is blocked', () => {
  store.clear();
  assert.equal(checkSpamSubmission({ formRenderTime: Date.now() - 200 }).allowed, false);
});

test('a normal submission is allowed', () => {
  store.clear();
  assert.equal(checkSpamSubmission({ formRenderTime: Date.now() - 20000 }).allowed, true);
});

test('more than three submissions in ten minutes are blocked', () => {
  store.clear();
  const realNow = Date.now;
  let t = realNow();
  Date.now = () => t;
  try {
    for (let i = 0; i < 3; i++) { recordSubmission(); t += 10_000; }
    assert.equal(checkSpamSubmission().allowed, false);
  } finally {
    Date.now = realNow;
  }
});
