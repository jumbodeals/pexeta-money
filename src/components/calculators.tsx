"use client";
import { useState } from "react";
import { emi, fdMaturity, inr, loanForEmi, sipFutureValue } from "@/lib/calculators";
import { NumberField, Result } from "./CalcUI";

export function EmiCalc() {
  const [p, setP] = useState(3000000);
  const [r, setR] = useState(8.5);
  const [y, setY] = useState(20);
  const m = emi(p, r, y * 12);
  const total = m * y * 12;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <NumberField label="Loan amount" value={p} onChange={setP} min={100000} max={50000000} step={50000} suffix="₹" />
        <NumberField label="Interest rate" value={r} onChange={setR} min={1} max={30} step={0.05} suffix="% a year" />
        <NumberField label="Tenure" value={y} onChange={setY} min={1} max={30} step={1} suffix="years" />
      </div>
      <Result rows={[["Monthly EMI", inr(m), true], ["Total interest", inr(total - p)], ["Total amount paid", inr(total)]]} />
    </div>
  );
}

export function SipCalc() {
  const [s, setS] = useState(10000);
  const [r, setR] = useState(12);
  const [y, setY] = useState(10);
  const fv = sipFutureValue(s, r, y * 12);
  const inv = s * y * 12;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <NumberField label="Monthly SIP" value={s} onChange={setS} min={500} max={500000} step={500} suffix="₹" />
        <NumberField label="Assumed annual return" value={r} onChange={setR} min={1} max={30} step={0.5} suffix="%" />
        <NumberField label="Period" value={y} onChange={setY} min={1} max={40} step={1} suffix="years" />
      </div>
      <Result rows={[["Estimated value", inr(fv), true], ["Amount invested", inr(inv)], ["Estimated gain", inr(fv - inv)]]} />
    </div>
  );
}

export function FdCalc() {
  const [p, setP] = useState(500000);
  const [r, setR] = useState(7);
  const [y, setY] = useState(5);
  const mv = fdMaturity(p, r, y);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <NumberField label="Deposit" value={p} onChange={setP} min={1000} max={50000000} step={1000} suffix="₹" />
        <NumberField label="Interest rate" value={r} onChange={setR} min={1} max={15} step={0.05} suffix="% a year" />
        <NumberField label="Tenure" value={y} onChange={setY} min={1} max={10} step={1} suffix="years" />
      </div>
      <Result rows={[["Maturity amount", inr(mv), true], ["Interest earned", inr(mv - p)]]} />
    </div>
  );
}

export function EligibilityCalc() {
  const [inc, setInc] = useState(100000);
  const [other, setOther] = useState(0);
  const [foir, setFoir] = useState(50);
  const [r, setR] = useState(8.5);
  const [y, setY] = useState(20);
  const affordable = Math.max(0, (inc * foir) / 100 - other);
  const loan = loanForEmi(affordable, r, y * 12);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <NumberField label="Net monthly income" value={inc} onChange={setInc} min={10000} max={2000000} step={5000} suffix="₹" />
        <NumberField label="Existing EMIs per month" value={other} onChange={setOther} min={0} max={1000000} step={1000} suffix="₹" />
        <NumberField label="Share of income for EMIs (FOIR)" value={foir} onChange={setFoir} min={30} max={70} step={5} suffix="%" />
        <NumberField label="Interest rate" value={r} onChange={setR} min={1} max={20} step={0.05} suffix="% a year" />
        <NumberField label="Tenure" value={y} onChange={setY} min={5} max={30} step={1} suffix="years" />
      </div>
      <Result rows={[["Estimated loan", inr(loan), true], ["EMI you could pay", inr(affordable)]]} />
    </div>
  );
}
