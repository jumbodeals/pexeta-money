import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <div className="prose-money mx-auto my-6 max-w-3xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-line">
      <h1 className="headline text-4xl font-bold">Privacy policy</h1>
      <p>This policy explains what information {SITE_NAME} collects and how it is used.</p>
      <h2>What we collect</h2>
      <p>You can read every article and use every calculator without an account. Calculator inputs stay in your browser and are not sent to us. If you email us, we receive your email address and message.</p>
      <h2>Analytics and advertising</h2>
      <p>We use Google Analytics to understand how the site is used, and Google AdSense to show ads. Google and its partners may use cookies to measure visits and to show ads based on your visits to this and other websites. You can manage personalised ads in <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Google&rsquo;s My Ad Center</a>, and read <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from sites that use its services</a>.</p>
      <p>We also use Microsoft Clarity to see how visitors use our pages, through heatmaps and session recordings, so we can improve the site. Clarity uses cookies and similar technology and masks sensitive content by default. Read <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer">Microsoft&rsquo;s privacy statement</a>.</p>
      <h2>Contact</h2>
      <p>For privacy questions, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </div>
  );
}
