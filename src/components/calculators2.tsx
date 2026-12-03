"use client";
// Calculators added in December 2026: income tax, PPF, RD, retirement, capital gains, HRA, gratuity, GST.
import { useState } from "react";
import {
  CII, HRA_METROS, capitalGains, gratuity, gst, hraExemption, incomeTax, inr, ppfMaturity, rdMaturity, retirementPlan, type AssetKind,
} from "@/lib/calculators";
import { Choice, NumberField, Result } from "./CalcUI";

const Grid = ({ children }: { children: React.ReactNode }) => <div className="grid gap-6 md:grid-cols-2">{children}</div>;
const Col = ({ children }: { children: React.ReactNode }) => <div className="space-y-5">{children}</div>;

export function IncomeTaxCalc() {
  const [income, setIncome] = useState(1500000);
  const [salaried, setSalaried] = useState<"yes" | "no">("yes");
  const [age, setAge] = useState<"below60" | "60to80" | "80plus">("below60");
  const [ded, setDed] = useState(150000);
  const n = incomeTax({ income, regime: "new", salaried: salaried === "yes", age, deductions: 0 });
  const o = incomeTax({ income, regime: "old", salaried: salaried === "yes", age, deductions: ded });
  const rows = (t: typeof n): [string, string, boolean?][] => [
    ["Taxable income", inr(t.taxable)], ["Tax on slabs", inr(t.slabTax)], ["Rebate (Section 87A)", "− " + inr(t.rebate)],
    ["Surcharge", inr(t.surcharge)], ["Cess (4%)", inr(t.cess)], ["Total tax", inr(t.total), true],
  ];
  const better = n.total === o.total ? "Both regimes give the same tax." : n.total < o.total ? `New regime is lower by ${inr(o.total - n.total)}.` : `Old regime is lower by ${inr(n.total - o.total)}.`;
  return (
    <div className="space-y-6">
      <Grid>
        <Col>
          <NumberField label="Annual income (before deductions)" value={income} onChange={setIncome} min={0} max={50000000} step={10000} suffix="₹" />
          <Choice label="Salaried or pensioner? (gets the standard deduction)" value={salaried} onChange={setSalaried} options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]} />
        </Col>
        <Col>
          <Choice label="Age (affects old-regime slabs only)" value={age} onChange={setAge} options={[{ value: "below60", label: "Below 60" }, { value: "60to80", label: "60 to 80" }, { value: "80plus", label: "80 and above" }]} />
          <NumberField label="Old-regime deductions (Section 123 / 80C, HRA, home-loan interest etc.)" value={ded} onChange={setDed} min={0} max={1500000} step={5000} suffix="₹" />
        </Col>
      </Grid>
      <div className="grid gap-4 md:grid-cols-2">
        <div><p className="mb-2 font-bold">New regime</p><Result rows={rows(n)} /></div>
        <div><p className="mb-2 font-bold">Old regime</p><Result rows={rows(o)} /></div>
      </div>
      <p className="rounded-lg bg-accent/10 p-3 text-center font-semibold">{better}</p>
    </div>
  );
}

export function PpfCalc() {
  const [y, setY] = useState(150000);
  const [r, setR] = useState(7.1);
  const [n, setN] = useState(15);
  const mv = ppfMaturity(y, r, n);
  return (
    <Grid>
      <Col>
        <NumberField label="Yearly deposit" value={y} onChange={setY} min={500} max={150000} step={500} suffix="₹" />
        <NumberField label="Interest rate" value={r} onChange={setR} min={1} max={12} step={0.1} suffix="% a year" />
        <NumberField label="Years" value={n} onChange={setN} min={15} max={50} step={5} suffix="years" />
      </Col>
      <Result rows={[["Maturity value", inr(mv), true], ["Total deposited", inr(y * n)], ["Interest earned", inr(mv - y * n)]]} />
    </Grid>
  );
}

export function RdCalc() {
  const [m, setM] = useState(5000);
  const [r, setR] = useState(7);
  const [n, setN] = useState(60);
  const mv = rdMaturity(m, r, n);
  return (
    <Grid>
      <Col>
        <NumberField label="Monthly deposit" value={m} onChange={setM} min={100} max={500000} step={100} suffix="₹" />
        <NumberField label="Interest rate" value={r} onChange={setR} min={1} max={12} step={0.05} suffix="% a year" />
        <NumberField label="Tenure" value={n} onChange={setN} min={6} max={120} step={6} suffix="months" />
      </Col>
      <Result rows={[["Maturity amount", inr(mv), true], ["Total deposited", inr(m * n)], ["Interest earned", inr(mv - m * n)]]} />
    </Grid>
  );
}

export function RetirementCalc() {
  const [age, setAge] = useState(35);
  const [ret, setRet] = useState(60);
  const [life, setLife] = useState(85);
  const [exp, setExp] = useState(50000);
  const [inf, setInf] = useState(6);
  const [pre, setPre] = useState(10);
  const [post, setPost] = useState(7);
  const [sav, setSav] = useState(1000000);
  const p = retirementPlan({ age, retireAge: ret, lifeAge: life, monthlyExpense: exp, inflation: inf, preReturn: pre, postReturn: post, savings: sav });
  return (
    <Grid>
      <Col>
        <NumberField label="Your age now" value={age} onChange={setAge} min={18} max={70} step={1} suffix="years" />
        <NumberField label="Retirement age" value={ret} onChange={setRet} min={40} max={75} step={1} suffix="years" />
        <NumberField label="Plan for expenses until age" value={life} onChange={setLife} min={60} max={100} step={1} suffix="years" />
        <NumberField label="Monthly expenses today" value={exp} onChange={setExp} min={5000} max={1000000} step={1000} suffix="₹" />
        <NumberField label="Savings already set aside for retirement" value={sav} onChange={setSav} min={0} max={100000000} step={50000} suffix="₹" />
      </Col>
      <Col>
        <NumberField label="Assumed inflation" value={inf} onChange={setInf} min={2} max={12} step={0.5} suffix="% a year" />
        <NumberField label="Assumed return before retirement" value={pre} onChange={setPre} min={2} max={15} step={0.5} suffix="% a year" />
        <NumberField label="Assumed return after retirement" value={post} onChange={setPost} min={2} max={12} step={0.5} suffix="% a year" />
        <Result rows={[
          ["Corpus needed at retirement", inr(p.corpus), true],
          ["Yearly expenses in the first year of retirement", inr(p.firstYearExpense)],
          ["Your current savings, grown to retirement", inr(p.savingsFV)],
          ["Monthly saving needed for the gap", inr(p.monthlySaving)],
        ]} />
      </Col>
    </Grid>
  );
}

export function CapitalGainsCalc() {
  const [kind, setKind] = useState<AssetKind>("equity");
  const [buy, setBuy] = useState(500000);
  const [sell, setSell] = useState(800000);
  const [months, setMonths] = useState(30);
  const [before, setBefore] = useState<"yes" | "no">("yes");
  const [fy, setFy] = useState("2016-17");
  const [slab, setSlab] = useState(30);
  const [used, setUsed] = useState(0);
  const r = capitalGains({ kind, buy, sell, months, boughtBefore23Jul2024: before === "yes", buyFY: fy, slabPct: slab, exemptionUsed: used });
  return (
    <Grid>
      <Col>
        <Choice label="What did you sell?" value={kind} onChange={setKind} options={[
          { value: "equity", label: "Listed shares / equity funds" }, { value: "property", label: "Land or building" }, { value: "other", label: "Gold, other assets" },
        ]} />
        <NumberField label="Purchase cost" value={buy} onChange={setBuy} min={0} max={500000000} step={10000} suffix="₹" />
        <NumberField label="Sale price (after selling costs)" value={sell} onChange={setSell} min={0} max={500000000} step={10000} suffix="₹" />
        <NumberField label="Held for" value={months} onChange={setMonths} min={1} max={480} step={1} suffix="months" />
      </Col>
      <Col>
        {kind === "property" && (
          <>
            <Choice label="Bought before 23 July 2024, and you are a resident individual or HUF?" value={before} onChange={setBefore} options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]} />
            {before === "yes" && (
              <label className="block text-sm font-medium">Financial year of purchase
                <select value={fy} onChange={(e) => setFy(e.target.value)} className="mt-2 w-full rounded border border-line px-2 py-1.5">
                  {Object.keys(CII).filter((k) => k !== "2026-27").map((k) => <option key={k} value={k}>{k} (CII {CII[k]})</option>)}
                </select>
                <span className="mt-1 block text-xs text-muted">For property bought before 2001, use its value on 1 April 2001 as the cost.</span>
              </label>
            )}
          </>
        )}
        {kind === "equity" && <NumberField label="₹1.25 lakh exemption already used this year" value={used} onChange={setUsed} min={0} max={125000} step={5000} suffix="₹" />}
        {kind !== "equity" && <NumberField label="Your income-tax slab rate (for short-term gains)" value={slab} onChange={setSlab} min={0} max={30} step={5} suffix="%" />}
        <Result rows={[
          ["Gain", inr(r.gain)],
          ["Type", r.isLong ? "Long-term" : "Short-term"],
          ...(r.indexedCost ? [["Indexed cost (CII 384 ÷ purchase-year CII)", inr(r.indexedCost)] as [string, string]] : []),
          ["Estimated tax (before surcharge and 4% cess)", inr(r.tax), true],
        ]} />
        <p className="text-sm text-muted">{r.note}</p>
      </Col>
    </Grid>
  );
}

export function HraCalc() {
  const [salary, setSalary] = useState(50000);
  const [hra, setHra] = useState(20000);
  const [rent, setRent] = useState(25000);
  const [metro, setMetro] = useState<"yes" | "no">("yes");
  const r = hraExemption({ salary: salary * 12, hra: hra * 12, rent: rent * 12, metro: metro === "yes" });
  return (
    <Grid>
      <Col>
        <NumberField label="Monthly basic salary + DA" value={salary} onChange={setSalary} min={0} max={1000000} step={1000} suffix="₹" />
        <NumberField label="Monthly HRA received" value={hra} onChange={setHra} min={0} max={500000} step={500} suffix="₹" />
        <NumberField label="Monthly rent paid" value={rent} onChange={setRent} min={0} max={500000} step={500} suffix="₹" />
        <Choice label={`Do you live in ${HRA_METROS.join(", ")}?`} value={metro} onChange={setMetro} options={[{ value: "yes", label: "Yes (50%)" }, { value: "no", label: "No (40%)" }]} />
      </Col>
      <Result rows={[
        ["HRA received (a year)", inr(r.a)], ["Rent paid minus 10% of salary", inr(r.b)], [`${metro === "yes" ? "50%" : "40%"} of salary`, inr(r.c)],
        ["Exempt HRA (the lowest of the three)", inr(r.exempt), true], ["Taxable HRA", inr(r.taxable)],
      ]} />
    </Grid>
  );
}

export function GratuityCalc() {
  const [w, setW] = useState(50000);
  const [y, setY] = useState(10);
  const [m, setM] = useState(0);
  const r = gratuity({ wage: w, years: y, months: m });
  return (
    <Grid>
      <Col>
        <NumberField label="Last drawn monthly wages (basic + DA)" value={w} onChange={setW} min={1000} max={2000000} step={1000} suffix="₹" />
        <NumberField label="Completed years of service" value={y} onChange={setY} min={0} max={45} step={1} suffix="years" />
        <NumberField label="Extra months beyond the last full year" value={m} onChange={setM} min={0} max={11} step={1} suffix="months" />
      </Col>
      <Result rows={[
        ["Years counted", String(r.reckonable)], ["Gratuity by formula", inr(r.amount)],
        ["Payable under the ₹20 lakh ceiling", inr(r.capped), true], ["Tax-free for private-sector employees (up to ₹20 lakh)", inr(Math.min(r.capped, 2000000))],
      ]} />
    </Grid>
  );
}

export function GstCalc() {
  const [amt, setAmt] = useState(1000);
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<"add" | "remove">("add");
  const r = gst(amt, rate, mode);
  return (
    <Grid>
      <Col>
        <Choice label="What do you want to do?" value={mode} onChange={setMode} options={[{ value: "add", label: "Add GST to a price" }, { value: "remove", label: "Take GST out of a price" }]} />
        <NumberField label={mode === "add" ? "Price before GST" : "Price including GST"} value={amt} onChange={setAmt} min={0} max={100000000} step={100} suffix="₹" />
        <Choice label="GST rate" value={String(rate)} onChange={(v) => setRate(Number(v))} options={["5", "18", "40"].map((v) => ({ value: v, label: v + "%" }))} />
        <NumberField label="Or enter any rate" value={rate} onChange={setRate} min={0} max={40} step={0.25} suffix="%" />
      </Col>
      <Result rows={[["Price before GST", inr(r.base)], [`GST at ${rate}%`, inr(r.tax)], ["Price including GST", inr(r.total), true], ["CGST + SGST (within a state)", `${inr(r.tax / 2)} + ${inr(r.tax / 2)}`]]} />
    </Grid>
  );
}
