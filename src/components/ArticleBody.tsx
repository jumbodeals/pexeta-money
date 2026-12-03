import Link from "next/link";
import type { Block } from "@/lib/articles/types";
import Inline from "./Inline";
import { slugify } from "@/lib/slugify";

export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-money">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "p": return <p key={i}><Inline text={b.text} /></p>;
          case "h2": return <h2 key={i} id={slugify(b.text)} className="scroll-mt-6">{b.text}</h2>;
          case "h3": return <h3 key={i}>{b.text}</h3>;
          case "quote":
            return <div key={i} className="my-6 rounded-xl border-l-4 border-accent bg-amber-50 p-5 text-[1.02rem]"><Inline text={b.text} /></div>;
          case "ul": return <ul key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>;
          case "ol": return <ol key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ol>;
          case "table":
            return (
              <div key={i} className="overflow-x-auto">
                <table>
                  <thead><tr>{b.headers.map((h, j) => <th key={j}>{h}</th>)}</tr></thead>
                  <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}><Inline text={c} /></td>)}</tr>)}</tbody>
                </table>
              </div>
            );
          case "formula":
            return (
              <div key={i} className="my-6 rounded-xl bg-navy p-5 text-white">
                <p className="font-mono text-base sm:text-lg">{b.text}</p>
                {b.note && <p className="mt-2 text-sm text-slate-300"><Inline text={b.note} /></p>}
              </div>
            );
          case "calc":
            return (
              <p key={i} className="my-6">
                <Link href={`/calculators/${b.calc}`} className="inline-block rounded-full bg-accent px-5 py-2.5 font-semibold text-navy no-underline hover:brightness-95" style={{ textDecoration: "none" }}>{b.text} →</Link>
              </p>
            );
          case "faq":
            return (
              <div key={i}>
                <h2 id="faq" className="scroll-mt-6">Frequently asked questions</h2>
                {b.items.map((f, j) => (
                  <div key={j} className="mt-4">
                    <h3>{f.q}</h3>
                    <p><Inline text={f.a} /></p>
                  </div>
                ))}
              </div>
            );
          case "sources":
            return (
              <section key={i} className="mt-10 rounded-lg border-2 border-accent/60 bg-accent/5 p-5">
                <h2 id="sources" className="scroll-mt-6" style={{ marginTop: 0 }}>Sources</h2>
                <ol>
                  {b.items.map((s, j) => (
                    <li key={j}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
                      {s.note && <span className="text-muted"> ({s.note})</span>}
                    </li>
                  ))}
                </ol>
              </section>
            );
        }
      })}
    </div>
  );
}
