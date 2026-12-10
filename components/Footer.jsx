"use client";
import { BRAND } from "../lib/site";

const cols = [
  ["Personal", ["Accounts", "Cards", "Loans", "Savings"]],
  ["Business", ["Business accounts", "Payments", "Trade services", "Payroll"]],
  ["Company", ["About us", "Careers", "News", "Contact"]],
];

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 md:grid-cols-5 md:gap-12 md:px-10 md:py-20">
        <div className="col-span-2">
          <p className="font-serif text-3xl font-semibold">
            {BRAND.name}
            <span className="text-gold">.</span>
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
            Clear, fast and secure banking for people and businesses.
          </p>
        </div>

        {cols.map(([title, items]) => (
          <div key={title}>
            <h4 className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold">{title}</h4>
            <ul className="mt-5 space-y-3 text-sm text-ivory/60">
              {items.map((i) => (
                <li key={i}>
                  <a href="#top" className="transition hover:text-white">{i}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="rounded-xl border border-gold/30 bg-white/5 p-5 text-sm text-ivory/70">
          <span className="font-semibold text-gold">Stay safe. </span>
          Never share your PIN, password or OTP with anyone, including people who claim to work for the bank.
        </div>
      </div>

      <div className="mt-10 border-t border-white/10 px-5 py-6 text-center text-[11px] leading-relaxed text-ivory/40">
        This is an independent design concept and is not the official website of First Bank of Nigeria Limited.
      </div>
    </footer>
  );
}