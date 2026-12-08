import { buildStack, phases, roadmap } from "../data/learn";
import { ArrowRightIcon, BookIcon, RouteIcon } from "./Icons";

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative pb-20 md:pb-28">
      <div className="shell">
        <div className="mb-10 flex flex-col justify-between gap-5 border-t border-ink/15 pt-8 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Roadmap</p>
            <h2 className="section-title mt-2 max-w-[16ch]">Your first 30 days</h2>
          </div>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-ink-soft md:text-right">
            Four weeks, ten lessons, one small project. Short enough to finish, ordered enough that
            you always know what comes next.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roadmap.map((week, index) => (
            <article
              key={week.week}
              className="group relative flex flex-col rounded-2xl border border-ink/15 bg-surface p-5 transition-colors hover:border-ink/35"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-2.5 py-1 text-[11px] font-medium">
                  <RouteIcon className="h-3 w-3 text-cobalt" />
                  {week.week}
                </span>
                <span className="tabular text-[11px] text-ink/55">
                  {String(index + 1).padStart(2, "0")} / 04
                </span>
              </div>

              <h3 className="mt-4 font-display text-[19px] font-semibold leading-tight tracking-[-0.02em]">
                {week.title}
              </h3>
              <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-ink-soft">{week.body}</p>

              <p className="mt-4 flex items-center gap-1.5 border-t border-ink/10 pt-3 text-[11.5px] text-ink/60">
                <BookIcon className="h-3.5 w-3.5" />
                {week.lessons} {week.lessons === 1 ? "lesson" : "lessons"}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-xl border border-dashed border-ink/25 px-4 py-3 text-[12.5px] text-ink-soft">
          <ArrowRightIcon className="h-4 w-4 shrink-0 text-coral" />
          <p>
            Week 4 is the check: test your small project for bias, privacy and the cases where it
            fails — not just how often it is right.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
          <div className="rounded-2xl border border-ink/15 bg-surface p-5 md:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-[20px] font-semibold tracking-tight">
                If you want to build this yourself
              </h3>
              <span className="text-[11.5px] text-ink-soft">Ship in four phases</span>
            </div>

            <ol className="mt-5 grid gap-3 sm:grid-cols-2">
              {phases.map((phase) => (
                <li key={phase.n} className="rounded-xl border border-ink/12 bg-paper px-3.5 py-3">
                  <div className="flex items-baseline gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full border border-ink/25 font-display text-[10px] font-semibold">
                      {phase.n}
                    </span>
                    <p className="font-display text-[14px] font-semibold leading-tight">{phase.name}</p>
                  </div>
                  <p className="mt-1.5 pl-7 text-[11.5px] leading-snug text-ink-soft">{phase.note}</p>
                </li>
              ))}
            </ol>

            <p className="mt-4 border-t border-dashed border-ink/25 pt-3 text-[11.5px] leading-relaxed text-ink-soft">
              Scope rule: publish the content and the two baseline feeds first. Add collaborative
              filtering only when real behaviour data justifies it.
            </p>
          </div>

          <div className="rounded-2xl border border-ink/15 bg-paper p-5 md:p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-[20px] font-semibold tracking-tight">The stack</h3>
              <span className="text-[11.5px] text-ink-soft">Boring on purpose</span>
            </div>
            <dl className="mt-4 divide-y divide-ink/10 border-t border-ink/10">
              {buildStack.map((item) => (
                <div key={item.label} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-[12px] text-ink-soft">{item.label}</dt>
                  <dd className="text-right text-[12.5px] font-medium">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[11.5px] leading-relaxed text-ink-soft">
              Content lives in one database, features are computed on a schedule, and a single API
              returns the ranked list the interface needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
