"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { naira } from "../lib/site";

function Num({ value }) {
  const mv = useMotionValue(value);
  const spring = useSpring(mv, { stiffness: 90, damping: 22 });
  const text = useTransform(spring, (v) => naira(v));
  useEffect(() => {
    mv.set(value);
  }, [value, mv]);
  return <motion.span>{text}</motion.span>;
}

function Slider({ label, value, min, max, step, onChange, format }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <label className="text-[11px] uppercase tracking-[0.18em] text-stone-500 md:text-xs">{label}</label>
        <span className="shrink-0 font-serif text-xl text-navy md:text-2xl">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-1.5 w-full cursor-pointer accent-[#c9a45c]"
      />
    </div>
  );
}

export default function Calculators() {
  const [tab, setTab] = useState("loan");

  const [amount, setAmount] = useState(1500000);
  const [tenor, setTenor] = useState(12);
  const [rate, setRate] = useState(22);

  const [goal, setGoal] = useState(2000000);
  const [months, setMonths] = useState(24);
  const [saveRate, setSaveRate] = useState(6);

  const r = rate / 1200;
  const monthlyLoan = r === 0 ? amount / tenor : (amount * r) / (1 - Math.pow(1 + r, -tenor));
  const totalLoan = monthlyLoan * tenor;

  const i = saveRate / 1200;
  const monthlySave = i === 0 ? goal / months : (goal * i) / (Math.pow(1 + i, months) - 1);
  const totalSave = monthlySave * months;

  const isLoan = tab === "loan";

  return (
    <section id="tools" className="scroll-mt-20 bg-mist px-4 py-14 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold">Tools</p>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-navy sm:text-4xl md:text-6xl">
            Plan with confidence
          </h2>
        </div>

        <div className="mx-auto mt-8 grid w-full max-w-md grid-cols-2 rounded-full border border-navy/15 bg-white p-1">
          {[
            ["loan", "Loan calculator"],
            ["save", "Savings planner"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`rounded-full px-2 py-2.5 text-xs font-medium transition sm:text-sm ${
                tab === id ? "bg-navy text-ivory" : "text-stone-600 hover:text-navy"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid overflow-hidden rounded-2xl shadow-xl lg:grid-cols-2">
          <div className="space-y-7 bg-white p-5 sm:p-8 md:space-y-8 md:p-12">
            {isLoan ? (
              <>
                <Slider label="Loan amount" value={amount} min={100000} max={10000000} step={50000} onChange={setAmount} format={naira} />
                <Slider label="Repayment period" value={tenor} min={3} max={60} step={1} onChange={setTenor} format={(v) => `${v} months`} />
                <Slider label="Interest rate (example)" value={rate} min={5} max={40} step={0.5} onChange={setRate} format={(v) => `${v}% p.a.`} />
              </>
            ) : (
              <>
                <Slider label="Savings goal" value={goal} min={100000} max={20000000} step={50000} onChange={setGoal} format={naira} />
                <Slider label="Time to reach it" value={months} min={3} max={60} step={1} onChange={setMonths} format={(v) => `${v} months`} />
                <Slider label="Interest rate (example)" value={saveRate} min={0} max={15} step={0.5} onChange={setSaveRate} format={(v) => `${v}% p.a.`} />
              </>
            )}
          </div>

          <div className="flex flex-col justify-center bg-navy p-5 text-ivory sm:p-8 md:p-12">
            <p className="text-[11px] uppercase tracking-[0.25em] text-gold md:text-xs">
              {isLoan ? "Estimated monthly repayment" : "Monthly deposit needed"}
            </p>
            <p className="mt-3 break-words font-serif text-4xl font-semibold sm:text-5xl md:text-6xl">
              <Num value={isLoan ? monthlyLoan : monthlySave} />
            </p>

            <div className="mt-7 space-y-4 border-t border-white/15 pt-6 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-ivory/60">{isLoan ? "Total repayment" : "Total you deposit"}</span>
                <span className="font-medium"><Num value={isLoan ? totalLoan : totalSave} /></span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ivory/60">{isLoan ? "Total interest" : "Interest earned"}</span>
                <span className="font-medium text-gold">
                  <Num value={isLoan ? totalLoan - amount : Math.max(0, goal - totalSave)} />
                </span>
              </div>
            </div>

            <p className="mt-7 text-xs leading-relaxed text-ivory/50">
              Illustrative estimate only. The rate is an example and not the bank&apos;s actual rate. Approval, rates
              and terms are set by the bank.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}