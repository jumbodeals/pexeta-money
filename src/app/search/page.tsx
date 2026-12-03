import type { Metadata } from "next";
import SearchBox from "@/components/SearchBox";
import { buildSearchIndex } from "@/lib/search-index";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Pexeta Money guides, calculators, topics and glossary terms.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-3xl py-8">
      <h1 className="headline mb-4 text-3xl font-bold">Search</h1>
      <SearchBox index={buildSearchIndex()} />
    </div>
  );
}
