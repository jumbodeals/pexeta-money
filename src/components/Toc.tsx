import { List } from "lucide-react";
import type { Block } from "@/lib/articles/types";
import { slugify } from "@/lib/slugify";

export default function Toc({ blocks }: { blocks: Block[] }) {
  const items = [
    ...blocks.filter((b): b is Extract<Block, { kind: "h2" }> => b.kind === "h2").map((b) => ({ id: slugify(b.text), label: b.text })),
    ...(blocks.some((b) => b.kind === "faq") ? [{ id: "faq", label: "Frequently asked questions" }] : []),
    ...(blocks.some((b) => b.kind === "sources") ? [{ id: "sources", label: "Sources" }] : []),
  ];
  if (items.length < 3) return null;
  return (
    <details open className="my-6 rounded-xl bg-paper p-4 ring-1 ring-line">
      <summary className="flex cursor-pointer items-center gap-2 font-bold"><List size={18} className="text-brand" /> In this guide</summary>
      <ol className="mt-3 list-decimal space-y-1 pl-6 text-[15px]">
        {items.map((i) => <li key={i.id}><a href={`#${i.id}`} className="hover:text-brand hover:underline">{i.label}</a></li>)}
      </ol>
    </details>
  );
}
