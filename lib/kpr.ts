/**
 * Mortgage (KPR) math — pure, framework-agnostic, client-safe.
 *
 * Uses the standard annuity formula:
 *   M = P * i * (1+i)^n / ((1+i)^n - 1)
 * where P = principal (harga − DP), i = monthly interest rate, n = number
 * of monthly payments. Returns rounded Rupiah values for display.
 */

export interface KprInput {
  harga: number;
  dpPercent: number;
  tenorYears: number;
  /** annual interest rate as a fraction, e.g. 0.09 for 9% */
  annualRate: number;
}

export interface KprResult {
  dpAmount: number;
  principal: number;
  monthly: number;
  /** total out-of-pocket over the full tenor: DP + all monthly payments */
  totalBayar: number;
}

export function computeKpr(input: KprInput): KprResult {
  const { harga, dpPercent, tenorYears, annualRate } = input;
  const safeHarga = Math.max(0, Math.round(harga));
  const dpAmount = Math.round((safeHarga * dpPercent) / 100);
  const principal = safeHarga - dpAmount;
  const i = annualRate / 12;
  const n = Math.max(0, Math.round(tenorYears * 12));

  let monthly = 0;
  if (principal > 0 && n > 0) {
    if (i === 0) {
      monthly = Math.round(principal / n);
    } else {
      const pow = (1 + i) ** n;
      const m = (principal * i * pow) / (pow - 1);
      monthly = Number.isFinite(m) ? Math.round(m) : 0;
    }
  }

  return {
    dpAmount,
    principal,
    monthly,
    totalBayar: dpAmount + monthly * n,
  };
}

export function formatRp(value: number): string {
  return `Rp${(Number(value) || 0).toLocaleString("id-ID")}`;
}

export function formatShort(value: number): string {
  const jt = value / 1_000_000;
  return `Rp${jt % 1 === 0 ? jt : Math.round(jt)} jt`;
}
