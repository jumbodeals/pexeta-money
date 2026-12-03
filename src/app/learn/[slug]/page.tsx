import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, articleBySlug, articlesInTopic } from "@/lib/articles";
import { pillarBySlug, topicBySlug } from "@/lib/topics";
import ArticleBody from "@/components/ArticleBody";
import EditorBox from "@/components/EditorBox";
import { AUTHOR_URL, DISCLAIMER_SHORT, EDITOR, SITE_NAME, SITE_URL } from "@/lib/site";
import Toc from "@/components/Toc";
import Share from "@/components/Share";
import ArticleCard from "@/components/ArticleCard";
import { topicsInPillar } from "@/lib/topics";
import { latestArticles } from "@/lib/articles";
import { Cover, TopicArt, TopicTag } from "@/components/ArticleCard";
import CalcList from "@/components/CalcList";
import { PILLAR_TONE } from "@/lib/theme";
import { Clock } from "lucide-react";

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
  // Read next: same topic first, then same pillar, then the latest guides.
  const pillarTopics = topicsInPillar(pillar.slug).map((t) => t.slug);
  const readNext = [
    ...related,
    ...ARTICLES.filter((x) => x.slug !== a.slug && x.topic !== a.topic && pillarTopics.includes(x.topic)),
    ...latestArticles(20).filter((x) => x.slug !== a.slug && !pillarTopics.includes(x.topic)),
  ].filter((x, i, arr) => arr.findIndex((y) => y.slug === x.slug) === i).slice(0, 3);
  const url = `${SITE_URL}/learn/${a.slug}`;
  const faq = a.body.find((b) => b.kind === "faq");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.metaDescription,
      datePublished: a.datePublished,
      dateModified: a.dateModified,
      author: { "@type": "Person", name: EDITOR.name, url: `${SITE_URL}${AUTHOR_URL}` },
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
  const tone = PILLAR_TONE[pillar.slug];
  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-12">
      <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line sm:p-8 lg:col-span-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <p className="text-sm">
          <Link href={`/${pillar.slug}`} className={`font-semibold ${tone.text}`}>{pillar.name}</Link>
          <span className="text-muted"> › </span>
          <Link href={`/topics/${topic.slug}`} className={`font-semibold ${tone.text}`}>{topic.name}</Link>
        </p>
        <div className="mt-3"><TopicTag topic={a.topic} /></div>
        <h1 className="headline mt-2 text-3xl font-bold leading-tight sm:text-4xl">{a.title}</h1>
        <p className="mt-3 text-lg text-muted">{a.excerpt}</p>
        <p className="mt-3 flex items-center gap-1 text-sm text-muted"><Clock size={14} /> {a.readMinutes} min read</p>
        {a.image ? (
          <figure className="mt-5">
            <Cover a={a} className="h-56 sm:h-80" sizes="(min-width: 1024px) 720px, 100vw" priority />
            <figcaption className="mt-1 text-right text-xs text-muted">
              Photo: <a href={a.image.creditUrl} target="_blank" rel="noopener nofollow" className="underline">{a.image.credit} / Unsplash</a>
            </figcaption>
          </figure>
        ) : (
          <TopicArt topic={a.topic} className="mt-5 h-44" />
        )}
        <EditorBox date={a.dateModified} />
        <Share url={url} title={a.title} />
        <Toc blocks={a.body} />
        <ArticleBody blocks={a.body} />
        <div className="mt-8 border-t border-line pt-5"><Share url={url} title={a.title} /></div>
        <p className="mt-8 rounded-lg bg-paper p-4 text-sm text-muted">{DISCLAIMER_SHORT}</p>
        {readNext.length > 0 && (
          <section className="mt-10">
            <h2 className="border-b-2 border-navy pb-1 text-sm font-extrabold uppercase tracking-wider">Read next</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{readNext.map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
          </section>
        )}
      </article>

      <aside className="space-y-6 lg:col-span-4">
        <div className="sticky top-4 space-y-6">
          <div>
            <h2 className="border-b-2 border-navy pb-1 text-sm font-extrabold uppercase tracking-wider">Calculators</h2>
            <div className="mt-3"><CalcList compact limit={6} /></div>
          </div>
          {related.length > 0 && (
            <div>
              <h2 className="border-b-2 border-navy pb-1 text-sm font-extrabold uppercase tracking-wider">More on {topic.name}</h2>
              <ul className="mt-2 divide-y divide-line">
                {related.map((r) => <li key={r.slug} className="py-2"><Link href={`/learn/${r.slug}`} className="font-semibold hover:underline">{r.title}</Link></li>)}
              </ul>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
