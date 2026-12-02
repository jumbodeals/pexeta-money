import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <div className="prose-money mx-auto max-w-3xl py-10">
      <h1 className="text-3xl font-extrabold">Contact us</h1>
      <p>For corrections, feedback or questions about an article, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      <p>Publisher: Pexeta Analytics Solutions, Chennai, Tamil Nadu, India.</p>
      <p>We cannot give personal investment, tax or legal advice by email.</p>
    </div>
  );
}
