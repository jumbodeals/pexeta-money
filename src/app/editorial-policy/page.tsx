import type { Metadata } from "next";
import Link from "next/link";
import { EDITOR } from "@/lib/site";

export const metadata: Metadata = { title: "Editorial Policy", alternates: { canonical: "/editorial-policy" } };

export default function EditorialPolicy() {
  return (
    <div className="prose-money mx-auto my-6 max-w-3xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-line">
      <h1 className="headline text-4xl font-bold">Editorial policy</h1>
      <h2>Sources first</h2>
      <p>We state only facts we can trace to a source: regulators and government departments (RBI, SEBI, IRDAI, the Income Tax Department, AMFI), the product provider's own documents, and established publications. Every article ends with a Sources section listing them.</p>
      <h2>Education, not advice</h2>
      <p>We explain how products work and how they compare on features, costs and tax. We do not recommend specific funds, shares, tokens or platforms, give price targets or predict returns. For crypto, futures and options, peer-to-peer lending and startup investing, we publish explainers only.</p>
      <h2>Review</h2>
      <p>Every article is reviewed by our editor, {EDITOR.name} ({EDITOR.credentials}), before publishing, and the date of the last update is shown at the top.</p>
      <h2>Corrections</h2>
      <p>Rules and rates change. If you spot an error or an outdated figure, write to us through the <Link href="/contact">contact page</Link>; we check it against the source and correct the article.</p>
      <h2>Advertising</h2>
      <p>The site may show ads. Advertisers have no say in what we write, and ads are kept separate from article content.</p>
    </div>
  );
}
