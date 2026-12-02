import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PILLARS, pillarBySlug, topicsInPillar } from "@/lib/topics";
import { articlesInTopic } from "@/lib/articles";
import { PILLAR_TONE, TOPIC_ICON } from "@/lib/theme";

export const dynamicParams = false;
export function generateStaticParams() {
  return PILLARS.map((p) => ({ pillar: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pillar: string }> }): Promise<Metadata> {
  const p = pillarBySlug((await params).pillar);
  if (!p) return {};
  return { title: `${p.name} Guides`, description: p.intro, alternates: { canonical: `/${p.slug}` } };
}

export default async function PillarPage({ params }: { params: Promise<{ pillar: string }> }) {
  const p = pillarBySlug((await params).pillar);
  if (!p) notFound();
  return (
    <div className="py-6">
      <div className={`rounded-2xl bg-gradient-to-r ${PILLAR_TONE[p.slug].grad} p-8 text-white`}>
        <h1 className="headline text-4xl font-bold">{p.name}</h1>
        <p className="mt-3 max-w-2xl text-white/90">{p.intro}</p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {topicsInPillar(p.slug).map((t) => {
          const list = articlesInTopic(t.slug);
          const Icon = TOPIC_ICON[t.slug];
          return (
            <div key={t.slug} className={`rounded-xl border-t-4 ${PILLAR_TONE[p.slug].border} bg-white p-5 shadow-sm`}>
              <Link href={`/topics/${t.slug}`} className="flex items-center gap-2 text-lg font-bold hover:text-brand">{Icon && <Icon size={22} className={PILLAR_TONE[p.slug].text} />}{t.name}</Link>
              <p className="mt-1 text-sm text-muted">{t.intro}</p>
              <ul className="mt-3 space-y-1 text-sm">
                {list.slice(0, 5).map((a) => (
                  <li key={a.slug}><Link href={`/learn/${a.slug}`} className="text-brand hover:underline">{a.title}</Link></li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
