import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, articleBySlug, articlesInTopic } from "@/lib/articles";
import { pillarBySlug, topicBySlug } from "@/lib/topics";
import ArticleBody from "@/components/ArticleBody";
import EditorBox from "@/components/EditorBox";
import { DISCLAIMER_SHORT, EDITOR, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = articleBySlug((await params).slug);
  if (!a) return {};
  return {
    title: { absolute: a.titleTag },
    description: a.metaDescription,
    alternates: { canonical: `/learn/${a.slug}` },
    openGraph: { title: a.title, description: a.metaDescription, type: "article" },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();
  const topic = topicBySlug(a.topic)!;
  const pillar = pillarBySlug(topic.pillar)!;
  const related = articlesInTopic(a.topic).filter((x) => x.slug !== a.slug).slice(0, 3);
  const faq = a.body.find((b) => b.kind === "faq");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.metaDescription,
      datePublished: a.datePublished,
      dateModified: a.dateModified,
      author: { "@type": "Person", name: EDITOR.name },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}/learn/${a.slug}`,
    },
    ...(faq && faq.kind === "faq"
      ? [{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }]
      : []),
  ];
  return (
    <article className="mx-auto max-w-3xl py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-sm">
        <Link href={`/${pillar.slug}`} className="text-brand">{pillar.name}</Link> ›{" "}
        <Link href={`/topics/${topic.slug}`} className="text-brand">{topic.name}</Link>
      </p>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight">{a.title}</h1>
      <p className="mt-2 text-sm text-muted">{a.readMinutes} min read</p>
      <EditorBox date={a.dateModified} />
      <ArticleBody blocks={a.body} />
      <p className="mt-8 rounded-lg bg-paper p-4 text-sm text-muted">{DISCLAIMER_SHORT}</p>
      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="text-lg font-bold">More on {topic.name}</h2>
          <ul className="mt-2 space-y-1">
            {related.map((r) => <li key={r.slug}><Link href={`/learn/${r.slug}`} className="text-brand hover:underline">{r.title}</Link></li>)}
          </ul>
        </div>
      )}
    </article>
  );
}
