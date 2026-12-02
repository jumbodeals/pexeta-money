import type { Metadata } from "next";
import Link from "next/link";
import { CALCULATORS } from "@/lib/calculators";

export const metadata: Metadata = {
  title: "Free Money Calculators",
  description: "Free EMI, SIP, FD and home loan eligibility calculators for India.",
  alternates: { canonical: "/calculators" },
};

export default function CalculatorsPage() {
  return (
    <div className="py-10">
      <h1 className="text-3xl font-extrabold">Free calculators</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {CALCULATORS.map((c) => (
          <Link key={c.slug} href={`/calculators/${c.slug}`} className="rounded-lg border border-line p-5 hover:border-brand">
            <p className="text-lg font-semibold">{c.name}</p>
            <p className="mt-1 text-sm text-muted">{c.intro}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
