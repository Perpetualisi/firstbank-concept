"use client";
import { motion } from "framer-motion";
import { OFFICIAL_URL } from "../lib/site";

const actions = [
  { label: "Open account", sub: "Start in minutes", href: OFFICIAL_URL, external: true, d: "M15 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M8.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM19 8v6M22 11h-6" },
  { label: "Cards", sub: "Debit and credit", href: "#story", d: "M3 6h18v12H3zM3 10h18" },
  { label: "Loans", sub: "Plan your repayment", href: "#tools", d: "M12 3v18M16.5 7.5C16.5 6.1 14.5 5 12 5S7.5 6.1 7.5 7.5 9.5 10 12 10s4.5 1.1 4.5 2.5S14.5 15 12 15s-4.5-1.1-4.5-2.5" },
  { label: "Pay bills", sub: "On the mobile app", href: "#app", d: "M6 3h12v18l-3-2-3 2-3-2-3 2V3ZM9 8h6M9 12h6" },
  { label: "Find a branch", sub: "Branches and ATMs", href: "#branches", d: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
];

export default function QuickActions() {
  return (
    <section className="relative z-10 -mt-14 px-4 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-stone-200 shadow-2xl md:grid-cols-5"
      >
        {actions.map((a, idx) => (
          <a
            key={a.label}
            href={a.href}
            {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`group bg-white p-5 transition hover:bg-ivory md:p-7 ${
              idx === actions.length - 1 ? "col-span-2 md:col-span-1" : ""
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-gold transition group-hover:scale-110">
              <path d={a.d} />
            </svg>
            <p className="mt-4 font-semibold text-navy">{a.label}</p>
            <p className="mt-1 text-xs text-stone-500 md:text-sm">{a.sub}</p>
          </a>
        ))}
      </motion.div>
    </section>
  );
}