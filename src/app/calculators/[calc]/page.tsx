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
