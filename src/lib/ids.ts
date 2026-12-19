// Public tracking codes are bearer secrets: 96 random bits.
// The format MUST match isSecureTrackingId() in firestore.rules.
export function generateBookingId(): string {
  const year = new Date().getFullYear();
  const bytes = new Uint8Array(12);
  if (typeof globalThis.crypto?.getRandomValues !== 'function') {
    throw new Error('تعذر إنشاء كود متابعة آمن في هذا المتصفح. حدّث المتصفح وحاول مرة أخرى.');
  }
  globalThis.crypto.getRandomValues(bytes);
  const randomToken = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('').toUpperCase();
  return `BK-${year}-${randomToken}`;
}
