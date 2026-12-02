// lib/calculators.ts: calculator list and the formulas they use.
export const CALCULATORS = [
  { slug: "emi-calculator", name: "EMI Calculator", intro: "Monthly instalment, total interest and the repayment split for any loan." },
  { slug: "sip-calculator", name: "SIP Calculator", intro: "What a monthly SIP could grow to at an assumed annual return." },
  { slug: "fd-calculator", name: "FD Calculator", intro: "Maturity amount and interest for a fixed deposit, compounded quarterly." },
  { slug: "home-loan-eligibility-calculator", name: "Home Loan Eligibility", intro: "An estimate of the loan you could get from your income and existing EMIs." },
];

/** Standard reducing-balance EMI: P·r·(1+r)^n / ((1+r)^n − 1), r = monthly rate. */
export function emi(principal: number, annualRatePct: number, months: number) {
  const r = annualRatePct / 12 / 100;
  if (months <= 0 || principal <= 0) return 0;
  if (r === 0) return principal / months;
  const f = Math.pow(1 + r, months);
  return (principal * r * f) / (f - 1);
}

/** Future value of a monthly SIP paid at the start of each month: P·[((1+i)^n − 1)/i]·(1+i), i = monthly rate. */
export function sipFutureValue(monthly: number, annualRatePct: number, months: number) {
  const i = annualRatePct / 12 / 100;
  if (i === 0) return monthly * months;
  return monthly * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
}

/** FD maturity with quarterly compounding: P·(1 + r/4)^(4t). */
export function fdMaturity(principal: number, annualRatePct: number, years: number) {
  return principal * Math.pow(1 + annualRatePct / 400, 4 * years);
}

/** Loan amount whose EMI equals the given affordable EMI. */
export function loanForEmi(affordableEmi: number, annualRatePct: number, months: number) {
  const one = emi(1, annualRatePct, months);
  return one > 0 ? affordableEmi / one : 0;
}

export const inr = (n: number) =>
  "₹" + Math.round(n).toLocaleString("en-IN");
