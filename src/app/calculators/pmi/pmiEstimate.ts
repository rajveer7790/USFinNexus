export function estimatePmiRemoval(originalValue: number, balance: number, annualPmi: number) {
  if (![originalValue, balance, annualPmi].every(Number.isFinite) || originalValue <= 0 || balance < 0 || annualPmi < 0) return null;
  const target = originalValue * 0.8;
  const ltv = (balance / originalValue) * 100;
  if (!Number.isFinite(ltv)) return null;
  return { target, ltv, monthly: annualPmi / 12, aboveTarget: Math.max(0, balance - target), paidOff: balance === 0 };
}
