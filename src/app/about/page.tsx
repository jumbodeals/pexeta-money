import type { Metadata } from "next";
import Link from "next/link";
import { EDITOR, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <div className="prose-money mx-auto max-w-3xl py-10">
      <h1 className="text-3xl font-extrabold">About {SITE_NAME}</h1>
      <p>{SITE_NAME} explains how everyday money products work in India: savings and deposits, loans, insurance, mutual funds, shares, bonds, gold and other investments. We cover what each product is, what it costs, how it is taxed and what the rules say, in plain English.</p>
      <p>We are an education site. We do not sell financial products, take deposits or give personalised advice, and we do not tell readers what to buy or sell.</p>
      <h2>Who is behind it</h2>
      <p>{SITE_NAME} is published by Pexeta Analytics Solutions, Chennai. Every article is reviewed by our editor, <strong>{EDITOR.name}</strong> ({EDITOR.credentials}). {EDITOR.bio}</p>
      <h2>How we work</h2>
      <p>Each article states only facts we can source, and lists those sources at the end. Read our <Link href="/editorial-policy">editorial policy</Link> for how articles are written, checked and corrected.</p>
    </div>
  );
}
