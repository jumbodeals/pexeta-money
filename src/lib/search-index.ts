// lib/search-index.ts: one list of everything searchable on the site.
import { ARTICLES } from "./articles";
import { CALCULATORS } from "./calculators";
import { GLOSSARY } from "./glossary";
import { PILLARS, TOPICS } from "./topics";

export type SearchItem = { type: "Guide" | "Calculator" | "Topic" | "Glossary"; title: string; href: string; text: string };

export function buildSearchIndex(): SearchItem[] {
  return [
    ...ARTICLES.map((a) => ({ type: "Guide" as const, title: a.title, href: `/learn/${a.slug}`, text: [a.excerpt, a.keywords.join(" "), ...a.body.filter((b) => b.kind === "h2").map((b) => ("text" in b ? b.text : ""))].join(" ") })),
    ...CALCULATORS.map((c) => ({ type: "Calculator" as const, title: c.name, href: `/calculators/${c.slug}`, text: c.intro })),
    ...TOPICS.map((t) => ({ type: "Topic" as const, title: t.name, href: `/topics/${t.slug}`, text: t.intro })),
    ...PILLARS.map((p) => ({ type: "Topic" as const, title: p.name, href: `/${p.slug}`, text: p.intro })),
    ...GLOSSARY.map((g) => ({ type: "Glossary" as const, title: g.term, href: `/glossary#${g.slug}`, text: g.def })),
  ];
}
