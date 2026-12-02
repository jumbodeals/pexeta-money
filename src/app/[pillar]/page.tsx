import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PILLARS, pillarBySlug, topicsInPillar } from "@/lib/topics";
import { articlesInTopic } from "@/lib/articles";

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
    <div className="py-10">
      <h1 className="text-3xl font-extrabold">{p.name}</h1>
      <p className="mt-3 max-w-2xl text-muted">{p.intro}</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {topicsInPillar(p.slug).map((t) => {
          const list = articlesInTopic(t.slug);
          return (
            <div key={t.slug} className="rounded-xl border border-line p-5">
              <Link href={`/topics/${t.slug}`} className="text-lg font-bold hover:text-brand">{t.name}</Link>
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
