import Link from "next/link";
import type { Article } from "@/lib/articles/types";
import { topicBySlug } from "@/lib/topics";

export default function ArticleCard({ a }: { a: Article }) {
  return (
    <Link href={`/learn/${a.slug}`} className="block rounded-lg border border-line p-4 hover:border-brand">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand">{topicBySlug(a.topic)?.name}</p>
      <h3 className="mt-1 font-semibold leading-snug">{a.title}</h3>
      <p className="mt-2 text-sm text-muted">{a.excerpt}</p>
    </Link>
  );
}
