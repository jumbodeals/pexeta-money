import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TOPICS, pillarBySlug, topicBySlug } from "@/lib/topics";
import { articlesInTopic } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import { PILLAR_TONE, TOPIC_ICON } from "@/lib/theme";
import { altFactsFor } from "@/lib/alternatives";
import { AltFactsPanel } from "@/components/AltFacts";

export const dynamicParams = false;
export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const t = topicBySlug((await params).topic);
  if (!t) return {};
  const hasArticles = articlesInTopic(t.slug).length > 0 || !!altFactsFor(t.slug);
  return {
    title: `${t.name}: Guides`,
    description: t.intro,
    alternates: { canonical: `/topics/${t.slug}` },
    robots: hasArticles ? undefined : { index: false, follow: true },
  };
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const t = topicBySlug((await params).topic);
  if (!t) notFound();
  const pillar = pillarBySlug(t.pillar)!;
  const list = articlesInTopic(t.slug);
  return (
    <div className="py-6">
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${PILLAR_TONE[pillar.slug].grad} p-8 text-white`}>
        <p className="text-sm"><Link href={`/${pillar.slug}`} className="font-semibold text-white/90 hover:underline">{pillar.name}</Link></p>
        <h1 className="headline mt-1 text-4xl font-bold">{t.name}</h1>
        <p className="mt-3 max-w-2xl text-white/90">{t.intro}</p>
        {(() => { const Icon = TOPIC_ICON[t.slug]; return Icon ? <Icon size={96} strokeWidth={1.2} className="absolute bottom-4 right-6 text-white/30" /> : null; })()}
      </div>
      {t.explainerOnly && (
        <p className="mt-4 max-w-2xl rounded-lg bg-paper p-3 text-sm text-muted">
          We explain how these products work, their risks, tax and regulation. We do not recommend platforms, tokens or trades.
        </p>
      )}
      {(() => { const f = altFactsFor(t.slug); return f ? <AltFactsPanel f={f} /> : null; })()}
      {list.length ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      ) : (
        <p className="mt-8 text-muted">In-depth guides for this topic are being written.</p>
      )}
    </div>
  );
}
