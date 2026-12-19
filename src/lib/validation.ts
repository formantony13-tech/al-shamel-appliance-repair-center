export function validateEgyptianPhone(phone: string): { isValid: boolean; normalized: string; error?: string } {
  // Remove spaces, dashes, parentheses, dots
  const cleaned = phone.replace(/[\s\-\(\)\.]/g, '');

  if (!cleaned) {
    return { isValid: false, normalized: '', error: 'يرجى إدخال رقم الهاتف' };
  }

  // Egyptian mobile: 010 / 011 / 012 / 015, optionally with +20 or 0020 in front
  const mobile = cleaned.match(/^(?:\+?20|0020)?0?(1[0125][0-9]{8})$/);
  if (mobile) {
    return { isValid: true, normalized: `0${mobile[1]}` }; // e.g. 01026663706
  }

  // Egyptian landline: area code + number, e.g. 0453456789 (9-10 digits starting with 0)
  if (/^0[2-9][0-9]{7,8}$/.test(cleaned)) {
    return { isValid: true, normalized: cleaned };
  }

  if (/[^\d+]/.test(cleaned)) {
    return { isValid: false, normalized: cleaned, error: 'رقم الهاتف يجب أن يحتوي على أرقام فقط' };
  }

  return {
    isValid: false,
    normalized: cleaned,
    error: 'اكتب رقم موبايل مصري صحيح من 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015 (مثال: 01012345678)'
  };
}

export function sanitizeText(text: string): string {
  if (!text) return '';
  return text.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
