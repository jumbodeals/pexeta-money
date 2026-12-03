import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CALCULATORS } from "@/lib/calculators";
import { CALC_ICON, CALC_TONE } from "@/lib/theme";

export default function CalcList({ compact = false, limit }: { compact?: boolean; limit?: number }) {
  const list = limit ? CALCULATORS.slice(0, limit) : CALCULATORS;
  return (
    <div className="space-y-2">
      {list.map((c) => {
        const Icon = CALC_ICON[c.slug];
        return (
          <Link key={c.slug} href={`/calculators/${c.slug}`} className="flex items-center gap-3 rounded-lg bg-white p-2.5 shadow-sm ring-1 ring-line hover:ring-brand">
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${CALC_TONE[c.slug]} text-white`}>
              {Icon && <Icon size={20} />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold">{c.name}</span>
              {!compact && <span className="block truncate text-xs text-muted">{c.intro}</span>}
            </span>
            <ArrowRight size={16} className="text-muted" />
          </Link>
        );
      })}
      {limit && CALCULATORS.length > limit && (
        <Link href="/calculators" className="block rounded-lg py-2 text-center text-sm font-semibold text-brand hover:underline">All {CALCULATORS.length} calculators →</Link>
      )}
    </div>
  );
}
