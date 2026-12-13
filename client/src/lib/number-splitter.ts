/** Normalize supported digit scripts without converting to a number. */
export function normalizeDigits(input: string): string {
  return input
    .replace(/[\u0660-\u0669]/g, digit => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[\u06f0-\u06f9]/g, digit => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/\D/g, "");
}

/** Split exactly 14 digits into 5–5–4 groups, preserving leading zeros. */
export function splitNumbers(input: string): [string, string, string] | null {
  const digits = normalizeDigits(input);
  if (digits.length !== 14) return null;
  return [digits.slice(0, 5), digits.slice(5, 10), digits.slice(10)];
}
