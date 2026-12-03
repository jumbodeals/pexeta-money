import type { Metadata } from "next";
import Link from "next/link";
import { CALCULATORS } from "@/lib/calculators";
import { CALC_ICON, CALC_TONE } from "@/lib/theme";

export const metadata: Metadata = {
  title: "Free Money Calculators",
  description: "Free calculators for India: income tax (new vs old regime), EMI, SIP, FD, PPF, RD, retirement, capital gains, HRA, gratuity, GST and home loan eligibility.",
  alternates: { canonical: "/calculators" },
};

export default function CalculatorsPage() {
  return (
    <div className="py-6">
      <h1 className="headline text-4xl font-bold">Free calculators</h1>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {CALCULATORS.map((c) => {
          const Icon = CALC_ICON[c.slug];
          return (
            <Link key={c.slug} href={`/calculators/${c.slug}`} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line hover:shadow-md">
              <div className={`flex h-24 items-center justify-between bg-gradient-to-r ${CALC_TONE[c.slug]} px-6 text-white`}>
                <p className="text-xl font-bold">{c.name}</p>
                {Icon && <Icon size={40} strokeWidth={1.5} />}
              </div>
              <p className="p-5 text-sm text-muted">{c.intro}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
