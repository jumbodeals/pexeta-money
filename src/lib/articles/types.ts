// lib/articles/types.ts: one shape for every article (same block model as the Pexeta and Jumbo Realty blogs).
export type Block =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "quote"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "table"; headers: string[]; rows: string[][] }
  | { kind: "formula"; text: string; note?: string }
  | { kind: "calc"; calc: string; text: string }
  | { kind: "faq"; items: { q: string; a: string }[] }
  | { kind: "sources"; items: { title: string; url: string; note?: string }[] };

export type Article = {
  slug: string;
  title: string;
  titleTag: string;
  metaDescription: string;
  excerpt: string;
  topic: string;            // TOPICS slug
  datePublished: string;    // YYYY-MM-DD
  dateModified: string;
  readMinutes: number;
  /** Cover photo (free-licence stock, e.g. Unsplash). Credit is shown under the photo on the article page. */
  image?: { src: string; alt: string; credit: string; creditUrl: string };
  keywords: string[];
  body: Block[];
  verifyNote?: string;      // internal only, never rendered
};
