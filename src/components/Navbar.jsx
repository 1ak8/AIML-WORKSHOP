import { useEffect, useState } from "react";
import { navLinks } from "../data/learn";
import { CloseIcon, MenuIcon, Wordmark } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function closeOnEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          scrolled
            ? "border-b border-ink/12 bg-paper/92 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[68px] items-center justify-between gap-6">
          <a href="#top" aria-label="AI/ML Basics, back to top" className="rounded-md">
            <Wordmark />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-[14px] font-medium text-ink/70 transition-colors hover:bg-ink/[0.05] hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#lessons"
              className="hidden items-center gap-2 rounded-full border-[1.5px] border-ink bg-coral px-4 py-2 text-[13.5px] font-semibold text-ink transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#0F1A2B] active:translate-y-0 active:shadow-none sm:inline-flex"
            >
              Start learning
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink/45 hover:bg-surface lg:hidden"
            >
              <MenuIcon />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-[60] lg:hidden ${open ? "" : "pointer-events-none"}`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-x-3 top-3 rounded-2xl border-[1.5px] border-ink bg-paper p-5 transition-[opacity,transform] duration-300 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between">
            <Wordmark />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-surface"
            >
              <CloseIcon />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-6 grid gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-3.5 font-display text-lg font-medium transition-colors hover:bg-surface"
              >
                {link.label}
                <span aria-hidden="true" className="text-ink/30">
                  →
                </span>
              </a>
            ))}
          </nav>

          <a
            href="#lessons"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center rounded-full border-[1.5px] border-ink bg-coral px-5 py-3 text-[15px] font-semibold"
          >
            Start learning
          </a>
          <p className="mt-4 text-center text-[12px] text-ink-soft">
            Free · Beginner-friendly · 10 lessons
          </p>
        </div>
      </div>
    </>
  );
}
