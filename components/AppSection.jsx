"use client";
import { motion } from "framer-motion";

const features = [
  "Check balances and recent activity",
  "Send money and pay bills",
  "Freeze or manage your cards",
  "Secure sign-in with biometrics",
];

const actions = ["Send", "Pay", "Cards", "More"];
const txns = [
  ["Grocery store", "−₦18,500"],
  ["Salary", "+₦450,000"],
  ["Electricity", "−₦12,000"],
];

export default function AppSection() {
  return (
    <section id="app" className="scroll-mt-20 bg-ivory px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex justify-center">
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            <div className="h-[500px] w-[250px] rounded-[2.5rem] border-[8px] border-ink bg-white p-4 shadow-2xl md:h-[540px] md:w-[270px]">
              <div className="mx-auto h-1.5 w-16 rounded-full bg-stone-200" />
              <p className="mt-5 text-xs text-stone-500">Good morning</p>
              <p className="font-serif text-xl text-navy">Welcome back</p>

              <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#14498a] to-ink p-4 text-ivory">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">Available balance</p>
                <p className="mt-2 font-serif text-2xl">₦1,250,000.00</p>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                {actions.map((a) => (
                  <div key={a}>
                    <div className="mx-auto h-10 w-10 rounded-full bg-gold/15" />
                    <p className="mt-1 text-[10px] text-stone-600">{a}</p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-stone-400">Recent</p>
              <div className="mt-2 divide-y divide-stone-100">
                {txns.map(([n, a]) => (
                  <div key={n} className="flex justify-between py-2.5 text-xs">
                    <span className="text-stone-700">{n}</span>
                    <span className={a.startsWith("+") ? "text-emerald-600" : "text-stone-800"}>{a}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold">Mobile app</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-navy md:text-6xl">
            Your bank, <em className="text-gold">in your pocket.</em>
          </h2>
          <ul className="mt-8 space-y-4">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-stone-700 md:text-lg">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-xs text-gold">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            {["App Store", "Google Play"].map((s) => (
              <a key={s} href="#" className="rounded-xl bg-ink px-6 py-3 text-sm font-medium text-ivory transition hover:bg-navy">
                Get it on {s}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}