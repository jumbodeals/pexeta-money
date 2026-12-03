import type { Metadata } from "next";
import Link from "next/link";
import { GLOSSARY, glossaryLetters } from "@/lib/glossary";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Money Glossary: Personal Finance Terms Explained (A–Z)",
  description: "Plain-language meanings of money terms used in India, from CIBIL score and NAV to LTCG, indexation, FOIR and XIRR, with links to guides and calculators.",
  alternates: { canonical: "/glossary" },
};

export default function GlossaryPage() {
  const terms = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
  const letters = glossaryLetters();
  const jsonLd = {
    "@context": "https://schema.org", "@type": "DefinedTermSet", name: "Pexeta Money glossary", url: `${SITE_URL}/glossary`,
    hasDefinedTerm: terms.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.def, url: `${SITE_URL}/glossary#${t.slug}` })),
  };
  return (
    <div className="py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="rounded-2xl bg-gradient-to-r from-navy to-slate-700 p-8 text-white">
        <h1 className="headline text-4xl font-bold">Money glossary</h1>
        <p className="mt-2 max-w-2xl text-white/85">Short, plain meanings of the money words you'll meet in India, with links to the guide or calculator that goes deeper.</p>
      </div>
      <nav className="sticky top-0 z-10 mt-4 flex flex-wrap gap-1 rounded-xl bg-white p-2 shadow-sm ring-1 ring-line">
        {letters.map((l) => <a key={l} href={`#letter-${l}`} className="grid h-8 w-8 place-items-center rounded-md text-sm font-bold hover:bg-brand hover:text-white">{l}</a>)}
      </nav>
      {letters.map((l) => (
        <section key={l} id={`letter-${l}`} className="mt-8 scroll-mt-20">
          <h2 className="border-b-2 border-navy pb-1 text-2xl font-extrabold">{l}</h2>
          <dl className="mt-3 grid gap-3 md:grid-cols-2">
            {terms.filter((t) => t.term[0].toUpperCase() === l).map((t) => (
              <div key={t.slug} id={t.slug} className="scroll-mt-20 rounded-xl bg-white p-4 shadow-sm ring-1 ring-line">
                <dt className="font-bold">{t.term}</dt>
                <dd className="mt-1 text-sm leading-relaxed">{t.def}</dd>
                {t.link && <dd className="mt-2 text-sm"><Link href={t.link.href} className="font-semibold text-brand hover:underline">{t.link.label} →</Link></dd>}
              </div>
            ))}
          </dl>
        </section>
      ))}
      <p className="mt-8 text-xs text-muted">Definitions are for education. Figures such as rates and limits are those in force on 3 December 2026; see the linked guides for sources.</p>
    </div>
  );
}
