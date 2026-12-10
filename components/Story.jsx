"use client";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

function SaveVisual() {
  return (
    <div className="w-full max-w-sm">
      <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Savings goal</p>
      <p className="mt-2 font-serif text-3xl text-navy">New laptop</p>
      <div className="mt-6 flex items-end justify-between">
        <span className="text-2xl font-medium text-navy">₦280,000</span>
        <span className="text-sm text-stone-500">of ₦450,000</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-stone-200">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "62%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease }}
          className="h-full rounded-full bg-gold"
        />
      </div>
      <p className="mt-3 text-sm text-stone-500">62% complete · ₦20,000 saved monthly</p>
    </div>
  );
}

function SendVisual() {
  return (
    <div className="w-full max-w-sm text-center">
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.2 }}
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
          <path d="M5 13l4 4L19 7" />
        </svg>
      </motion.div>
      <p className="mt-5 font-serif text-2xl text-navy">Transfer successful</p>
      <p className="mt-2 text-3xl font-medium text-navy">₦25,000</p>
      <div className="mt-6 space-y-2 border-t border-stone-200 pt-5 text-sm text-stone-500">
        <div className="flex justify-between"><span>To</span><span className="text-stone-800">Ada O.</span></div>
        <div className="flex justify-between"><span>When</span><span className="text-stone-800">Just now</span></div>
      </div>
    </div>
  );
}

function BorrowVisual() {
  return (
    <div className="w-full max-w-sm">
      <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Loan estimate</p>
      <p className="mt-2 font-serif text-4xl text-navy">₦1,500,000</p>
      <div className="relative mt-6 h-1.5 rounded-full bg-stone-200">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "40%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
          className="h-full rounded-full bg-gold"
        />
        <motion.div
          initial={{ left: 0 }}
          whileInView={{ left: "40%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
          className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold bg-white shadow"
        />
      </div>
      <div className="mt-6 flex justify-between text-sm text-stone-500">
        <span>12 months</span>
        <span className="font-medium text-navy">About ₦140,000 / month</span>
      </div>
      <p className="mt-3 text-xs text-stone-400">Illustrative example only.</p>
    </div>
  );
}

function GrowVisual() {
  const bars = [30, 42, 38, 56, 70, 88];
  return (
    <div className="w-full max-w-sm">
      <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Portfolio growth</p>
      <p className="mt-2 font-serif text-3xl text-navy">Steady, month after month</p>
      <div className="mt-6 flex h-40 items-end gap-3">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.1, ease }}
            className="flex-1 rounded-t bg-gradient-to-t from-navy to-gold"
          />
        ))}
      </div>
    </div>
  );
}

const scenes = [
  { n: "01", kicker: "Save", title: "Grow your savings, effortlessly.", text: "Set a goal, automate your deposits and watch your progress build, one step at a time.", Visual: SaveVisual },
  { n: "02", kicker: "Send", title: "Move money in seconds.", text: "Send to friends, family and businesses with clear confirmations at every step.", Visual: SendVisual },
  { n: "03", kicker: "Borrow", title: "Borrow with clarity.", text: "See what you would repay before you decide, with no surprises and nothing hidden.", Visual: BorrowVisual },
  { n: "04", kicker: "Grow", title: "Watch your money work.", text: "Track your balance and progress in one place, and plan for what comes next.", Visual: GrowVisual },
];

export default function Story() {
  return (
    <section id="story" className="scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold">Everyday banking</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-navy md:text-6xl">
            Money, made <em className="text-gold">simple.</em>
          </h2>
        </div>

        <div className="mt-10 md:mt-14">
          {scenes.map(({ n, kicker, title, text, Visual }, i) => (
            <div
              key={n}
              className="grid items-center gap-8 border-t border-stone-200 py-12 md:grid-cols-2 md:gap-20 md:py-20"
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease }}
                className={i % 2 ? "md:order-2" : ""}
              >
                <span className="font-serif text-6xl text-gold/40 md:text-8xl">{n}</span>
                <p className="mt-2 text-[11px] uppercase tracking-[0.35em] text-gold">{kicker}</p>
                <h3 className="mt-3 font-serif text-3xl font-semibold text-navy md:text-5xl">{title}</h3>
                <p className="mt-4 max-w-md text-stone-600 md:text-lg">{text}</p>
              </motion.div>

              <motion.div
                style={{ transformPerspective: 1000 }}
                initial={{ opacity: 0, rotateY: i % 2 ? -25 : 25, y: 30 }}
                whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease }}
                className="flex justify-center rounded-2xl border border-gold/30 bg-white p-7 shadow-xl md:p-12"
              >
                <Visual />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}