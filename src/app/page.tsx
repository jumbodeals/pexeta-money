import Link from "next/link";
import { ArrowRight, BadgeCheck, FileText, Scale } from "lucide-react";
import { PILLARS, topicsInPillar } from "@/lib/topics";
import { ARTICLES, articlesInTopic, latestArticles } from "@/lib/articles";
import ArticleCard, { Cover, TopicTag } from "@/components/ArticleCard";
import CalcList from "@/components/CalcList";
import { EDITOR, SITE_TAGLINE, SITE_PROMISE } from "@/lib/site";
import { PILLAR_TONE, TOPIC_ICON } from "@/lib/theme";

export default function Home() {
  const latest = latestArticles(7);
  const lead = latest[0];
  const focus = latest.slice(1, 6);
  return (
    <>
      {/* Top story grid */}
      <section className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {lead ? (
            <Link href={`/learn/${lead.slug}`} className="group block">
              <Cover a={lead} className="h-64" sizes="(min-width: 1024px) 40vw, 100vw" priority />
              <div className="mt-3"><TopicTag topic={lead.topic} /></div>
              <h1 className="headline mt-2 text-3xl font-bold leading-tight group-hover:underline decoration-2 underline-offset-4">{lead.title}</h1>
              <p className="mt-2 text-muted">{lead.excerpt}</p>
            </Link>
          ) : (
            <h1 className="headline text-3xl font-bold">{SITE_TAGLINE}</h1>
          )}
        </div>

        <div className="lg:col-span-4">
          <h2 className="border-b-2 border-navy pb-1 text-sm font-extrabold uppercase tracking-wider">In focus</h2>
          <ul className="mt-2 divide-y divide-line">
            {focus.map((a) => (
              <li key={a.slug} className="py-3">
                <Link href={`/learn/${a.slug}`} className="group flex gap-3">
                  <Cover a={a} className="h-20 w-28 shrink-0" sizes="112px" />
                  <span>
                    <TopicTag topic={a.topic} />
                    <span className="mt-1 block font-semibold leading-snug group-hover:underline">{a.title}</span>
                  </span>
                </Link>
              </li>
            ))}
            {focus.length === 0 && <li className="py-3 text-sm text-muted">More guides are on the way.</li>}
          </ul>
        </div>

        <aside className="lg:col-span-3">
          <h2 className="border-b-2 border-navy pb-1 text-sm font-extrabold uppercase tracking-wider">Calculators</h2>
          <div className="mt-3"><CalcList compact limit={6} /></div>
        </aside>
      </section>

      {/* Promise */}
      <section className="mt-10 rounded-2xl bg-navy px-6 py-6 text-white sm:px-8">
        <p className="headline text-2xl font-bold leading-snug sm:text-3xl">{SITE_PROMISE}</p>
        <p className="mt-2 max-w-3xl text-slate-300">When money makes the news, we explain the subject behind it: what it is, what moves it and how it works in India. Our guides cover the basics, and our calculators let you work out the numbers for yourself.</p>
      </section>

      {/* Trust strip */}
      <section className="mt-10 grid gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line sm:grid-cols-3">
        {[
          { I: FileText, t: "Sources on every page", d: "RBI, SEBI, Income Tax Department and other official sources, listed at the end of each guide." },
          { I: BadgeCheck, t: "Written by a finance professional", d: `Guides are written by ${EDITOR.name}, MBA (Finance), IIT Madras.` },
          { I: Scale, t: "Education, not advice", d: "We explain how products work. We don't sell them or tell you what to buy." },
        ].map(({ I, t, d }) => (
          <div key={t} className="flex gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-50 text-brand"><I size={20} /></span>
            <div><p className="font-semibold">{t}</p><p className="text-sm text-muted">{d}</p></div>
          </div>
        ))}
      </section>

      {/* Pillars */}
      {PILLARS.map((p) => {
        const tone = PILLAR_TONE[p.slug];
        const inPillar = ARTICLES.filter((a) => topicsInPillar(p.slug).some((t) => t.slug === a.topic)).slice(0, 3);
        return (
          <section key={p.slug} className="mt-12">
            <div className={`flex items-center justify-between rounded-t-xl bg-gradient-to-r ${tone.grad} px-5 py-3 text-white`}>
              <h2 className="text-xl font-extrabold">{p.name}</h2>
              <Link href={`/${p.slug}`} className="flex items-center gap-1 text-sm font-semibold hover:underline">All {p.name.toLowerCase()} <ArrowRight size={14} /></Link>
            </div>
            <div className="rounded-b-xl bg-white p-5 shadow-sm ring-1 ring-line">
              <p className="text-sm text-muted">{p.intro}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {topicsInPillar(p.slug).map((t) => {
                  const Icon = TOPIC_ICON[t.slug];
                  const n = articlesInTopic(t.slug).length;
                  return (
                    <Link key={t.slug} href={`/topics/${t.slug}`} className={`rounded-lg ${tone.soft} p-3 text-center hover:ring-2 hover:ring-offset-1`}>
                      {Icon && <Icon className={`mx-auto ${tone.text}`} size={26} />}
                      <span className="mt-1 block text-sm font-semibold">{t.name}</span>
                      <span className="block text-[11px] text-muted">{n ? `${n} guide${n > 1 ? "s" : ""}` : "Coming soon"}</span>
                    </Link>
                  );
                })}
              </div>
              {inPillar.length > 0 && (
                <div className="mt-5 grid gap-4 md:grid-cols-3">{inPillar.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
