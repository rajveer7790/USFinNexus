function cents(value: number | string | null): number | null {
  if (value === null || !/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(String(value).trim())) return null;
  const [dollars, fraction = ''] = String(value).trim().split('.');
  const amount = Number(dollars) * 100 + Number(fraction.padEnd(2, '0'));
  // Leave room for the integer cross-products used to compare the 80% threshold.
  return amount <= Math.floor(Number.MAX_SAFE_INTEGER / 5) ? amount : null;
}

export function estimatePmiRemoval(originalValue: number | string | null, balance: number | string | null, annualPmi: number | string | null) {
  const originalCents = cents(originalValue);
  const balanceCents = cents(balance);
  const missingPremium = annualPmi === null || (typeof annualPmi === 'string' && annualPmi.trim() === '');
  const premiumCents = cents(annualPmi);
  if (!originalCents || balanceCents === null || (!missingPremium && premiumCents === null)) return null;

  const exactTargetNumerator = originalCents * 4;
  const targetCents = Math.floor(exactTargetNumerator / 5);
  const balanceNumerator = balanceCents * 5;
  const threshold = balanceNumerator > exactTargetNumerator ? 'above' : balanceNumerator === exactTargetNumerator ? 'exact' : 'below';
  return {
    target: targetCents / 100,
    ltv: (balanceCents / originalCents) * 100,
    monthly: premiumCents === null ? null : premiumCents / 1200,
    aboveTarget: Math.max(0, balanceCents - targetCents) / 100,
    paidOff: balanceCents === 0,
    threshold,
  };
}
