import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/articles/types";
import { topicBySlug } from "@/lib/topics";
import { PILLAR_TONE, TOPIC_ICON } from "@/lib/theme";
import { Clock } from "lucide-react";

export function TopicTag({ topic }: { topic: string }) {
  const t = topicBySlug(topic);
  if (!t) return null;
  const tone = PILLAR_TONE[t.pillar];
  return <span className={`inline-block rounded px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white ${tone.bg}`}>{t.name}</span>;
}

/** Coloured banner with the topic icon, used where a photo would go. */
export function TopicArt({ topic, className = "h-40" }: { topic: string; className?: string }) {
  const t = topicBySlug(topic);
  const tone = PILLAR_TONE[t?.pillar ?? "everyday-money"];
  const Icon = TOPIC_ICON[topic];
  return (
    <div className={`relative overflow-hidden rounded-lg bg-gradient-to-br ${tone.grad} ${className}`}>
      <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute -bottom-10 left-10 h-28 w-28 rounded-full bg-white/10" />
      {Icon && <Icon className="absolute bottom-4 right-4 text-white/90" size={56} strokeWidth={1.5} />}
    </div>
  );
}

/** Article cover: the photo when the article has one, otherwise the coloured topic banner. */
export function Cover({ a, className = "h-40", sizes = "(min-width: 1024px) 33vw, 100vw", priority = false }: { a: Article; className?: string; sizes?: string; priority?: boolean }) {
  if (!a.image) return <TopicArt topic={a.topic} className={className} />;
  return (
    <div className={`relative overflow-hidden rounded-lg bg-slate-200 ${className}`}>
      <Image src={a.image.src} alt={a.image.alt} fill sizes={sizes} priority={priority} className="object-cover transition duration-300 group-hover:scale-[1.03]" />
    </div>
  );
}

export default function ArticleCard({ a }: { a: Article }) {
  const t = topicBySlug(a.topic);
  const tone = PILLAR_TONE[t?.pillar ?? "everyday-money"];
  return (
    <Link href={`/learn/${a.slug}`} className={`group block overflow-hidden rounded-xl border-t-4 ${tone.border} bg-white shadow-sm transition hover:shadow-md`}>
      <Cover a={a} className="h-36 rounded-none" />
      <div className="p-4">
        <TopicTag topic={a.topic} />
        <h3 className="headline mt-2 text-lg font-bold leading-snug group-hover:underline decoration-2 underline-offset-4">{a.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-muted">{a.excerpt}</p>
        <p className="mt-3 flex items-center gap-1 text-xs text-muted"><Clock size={12} /> {a.readMinutes} min read</p>
      </div>
    </Link>
  );
}
