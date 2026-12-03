"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { SearchItem } from "@/lib/search-index";

const ORDER = { Guide: 0, Calculator: 1, Topic: 2, Glossary: 3 };

export default function SearchBox({ index }: { index: SearchItem[] }) {
  const [q, setQ] = useState("");
  useEffect(() => { const p = new URLSearchParams(window.location.search).get("q"); if (p) setQ(p); }, []);
  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return index
      .map((it) => {
        const title = it.title.toLowerCase(), text = it.text.toLowerCase();
        let score = 0;
        for (const w of words) {
          if (title.includes(w)) score += 3; else if (text.includes(w)) score += 1; else return null;
        }
        return { it, score };
      })
      .filter((x): x is { it: SearchItem; score: number } => !!x)
      .sort((a, b) => b.score - a.score || ORDER[a.it.type] - ORDER[b.it.type])
      .slice(0, 30);
  }, [q, index]);
  return (
    <div>
      <label className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-line focus-within:ring-2 focus-within:ring-brand">
        <Search size={20} className="text-muted" />
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search guides, calculators and terms, e.g. SIP tax, HRA, gold"
          className="w-full bg-transparent text-lg outline-none" aria-label="Search" />
      </label>
      {q && <p className="mt-3 text-sm text-muted">{results.length ? `${results.length} result${results.length > 1 ? "s" : ""}` : "No matches. Try a shorter or different word."}</p>}
      <ul className="mt-3 space-y-2">
        {results.map(({ it }) => (
          <li key={it.href}>
            <Link href={it.href} className="block rounded-xl bg-white p-4 shadow-sm ring-1 ring-line hover:ring-brand">
              <span className="text-[11px] font-bold uppercase tracking-wide text-brand">{it.type}</span>
              <span className="mt-0.5 block font-semibold">{it.title}</span>
              <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{it.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
