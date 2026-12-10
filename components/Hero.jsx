"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { OFFICIAL_URL } from "../lib/site";

const CardScene = dynamic(() => import("./CardScene"), { ssr: false, loading: () => null });

const stats = [
  ["24/7", "Mobile and online banking"],
  ["Nationwide", "Branches and ATMs"],
  ["Secure", "Multi-layer protection"],
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink pb-24 md:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_75%_40%,rgba(201,164,92,0.18),transparent),radial-gradient(50%_50%_at_10%_90%,rgba(20,73,138,0.35),transparent)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-4 px-5 pt-12 md:grid-cols-2 md:px-10 md:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.35em] text-gold">
            <span className="h-px w-10 bg-gold" />
            Personal · Business · Corporate
          </div>
          <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] text-ivory sm:text-6xl md:text-7xl">
            Banking that <em className="font-medium text-gold">moves</em> with you.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/70 md:text-lg">
            Save, send, borrow and grow with tools designed to be clear, fast and secure.
          </p>
          <div className="mt-9 flex flex-wrap gap-3 md:gap-4">
            <a
              href={OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-ink transition hover:bg-ivory"
            >
              Open an account
            </a>
            <a
              href="#tools"
              className="rounded-full border border-ivory/40 px-8 py-3.5 text-sm font-semibold text-ivory transition hover:border-gold hover:text-gold"
            >
              Explore tools
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[340px] sm:h-[420px] md:h-[600px]"
        >
          <CardScene />
        </motion.div>
      </div>

      <div className="relative mx-auto mt-10 grid max-w-7xl grid-cols-3 gap-4 px-5 md:px-10">
        {stats.map(([a, b]) => (
          <div key={a} className="border-t border-white/15 pt-4">
            <p className="font-serif text-xl text-gold md:text-3xl">{a}</p>
            <p className="mt-1 text-[11px] text-ivory/60 md:text-sm">{b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}