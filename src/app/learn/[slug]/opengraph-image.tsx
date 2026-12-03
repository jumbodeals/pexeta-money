import { ogCard, OG_SIZE } from "@/lib/og";
import { ARTICLES, articleBySlug } from "@/lib/articles";
import { topicBySlug } from "@/lib/topics";
import { EDITOR } from "@/lib/site";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Pexeta Money guide";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = articleBySlug((await params).slug);
  return ogCard({ kicker: a ? topicBySlug(a.topic)?.name ?? "Guide" : "Guide", title: a?.title ?? "Pexeta Money", footer: `By ${EDITOR.name}` });
}
