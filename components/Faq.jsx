"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs } from "../lib/site";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-mist px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold">Help</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-navy md:text-6xl">Common questions</h2>
        </div>

        <div className="mt-10 divide-y divide-stone-300 border-y border-stone-300">
          {faqs.map(([q, a], i) => (
            <div key={q}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-serif text-xl text-navy md:text-2xl">{q}</span>
                <span className="text-2xl text-gold">{open === i ? "−" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 text-stone-600">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}