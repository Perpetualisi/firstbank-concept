"use client";
import { motion } from "framer-motion";
import { OFFICIAL_URL } from "../lib/site";

const tracks = [
  ["Startups and SMEs", "Business current accounts, invoicing support and simple payroll."],
  ["Traders and merchants", "Card terminals and fast settlement to keep your shop moving."],
  ["Importers and exporters", "Trade services and foreign exchange support for cross-border business."],
];

export default function Business() {
  return (
    <section id="business" className="scroll-mt-20 bg-navy px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold">Business banking</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-ivory md:text-6xl">
            Built for people who <em className="text-gold">build.</em>
          </h2>
          <p className="mt-5 max-w-md text-ivory/70 md:text-lg">
            From the first sale to the thousandth, banking that keeps up with your business.
          </p>
          <a
            href={OFFICIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-ink transition hover:bg-ivory"
          >
            Explore business banking
          </a>
        </motion.div>

        <div className="space-y-4">
          {tracks.map(([t, d], i) => (
            <motion.div
              key={t}
              style={{ transformPerspective: 1000 }}
              initial={{ opacity: 0, rotateX: 20, y: 40 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-gold/60 hover:bg-white/10 md:p-8"
            >
              <h3 className="font-serif text-2xl text-ivory">{t}</h3>
              <p className="mt-2 text-sm text-ivory/65 md:text-base">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}