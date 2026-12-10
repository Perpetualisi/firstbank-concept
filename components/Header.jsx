"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND, OFFICIAL_URL, nav } from "../lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <a href="#top" className="font-serif text-2xl font-semibold tracking-wide text-ivory">
            {BRAND.name}
            <span className="text-gold">.</span>
          </a>

          <nav className="hidden gap-9 md:flex">
            {nav.map(([label, href]) => (
              <a key={label} href={href} className="text-sm text-ivory/75 transition hover:text-gold">
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a
              href={OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ivory/80 transition hover:text-gold"
            >
              Sign in
            </a>
            <a
              href={OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-ink transition hover:bg-ivory"
            >
              Open account
            </a>
          </div>

          <button onClick={() => setOpen(true)} className="p-2 text-ivory md:hidden" aria-label="Open menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="h-6 w-6">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="fixed inset-0 z-[70] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-[85%] max-w-xs flex-col bg-ink shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <span className="font-serif text-2xl font-semibold text-ivory">
                  {BRAND.name}
                  <span className="text-gold">.</span>
                </span>
                <button onClick={() => setOpen(false)} className="p-2 text-ivory" aria-label="Close menu">
                  ✕
                </button>
              </div>
              <ul className="flex-1 px-5 py-3">
                {nav.map(([label, href]) => (
                  <li key={label} className="border-b border-white/10">
                    <a
                      href={href}
                      onClick={() => setOpen(false)}
                      className="block py-4 font-serif text-2xl text-ivory transition hover:text-gold"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="space-y-3 px-5 py-6">
                <a
                  href={OFFICIAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-full border border-gold py-3 text-center text-sm font-medium text-gold"
                >
                  Sign in
                </a>
                <a
                  href={OFFICIAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-full bg-gold py-3 text-center text-sm font-semibold text-ink"
                >
                  Open account
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}