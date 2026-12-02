import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Disclaimer", alternates: { canonical: "/disclaimer" } };

export default function Disclaimer() {
  return (
    <div className="prose-money mx-auto my-6 max-w-3xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-line">
      <h1 className="headline text-4xl font-bold">Disclaimer</h1>
      <p>{SITE_NAME} publishes general information for education only. It is not investment advice, research, tax advice or legal advice, and it is not an offer or a recommendation to buy, sell or hold any security, fund, insurance policy, loan or other product.</p>
      <p>{SITE_NAME} and its publisher, Pexeta Analytics Solutions, are not registered with SEBI as an investment adviser or research analyst. Before making a financial decision, consult a SEBI-registered investment adviser, a chartered accountant or another qualified professional.</p>
      <p>Investments in securities markets are subject to market risks. Past performance does not indicate future returns. Calculator results are estimates based on the figures you enter and standard formulas; actual amounts from lenders, banks and fund houses may differ.</p>
      <p>We take care to keep articles accurate and up to date, but rules, rates and taxes change. Check the latest figures with the official source linked in each article.</p>
    </div>
  );
}
