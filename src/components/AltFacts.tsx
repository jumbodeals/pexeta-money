// Reference panels for the Alternatives pillar: an at-a-glance table and per-topic quick facts.
import Link from "next/link";
import { AlertTriangle, Landmark, Receipt, Scale } from "lucide-react";
import { ALT_FACTS, type AltFacts as Facts } from "@/lib/alternatives";
import { topicBySlug } from "@/lib/topics";
import { TOPIC_ICON } from "@/lib/theme";
import Inline from "./Inline";

export const ALT_UPDATED = "3 December 2026";

export function AltGlanceTable() {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-line">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-navy text-white">
          <tr>
            <th className="px-4 py-3 font-semibold">Asset</th>
            <th className="px-4 py-3 font-semibold">Ways to invest in India</th>
            <th className="px-4 py-3 font-semibold">Regulator</th>
            <th className="px-4 py-3 font-semibold">Tax on gains (2026-27)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {ALT_FACTS.map((f) => {
            const t = topicBySlug(f.topic)!;
            const Icon = TOPIC_ICON[f.topic];
            return (
              <tr key={f.topic} className="align-top odd:bg-amber-50/40">
                <td className="px-4 py-3 font-semibold">
                  <Link href={`/topics/${f.topic}`} className="flex items-center gap-2 hover:underline">
                    {Icon && <Icon size={18} className="shrink-0 text-amber-600" />}{t.name}
                  </Link>
                </td>
                <td className="px-4 py-3">{f.glance.ways}</td>
                <td className="px-4 py-3">{f.glance.regulator}</td>
                <td className="px-4 py-3">{f.glance.tax}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Block({ icon: I, title, items }: { icon: typeof Scale; title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-line">
      <h3 className="flex items-center gap-2 font-bold"><I size={18} className="text-amber-600" /> {title}</h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
        {items.map((x, i) => <li key={i}><Inline text={x} /></li>)}
      </ul>
    </div>
  );
}

export function AltFactsPanel({ f }: { f: Facts }) {
  return (
    <section className="mt-8">
      <h2 className="border-b-2 border-navy pb-1 text-sm font-extrabold uppercase tracking-wider">Quick facts</h2>
      <p className="mt-3 max-w-3xl text-[15px]">{f.what}</p>

      <div className="mt-4 overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-line">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-navy text-white">
            <tr><th className="px-4 py-2.5 font-semibold">Way to invest</th><th className="px-4 py-2.5 font-semibold">Regulated by</th><th className="px-4 py-2.5 font-semibold">Note</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {f.ways.map((w) => (
              <tr key={w.name} className="align-top"><td className="px-4 py-2.5 font-medium">{w.name}</td><td className="px-4 py-2.5">{w.regulator}</td><td className="px-4 py-2.5 text-muted">{w.note ?? ""}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <Block icon={Receipt} title="How it is taxed" items={f.tax} />
        <Block icon={Landmark} title="Rules to know" items={f.rules} />
        <Block icon={AlertTriangle} title="Risks" items={f.risks} />
      </div>

      <section className="mt-6 rounded-lg border-2 border-accent/60 bg-accent/5 p-5 text-sm">
        <h3 className="font-bold">Sources</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          {f.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.title}</a></li>)}
        </ol>
        <p className="mt-3 text-muted">Facts checked {ALT_UPDATED}. Rules and tax change; confirm with the regulator's or tax department's site before acting.</p>
      </section>
    </section>
  );
}
