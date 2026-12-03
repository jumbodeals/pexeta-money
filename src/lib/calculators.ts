// lib/calculators.ts: calculator list and the formulas they use.
export const CALCULATORS = [
  { slug: "emi-calculator", name: "EMI Calculator", intro: "Monthly instalment, total interest and the repayment split for any loan." },
  { slug: "sip-calculator", name: "SIP Calculator", intro: "What a monthly SIP could grow to at an assumed annual return." },
  { slug: "fd-calculator", name: "FD Calculator", intro: "Maturity amount and interest for a fixed deposit, compounded quarterly." },
  { slug: "home-loan-eligibility-calculator", name: "Home Loan Eligibility", intro: "An estimate of the loan you could get from your income and existing EMIs." },
  { slug: "income-tax-calculator", name: "Income Tax Calculator", intro: "Tax for 2026-27 under the new and old regimes, side by side, with rebate, surcharge and cess." },
  { slug: "ppf-calculator", name: "PPF Calculator", intro: "Maturity value of yearly PPF deposits at the current rate." },
  { slug: "rd-calculator", name: "RD Calculator", intro: "Maturity amount of a monthly recurring deposit, compounded quarterly." },
  { slug: "retirement-calculator", name: "Retirement Calculator", intro: "The corpus you may need at retirement and the monthly saving to get there." },
  { slug: "capital-gains-calculator", name: "Capital Gains Calculator", intro: "Tax on selling shares, equity funds, property or gold, with the indexation option for older property." },
  { slug: "hra-calculator", name: "HRA Exemption Calculator", intro: "How much of your house rent allowance is tax-exempt under the old regime." },
  { slug: "gratuity-calculator", name: "Gratuity Calculator", intro: "Gratuity under the 15/26 formula and how much of it is tax-free." },
  { slug: "gst-calculator", name: "GST Calculator", intro: "Add GST to a price or take it out, at 5%, 18%, 40% or any rate." },
];

/* ---------- Income tax, tax year 2026-27 (Income-tax Act, 2025) ---------- */
type Slab = [number, number]; // [upper limit, rate %]; last limit Infinity
const NEW_SLABS: Slab[] = [[400000, 0], [800000, 5], [1200000, 10], [1600000, 15], [2000000, 20], [2400000, 25], [Infinity, 30]];
const OLD_SLABS = (age: "below60" | "60to80" | "80plus"): Slab[] => {
  const basic = age === "80plus" ? 500000 : age === "60to80" ? 300000 : 250000;
  return [[basic, 0], ...(basic < 500000 ? [[500000, 5] as Slab] : []), [1000000, 20], [Infinity, 30]];
};
function slabTax(income: number, slabs: Slab[]) {
  let tax = 0, prev = 0;
  for (const [limit, rate] of slabs) {
    if (income <= prev) break;
    tax += ((Math.min(income, limit) - prev) * rate) / 100;
    prev = limit;
  }
  return tax;
}
// Surcharge bands (rate applies when income is above the threshold). New regime is capped at 25%.
const BANDS = (regime: "new" | "old") =>
  [[5000000, 10], [10000000, 15], [20000000, 25], ...(regime === "old" ? [[50000000, 37]] : [])] as [number, number][];
function withSurcharge(income: number, slabs: Slab[], regime: "new" | "old") {
  const base = slabTax(income, slabs);
  const bands = BANDS(regime);
  let idx = -1;
  bands.forEach(([t], i) => { if (income > t) idx = i; });
  if (idx < 0) return { tax: base, surcharge: 0 };
  const [threshold, rate] = bands[idx];
  let surcharge = (base * rate) / 100;
  // Marginal relief: tax + surcharge may not exceed (tax + surcharge at the threshold) + income above the threshold.
  const lowerRate = idx > 0 ? bands[idx - 1][1] : 0;
  const cap = slabTax(threshold, slabs) * (1 + lowerRate / 100) + (income - threshold);
  if (base + surcharge > cap) surcharge = Math.max(0, cap - base);
  return { tax: base, surcharge };
}
export type TaxResult = { taxable: number; slabTax: number; rebate: number; surcharge: number; cess: number; total: number };
export function incomeTax(o: { income: number; regime: "new" | "old"; salaried: boolean; age: "below60" | "60to80" | "80plus"; deductions: number }): TaxResult {
  const std = o.salaried ? (o.regime === "new" ? 75000 : 50000) : 0;
  const taxable = Math.max(0, o.income - std - (o.regime === "old" ? o.deductions : 0));
  const slabs = o.regime === "new" ? NEW_SLABS : OLD_SLABS(o.age);
  const { tax, surcharge } = withSurcharge(taxable, slabs, o.regime);
  let rebate = 0;
  if (o.regime === "new") {
    if (taxable <= 1200000) rebate = Math.min(tax, 60000);
    else if (tax > taxable - 1200000) rebate = tax - (taxable - 1200000); // marginal relief just above ₹12 lakh
  } else if (taxable <= 500000) rebate = Math.min(tax, 12500);
  const afterRebate = Math.max(0, tax - rebate) + surcharge;
  const cess = afterRebate * 0.04;
  return { taxable, slabTax: tax, rebate, surcharge, cess, total: afterRebate + cess };
}

/* ---------- Savings ---------- */
/** PPF: equal deposit at the start of each year, interest compounded yearly. */
export function ppfMaturity(yearly: number, ratePct: number, years: number) {
  const r = ratePct / 100;
  let bal = 0;
  for (let y = 0; y < years; y++) bal = (bal + yearly) * (1 + r);
  return bal;
}
/** RD: each monthly instalment compounded quarterly for the months it stays invested. */
export function rdMaturity(monthly: number, ratePct: number, months: number) {
  let total = 0;
  for (let k = 1; k <= months; k++) total += monthly * Math.pow(1 + ratePct / 400, (4 * (months - k + 1)) / 12);
  return total;
}

/* ---------- Retirement ---------- */
export function retirementPlan(o: { age: number; retireAge: number; lifeAge: number; monthlyExpense: number; inflation: number; preReturn: number; postReturn: number; savings: number }) {
  const yearsTo = Math.max(0, o.retireAge - o.age);
  const yearsIn = Math.max(0, o.lifeAge - o.retireAge);
  const firstYearExpense = o.monthlyExpense * 12 * Math.pow(1 + o.inflation / 100, yearsTo);
  // Corpus = present value at retirement of expenses growing with inflation, paid at the start of each year.
  const g = o.inflation / 100, r = o.postReturn / 100;
  let corpus = 0;
  for (let t = 0; t < yearsIn; t++) corpus += (firstYearExpense * Math.pow(1 + g, t)) / Math.pow(1 + r, t);
  const savingsFV = o.savings * Math.pow(1 + o.preReturn / 100, yearsTo);
  const gap = Math.max(0, corpus - savingsFV);
  const months = yearsTo * 12;
  const unit = sipFutureValue(1, o.preReturn, months);
  return { firstYearExpense, corpus, savingsFV, gap, monthlySaving: months > 0 && unit > 0 ? gap / unit : 0 };
}

/* ---------- Capital gains, transfers in tax year 2026-27 ---------- */
export const CII: Record<string, number> = {
  "2001-02": 100, "2002-03": 105, "2003-04": 109, "2004-05": 113, "2005-06": 117, "2006-07": 122, "2007-08": 129, "2008-09": 137,
  "2009-10": 148, "2010-11": 167, "2011-12": 184, "2012-13": 200, "2013-14": 220, "2014-15": 240, "2015-16": 254, "2016-17": 264,
  "2017-18": 272, "2018-19": 280, "2019-20": 289, "2020-21": 301, "2021-22": 317, "2022-23": 331, "2023-24": 348, "2024-25": 363,
  "2025-26": 376, "2026-27": 384,
};
export type AssetKind = "equity" | "property" | "other";
export function capitalGains(o: { kind: AssetKind; buy: number; sell: number; months: number; boughtBefore23Jul2024: boolean; buyFY: string; slabPct: number; exemptionUsed: number }) {
  const gain = o.sell - o.buy;
  const longAfter = o.kind === "equity" ? 12 : 24;
  const isLong = o.months > longAfter;
  if (gain <= 0) return { gain, isLong, tax: 0, note: "No gain, so no tax. A capital loss can be set off only as the tax law allows." };
  if (!isLong) {
    const rate = o.kind === "equity" ? 20 : o.slabPct;
    return { gain, isLong, tax: (gain * rate) / 100, note: o.kind === "equity" ? "Short-term gain on listed equity: 20%." : `Short-term gain taxed at your slab rate (${o.slabPct}%).` };
  }
  if (o.kind === "equity") {
    const taxable = Math.max(0, gain - Math.max(0, 125000 - o.exemptionUsed));
    return { gain, isLong, tax: taxable * 0.125, note: "Long-term gain on listed equity: 12.5% on gains above ₹1.25 lakh a year." };
  }
  const plain = gain * 0.125;
  if (o.kind === "property" && o.boughtBefore23Jul2024 && CII[o.buyFY]) {
    const indexedCost = (o.buy * CII["2026-27"]) / CII[o.buyFY];
    const indexed = Math.max(0, o.sell - indexedCost) * 0.2;
    return { gain, isLong, tax: Math.min(plain, indexed), indexedCost, plain, indexed, note: indexed < plain ? "20% with indexation works out lower, so it applies." : "12.5% without indexation works out lower, so it applies." };
  }
  return { gain, isLong, tax: plain, note: "Long-term gain: 12.5% without indexation." };
}

/* ---------- Salary ---------- */
export const HRA_METROS = ["Mumbai", "Delhi", "Kolkata", "Chennai", "Bengaluru", "Hyderabad", "Pune", "Ahmedabad"];
export function hraExemption(o: { salary: number; hra: number; rent: number; metro: boolean }) {
  const a = o.hra, b = Math.max(0, o.rent - 0.1 * o.salary), c = (o.metro ? 0.5 : 0.4) * o.salary;
  const exempt = Math.min(a, b, c);
  return { a, b, c, exempt, taxable: Math.max(0, o.hra - exempt) };
}
export function gratuity(o: { wage: number; years: number; months: number }) {
  const reckonable = o.years + (o.months > 6 ? 1 : 0);
  const amount = (o.wage * 15 * reckonable) / 26;
  return { reckonable, amount, capped: Math.min(amount, 2000000) };
}
export function gst(amount: number, ratePct: number, mode: "add" | "remove") {
  if (mode === "add") { const tax = (amount * ratePct) / 100; return { base: amount, tax, total: amount + tax }; }
  const base = amount / (1 + ratePct / 100); return { base, tax: amount - base, total: amount };
}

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
