import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CALCULATORS } from "@/lib/calculators";
import { EligibilityCalc, EmiCalc, FdCalc, SipCalc } from "@/components/calculators";
import { CapitalGainsCalc, GratuityCalc, GstCalc, HraCalc, IncomeTaxCalc, PpfCalc, RdCalc, RetirementCalc } from "@/components/calculators2";
import { CALC_ICON, CALC_TONE } from "@/lib/theme";

type Src = { title: string; url: string };
const NOTES: Record<string, { how: string[]; c: React.ReactNode; sources?: Src[]; checked?: string }> = {
  "emi-calculator": {
    c: <EmiCalc />,
    how: [
      "EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r the monthly interest rate (annual rate ÷ 12 ÷ 100) and n the number of monthly instalments.",
      "This is the standard reducing-balance method. Your lender's figure can differ slightly because of processing fees, rounding and the date of your first EMI.",
    ],
  },
  "sip-calculator": {
    c: <SipCalc />,
    how: [
      "Value = P × [((1 + i)^n − 1) ÷ i] × (1 + i), where P is the monthly SIP, i the monthly rate (annual return ÷ 12 ÷ 100) and n the number of months, assuming each SIP is paid at the start of the month.",
      "Mutual fund returns are not fixed. The return you enter is an assumption, not a forecast, and actual values will vary with the market.",
    ],
  },
  "fd-calculator": {
    c: <FdCalc />,
    how: [
      "Maturity = P × (1 + r ÷ 4)^(4 × t), where P is the deposit, r the annual rate as a decimal and t the tenure in years. Most bank FDs compound quarterly.",
      "Interest on FDs is taxable at your income tax slab rate, and banks deduct TDS above a threshold. This calculator shows the amount before tax.",
    ],
  },
  "home-loan-eligibility-calculator": {
    c: <EligibilityCalc />,
    how: [
      "Lenders cap the share of your monthly income that can go to EMIs, called the FOIR (fixed obligation to income ratio). The calculator takes that share of your income, subtracts your existing EMIs, and finds the loan whose EMI fits in what is left.",
      "Each lender sets its own FOIR and also looks at your credit score, age, job and the property's value, so treat the result as a rough estimate.",
    ],
  },
  "income-tax-calculator": {
    c: <IncomeTaxCalc />,
    checked: "3 December 2026",
    how: [
      "New regime slabs for tax year 2026-27: up to ₹4 lakh nil; ₹4–8 lakh 5%; ₹8–12 lakh 10%; ₹12–16 lakh 15%; ₹16–20 lakh 20%; ₹20–24 lakh 25%; above ₹24 lakh 30%. Salaried taxpayers and pensioners get a ₹75,000 standard deduction.",
      "Under the new regime, the Section 87A rebate of up to ₹60,000 makes taxable income up to ₹12 lakh tax-free. Just above ₹12 lakh, marginal relief limits the tax to the income above ₹12 lakh.",
      "Old regime slabs: up to ₹2.5 lakh nil (₹3 lakh at 60–80, ₹5 lakh at 80 and above); up to ₹5 lakh 5%; ₹5–10 lakh 20%; above ₹10 lakh 30%. Standard deduction ₹50,000, and the rebate of up to ₹12,500 applies to taxable income up to ₹5 lakh. Enter your deductions (such as Section 123, formerly 80C, HRA and home-loan interest) in the old-regime box.",
      "Surcharge: 10% above ₹50 lakh, 15% above ₹1 crore, 25% above ₹2 crore, and in the old regime 37% above ₹5 crore, with marginal relief. A 4% health and education cess applies on tax plus surcharge.",
      "This covers income taxed at slab rates. Capital gains taxed at special rates, and other special cases, are not included; use the capital gains calculator for those.",
    ],
    sources: [
      { title: "Tata Capital: Income tax slabs for FY 2026-27 (new and old regime, surcharge, cess)", url: "https://www.tatacapital.com/blog/wealth-services/personal-income-tax-slabs/" },
      { title: "Business Today: Income tax slabs FY 2026-27 unchanged from 1 April 2026", url: "https://www.businesstoday.in/personal-finance/tax/story/income-tax-slabs-fy-2026-27-will-rates-change-from-april-1-under-new-tax-rules-details-523303-2026-04-01" },
      { title: "Business Today: Budget 2026 kept tax slabs unchanged", url: "https://www.businesstoday.in/personal-finance/tax/story/tax-slabs-fy-2026-27-what-budget-2026-changed-for-individual-taxpayers-and-which-regime-works-best-514044-2026-02-01" },
    ],
  },
  "ppf-calculator": {
    c: <PpfCalc />,
    checked: "3 December 2026",
    how: [
      "PPF interest is compounded once a year. The calculator assumes you deposit the same amount at the start of each financial year (before the 5th of April, so it earns interest for the full year).",
      "PPF has a 15-year term that can be extended in blocks of 5 years. You can deposit between ₹500 and ₹1.5 lakh in a financial year.",
      "The government reviews the PPF rate every quarter; it is 7.1% for October–December 2026. The calculator assumes the rate you enter stays the same for the whole period.",
    ],
    sources: [
      { title: "Outlook Money: Small savings rates unchanged for October–December 2026, PPF at 7.1%", url: "https://www.outlookmoney.com/retirement/pension/small-savings-rates-unchanged-ppf-at-710-per-cent-nsc-at-770-per-cent" },
      { title: "ICICI Bank: PPF FAQs (₹500 minimum, ₹1.5 lakh maximum, 15 years, 5-year extensions)", url: "https://www.icici.bank.in/personal-banking/investments/ppf/public-provident-fund-faqs" },
    ],
  },
  "rd-calculator": {
    c: <RdCalc />,
    how: [
      "Each monthly instalment earns interest from the month it is paid until maturity, compounded quarterly: each instalment grows by (1 + r ÷ 4)^(4 × months left ÷ 12).",
      "Most banks and the post office compound RD interest quarterly, but the exact method and rounding vary, so your bank's maturity figure can differ slightly. RD interest is taxable at your slab rate.",
    ],
  },
  "retirement-calculator": {
    c: <RetirementCalc />,
    how: [
      "Your monthly expenses are grown at the inflation rate until retirement. The corpus is the amount that, earning the post-retirement return, can pay those expenses (still rising with inflation) every year until the age you plan for.",
      "Your existing savings are grown at the pre-retirement return. The monthly saving is the SIP-style amount that fills the remaining gap by retirement.",
      "Every rate here is an assumption you choose, not a forecast. Small changes in inflation or returns change the result a lot, so try a few values.",
    ],
  },
  "capital-gains-calculator": {
    c: <CapitalGainsCalc />,
    checked: "3 December 2026",
    how: [
      "Listed shares and equity mutual funds: long-term after 12 months, taxed at 12.5% on gains above ₹1.25 lakh a year; short-term gains at 20%.",
      "Land and buildings, gold and most other assets: long-term after 24 months, taxed at 12.5% without indexation; short-term gains at your slab rate.",
      "For land or buildings bought before 23 July 2024, resident individuals and HUFs pay the lower of 12.5% without indexation or 20% with indexation. Indexed cost = purchase cost × 384 (the cost inflation index for 2026-27) ÷ the index for the year of purchase.",
      "The result is before surcharge and the 4% cess, and does not include exemptions such as reinvesting in another house. Debt funds bought after 1 April 2023 are taxed at slab rates regardless of holding period and are not covered here.",
    ],
    sources: [
      { title: "Income Tax Department: Cost Inflation Index table (Notification 85/2026)", url: "https://www.incometaxindia.gov.in/w/cost-inflation-index" },
      { title: "Business Today: Selling a property, 12.5% vs 20% with indexation", url: "https://www.businesstoday.in/personal-finance/tax/story/selling-a-property-this-year-why-the-new-12-5-capital-gains-tax-may-not-always-reduce-your-tax-bill-544462-2026-07-22" },
      { title: "Business Standard: Budget 2026, LTCG tax rates unchanged for FY27", url: "https://www.business-standard.com/budget/news/budget-2026-ltcg-tax-rates-unchanged-for-fy27-fm-sitharaman-126020100424_1.html" },
      { title: "Aditya Birla Capital: Capital gains tax on gold", url: "https://www.adityabirlacapital.com/abc-of-money/capital-gains-tax-on-gold-in-india" },
    ],
  },
  "hra-calculator": {
    c: <HraCalc />,
    checked: "3 December 2026",
    how: [
      "The exempt part of HRA is the lowest of: the HRA you receive; rent paid minus 10% of salary; and 50% of salary in Mumbai, Delhi, Kolkata, Chennai, Bengaluru, Hyderabad, Pune or Ahmedabad (40% elsewhere). Salary here means basic pay plus dearness allowance.",
      "Bengaluru, Hyderabad, Pune and Ahmedabad moved to the 50% list from 1 April 2026 under the Income-tax Rules, 2026.",
      "HRA exemption is available only under the old tax regime.",
    ],
    sources: [
      { title: "Moneylife: New income-tax rules from 1 April, HRA exemption extended to 8 cities", url: "https://www.moneylife.in/article/new-income-tax-rules-from-1st-april-hra-exemption-extended-to-8-cities-fewer-forms-but-landlord-disclosure-now-mandatory/79998.html" },
      { title: "ClearTax: Section 14(10), HRA under the Income-tax Act 2025", url: "https://cleartax.in/s/section-14-10-income-tax-act-2025" },
    ],
  },
  "gratuity-calculator": {
    c: <GratuityCalc />,
    checked: "3 December 2026",
    how: [
      "Gratuity = last drawn monthly wages × 15 × years of service ÷ 26. A part-year of more than six months counts as a full year.",
      "Permanent employees qualify after 5 years of continuous service. Since 21 November 2025, fixed-term employees qualify after 1 year, on a pro-rata basis.",
      "The statutory maximum is ₹20 lakh, and up to ₹20 lakh is tax-free for private-sector employees. Employers may pay more under their own policy; the extra is taxable.",
    ],
    sources: [
      { title: "Aditya Birla Sun Life Insurance: How is gratuity calculated", url: "https://lifeinsurance.adityabirlacapital.com/articles/retirement-insurance/how-is-gratuity-calculated/" },
      { title: "Angel One: New labour codes, gratuity after one year for fixed-term employees", url: "https://www.angelone.in/news/personal-finance/new-labour-codes-2025-who-qualifies-for-gratuity-after-one-year-of-service" },
      { title: "People Matters: New gratuity rules, ₹20 lakh tax-free ceiling", url: "https://www.peoplematters.in/amp/news/economy-policy/indias-new-gratuity-rules-2025-what-employers-and-employees-should-know-47753" },
    ],
  },
  "gst-calculator": {
    c: <GstCalc />,
    checked: "3 December 2026",
    how: [
      "Adding GST: GST = price × rate ÷ 100. Taking GST out of a price that includes it: price before GST = price ÷ (1 + rate ÷ 100).",
      "Since 22 September 2025, the main GST rates are 5% and 18%, with a 40% rate for specified luxury and sin goods; some items are nil-rated or have special rates. Within a state, GST is split equally into CGST and SGST; between states, IGST applies.",
    ],
    sources: [
      { title: "Business Standard: GST Council adopts two-rate structure", url: "https://www.business-standard.com/economy/news/gst-council-adopts-two-rate-structure-with-exemptions-125090301624_1.html" },
      { title: "ClearTax: New GST rates (GST 2.0)", url: "https://cleartax.in/s/gst-rates" },
    ],
  },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return CALCULATORS.map((c) => ({ calc: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ calc: string }> }): Promise<Metadata> {
  const slug = (await params).calc;
  const c = CALCULATORS.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: `${c.name} (India)`, description: c.intro, alternates: { canonical: `/calculators/${c.slug}` } };
}

export default async function CalcPage({ params }: { params: Promise<{ calc: string }> }) {
  const slug = (await params).calc;
  const c = CALCULATORS.find((x) => x.slug === slug);
  const n = NOTES[slug];
  if (!c || !n) notFound();
  return (
    <div className="py-6">
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${CALC_TONE[slug]} p-8 text-white`}>
        <h1 className="headline text-4xl font-bold">{c.name}</h1>
        <p className="mt-2 text-white/90">{c.intro}</p>
        {(() => { const Icon = CALC_ICON[slug]; return Icon ? <Icon size={96} strokeWidth={1.2} className="absolute bottom-4 right-6 text-white/30" /> : null; })()}
      </div>
      <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line">{n.c}</div>
      <section className="prose-money mt-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line">
        <h2>How this is calculated</h2>
        {n.how.map((t, i) => <p key={i}>{t}</p>)}
      </section>
      {n.sources && (
        <section className="mt-6 max-w-3xl rounded-lg border-2 border-accent/60 bg-accent/5 p-5 text-sm">
          <h2 className="font-bold">Sources</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            {n.sources.map((x) => <li key={x.url}><a href={x.url} target="_blank" rel="noopener noreferrer" className="underline">{x.title}</a></li>)}
          </ol>
          {n.checked && <p className="mt-3 text-muted">Rules checked {n.checked}. Tax rules change; confirm with the Income Tax Department or a tax professional before you file.</p>}
        </section>
      )}
      <p className="mt-6 max-w-3xl text-xs text-muted">This calculator gives an estimate for education only. It is not tax, legal or investment advice.</p>
    </div>
  );
}
