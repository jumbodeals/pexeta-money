import type { Metadata } from "next";
import Link from "next/link";
import { EDITOR, SITE_NAME, SITE_PROMISE } from "@/lib/site";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <div className="prose-money mx-auto my-6 max-w-3xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-line">
      <h1 className="headline text-4xl font-bold">About {SITE_NAME}</h1>
      <p>{SITE_NAME} explains how everyday money products work in India: savings and deposits, loans, insurance, mutual funds, shares, bonds, gold and other investments. We cover what each product is, what it costs, how it is taxed and what the rules say, in plain English.</p>
      <p className="text-lg font-semibold text-ink">{SITE_PROMISE}</p>
      <h2>What we publish</h2>
      <ul>
        <li><strong>Topic explainers:</strong> when money is in the news, such as a fall in gold prices or a change in interest rates, we explain the subject behind it: what it is, what usually moves it, what the official sources say about the recent change, and how it works in India.</li>
        <li><strong>Guides to the basics:</strong> how each product works, what it costs, how it is taxed and what the rules say, with worked rupee examples.</li>
        <li><strong>Free calculators</strong> to work out the numbers for your own situation.</li>
      </ul>
      <p>Each explainer links to the guides and calculators behind it, so you can go from the headline to the basics.</p>
      <p>We are an education site. We do not sell financial products, take deposits or give personalised advice, and we do not tell readers what to buy or sell.</p>
      <h2>Who is behind it</h2>
      <p>{SITE_NAME} is published by Pexeta Analytics Solutions, Chennai. Every article is reviewed by our editor, <strong>{EDITOR.name}</strong> ({EDITOR.credentials}). {EDITOR.bio}</p>
      <h2>How we work</h2>
      <p>Each article states only facts we can source, and lists those sources at the end. Read our <Link href="/editorial-policy">editorial policy</Link> for how articles are written, checked and corrected.</p>
    </div>
  );
}
