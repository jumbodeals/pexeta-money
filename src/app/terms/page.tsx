import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <div className="prose-money mx-auto my-6 max-w-3xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-line">
      <h1 className="headline text-4xl font-bold">Terms of use</h1>
      <p>By using {SITE_NAME} you agree to these terms.</p>
      <ul>
        <li>The content is for general education only; see our <Link href="/disclaimer">disclaimer</Link>.</li>
        <li>You may read, print and share links to our articles for personal, non-commercial use. Do not republish articles in full without written permission.</li>
        <li>Calculators give estimates; we are not responsible for decisions made using them.</li>
        <li>Links to other websites are provided for reference; we do not control their content.</li>
        <li>These terms are governed by the laws of India, with courts in Chennai having jurisdiction.</li>
      </ul>
    </div>
  );
}
