import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BadgeCheck, GraduationCap, Briefcase } from "lucide-react";
import { ARTICLES } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import { AUTHOR_URL, EDITOR, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ slug: EDITOR.slug }];
}

export const metadata: Metadata = {
  title: `${EDITOR.name}, Editor`,
  description: `${EDITOR.name} writes and reviews the guides on ${SITE_NAME}. ${EDITOR.credentials}.`,
  alternates: { canonical: AUTHOR_URL },
};

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  if ((await params).slug !== EDITOR.slug) notFound();
  const list = [...ARTICLES].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: EDITOR.name, image: `${SITE_URL}${EDITOR.photo}`, url: `${SITE_URL}${AUTHOR_URL}`, jobTitle: "Editor",
    worksFor: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    alumniOf: EDITOR.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.where })),
    ...(EDITOR.sameAs.length ? { sameAs: EDITOR.sameAs } : {}),
  };
  return (
    <div className="py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="flex flex-col gap-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:flex-row sm:items-center sm:p-8">
        <Image src={EDITOR.photo} alt={EDITOR.name} width={144} height={144} priority className="h-32 w-32 shrink-0 rounded-full object-cover ring-4 ring-emerald-100 sm:h-36 sm:w-36" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">Editor</p>
          <h1 className="headline mt-1 text-4xl font-bold">{EDITOR.name}</h1>
          <p className="mt-2 text-muted">{EDITOR.credentials}</p>
          {EDITOR.sameAs.length > 0 && (
            <p className="mt-2 flex gap-3 text-sm">{EDITOR.sameAs.map((u) => <a key={u} href={u} target="_blank" rel="noopener noreferrer me" className="font-semibold text-brand underline">{u.includes("linkedin.com") ? "LinkedIn profile" : new URL(u).hostname.replace("www.", "")}</a>)}</p>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <section className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-line md:col-span-2">
          <h2 className="font-bold">About</h2>
          <p className="mt-2 leading-relaxed">{EDITOR.bio}</p>
          <p className="mt-3 leading-relaxed">Every guide on {SITE_NAME} is written or reviewed by {EDITOR.name.split(" ")[0]}, checked against official sources such as RBI, SEBI, IRDAI and the Income Tax Department, and lists those sources at the end. Guides explain how products and rules work; they do not recommend specific products. <Link href="/editorial-policy" className="font-semibold text-brand underline">How we write and check articles</Link>.</p>
        </section>
        <section className="space-y-4">
          <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-line">
            <h2 className="flex items-center gap-2 font-bold"><GraduationCap size={18} className="text-brand" /> Education</h2>
            <ul className="mt-2 space-y-2 text-sm">{EDITOR.education.map((e) => <li key={e.what}><strong>{e.what}</strong><br /><span className="text-muted">{e.where}</span></li>)}</ul>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-line">
            <h2 className="flex items-center gap-2 font-bold"><Briefcase size={18} className="text-brand" /> Roles</h2>
            <ul className="mt-2 space-y-1 text-sm">{EDITOR.roles.map((r) => <li key={r} className="flex gap-2"><BadgeCheck size={16} className="mt-0.5 shrink-0 text-brand" />{r}</li>)}</ul>
          </div>
        </section>
      </div>

      <h2 className="mt-10 border-b-2 border-navy pb-1 text-sm font-extrabold uppercase tracking-wider">Guides by {EDITOR.name} ({list.length})</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
    </div>
  );
}
