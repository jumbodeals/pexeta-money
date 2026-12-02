import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { PILLARS, TOPICS } from "@/lib/topics";
import { ARTICLES, articlesInTopic } from "@/lib/articles";
import { CALCULATORS } from "@/lib/calculators";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, d?: string) => ({ url: `${SITE_URL}${p}`, lastModified: d ? new Date(d) : undefined });
  return [
    u("/"),
    ...PILLARS.map((p) => u(`/${p.slug}`)),
    ...TOPICS.filter((t) => articlesInTopic(t.slug).length > 0).map((t) => u(`/topics/${t.slug}`)),
    ...ARTICLES.map((a) => u(`/learn/${a.slug}`, a.dateModified)),
    u("/calculators"),
    ...CALCULATORS.map((c) => u(`/calculators/${c.slug}`)),
    ...["/about", "/editorial-policy", "/contact", "/disclaimer", "/privacy", "/terms"].map((p) => u(p)),
  ];
}
