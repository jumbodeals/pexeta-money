"use client";
// Shared inputs and result rows for the calculators.
export function NumberField({ label, value, onChange, min, max, step, suffix }: {
  label: string; value: number; onChange: (n: number) => void; min: number; max: number; step: number; suffix?: string;
}) {
  return (
    <label className="block">
      <span className="flex justify-between text-sm font-medium">
        <span>{label}</span>
        <span className="text-muted">{suffix === "₹" ? "₹" + value.toLocaleString("en-IN") : `${value}${suffix ? " " + suffix : ""}`}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 w-full accent-[#0b6e4f]" />
      <input type="number" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="mt-1 w-full rounded border border-line px-2 py-1 text-sm" />
    </label>
  );
}

export function Result({ rows }: { rows: [string, string, boolean?][] }) {
  return (
    <div className="rounded-2xl bg-navy p-6 text-white shadow-lg">
      {rows.map(([k, v, big]) => (
        <div key={k} className="flex items-baseline justify-between border-b border-white/10 py-3 last:border-0">
          <span className="text-sm text-slate-300">{k}</span>
          <span className={big ? "text-3xl font-extrabold text-emerald-400" : "text-lg font-semibold"}>{v}</span>
        </div>
      ))}
    </div>
  );
}

export function Choice<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void;
}) {
  return (
    <div>
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.value} type="button" onClick={() => onChange(o.value)}
            className={`rounded-full border px-3 py-1.5 text-sm ${value === o.value ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand"}`}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
