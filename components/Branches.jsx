"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { branches } from "../lib/site";

export default function Branches() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("All");

  const list = branches.filter(
    (b) =>
      (type === "All" || b.type === type) &&
      `${b.name} ${b.area}`.toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <section id="branches" className="scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold">Find us</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-navy md:text-6xl">Branches and ATMs</h2>
        </div>

        <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-4 sm:flex-row">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by city or area"
            className="flex-1 rounded-full border border-stone-300 bg-white px-6 py-3 outline-none transition focus:border-gold"
          />
          <div className="flex gap-2">
            {["All", "Branch", "ATM"].map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`rounded-full px-5 py-3 text-sm transition ${
                  type === t ? "bg-navy text-ivory" : "border border-stone-300 text-stone-600 hover:border-navy"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {list.length === 0 ? (
          <p className="py-16 text-center text-stone-500">No locations found.</p>
        ) : (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((b, i) => (
              <motion.div
                key={`${b.name}-${b.type}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                className="rounded-xl border border-stone-200 bg-white p-6 transition hover:border-gold hover:shadow-lg"
              >
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-wider ${
                    b.type === "Branch" ? "bg-navy text-ivory" : "bg-gold/20 text-navy"
                  }`}
                >
                  {b.type}
                </span>
                <h3 className="mt-4 font-serif text-2xl text-navy">{b.name}</h3>
                <p className="text-sm text-stone-500">{b.area}</p>
              </motion.div>
            ))}
          </div>
        )}

        <p className="mt-8 text-center text-xs text-stone-400">
          Sample locations for this concept. The bank&apos;s official list would replace them.
        </p>
      </div>
    </section>
  );
}