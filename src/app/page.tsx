import Link from "next/link";
import { PILLARS, topicsInPillar } from "@/lib/topics";
import { CALCULATORS } from "@/lib/calculators";
import { latestArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import { EDITOR, SITE_TAGLINE } from "@/lib/site";

export default function Home() {
  const latest = latestArticles(6);
  return (
    <>
      <section className="py-12">
        <h1 className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl">{SITE_TAGLINE}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          How savings, loans, insurance, mutual funds, shares, gold and other money products work in India, what they cost and how they are taxed. Every article lists its sources and is reviewed by {EDITOR.name}, {EDITOR.credentials.split(" · ")[0]}.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {PILLARS.map((p) => (
          <div key={p.slug} className="rounded-xl border border-line p-5">
            <Link href={`/${p.slug}`} className="text-lg font-bold hover:text-brand">{p.name}</Link>
            <p className="mt-2 text-sm text-muted">{p.intro}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {topicsInPillar(p.slug).map((t) => (
                <li key={t.slug}><Link href={`/topics/${t.slug}`} className="text-brand hover:underline">{t.name}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold">Free calculators</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CALCULATORS.map((c) => (
            <Link key={c.slug} href={`/calculators/${c.slug}`} className="rounded-lg border border-line p-4 hover:border-brand">
              <p className="font-semibold">{c.name}</p>
              <p className="mt-1 text-sm text-muted">{c.intro}</p>
            </Link>
          ))}
        </div>
      </section>

      {latest.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold">Latest guides</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((a) => <ArticleCard key={a.slug} a={a} />)}
          </div>
        </section>
      )}
    </>
  );
}
