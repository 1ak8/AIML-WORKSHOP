import { faqs } from "../data/learn";
import { ChevronDownIcon } from "./Icons";

export default function Faq() {
  return (
    <section id="faq" className="relative pb-20 md:pb-28">
      <div className="shell">
        <div className="grid gap-8 border-t border-ink/15 pt-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="section-title mt-2">Before you start</h2>
            <p className="mt-4 max-w-[32ch] text-[14.5px] leading-relaxed text-ink-soft">
              Honest answers to the six things beginners ask most. No prerequisites hidden in the
              footnotes.
            </p>
          </div>

          <div className="divide-y divide-ink/12 border-y border-ink/15">
            {faqs.map((item, index) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-start gap-4 py-4">
                  <span className="tabular mt-0.5 w-6 shrink-0 text-[11px] text-ink/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-[16px] font-semibold leading-snug tracking-[-0.01em]">
                    {item.q}
                  </span>
                  <ChevronDownIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink/40 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="max-w-[70ch] pb-4 pl-10 pr-8 text-[13.5px] leading-relaxed text-ink-soft">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
