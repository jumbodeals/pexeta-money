import Link from "next/link";
import type { Block } from "@/lib/articles/types";
import Inline from "./Inline";

export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-money">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "p": return <p key={i}><Inline text={b.text} /></p>;
          case "h2": return <h2 key={i}>{b.text}</h2>;
          case "h3": return <h3 key={i}>{b.text}</h3>;
          case "quote":
            return <div key={i} className="my-5 rounded-lg border-l-4 border-brand bg-paper p-4"><Inline text={b.text} /></div>;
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
              <div key={i} className="my-5 rounded-lg border border-line p-4">
                <p className="font-mono text-base">{b.text}</p>
                {b.note && <p className="mt-2 text-sm text-muted"><Inline text={b.note} /></p>}
              </div>
            );
          case "calc":
            return (
              <p key={i} className="my-5 rounded-lg bg-brand/10 p-4">
                <Link href={`/calculators/${b.calc}`} className="font-semibold text-brand">{b.text} →</Link>
              </p>
            );
          case "faq":
            return (
              <div key={i}>
                <h2>Frequently asked questions</h2>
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
                <h2 style={{ marginTop: 0 }}>Sources</h2>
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
