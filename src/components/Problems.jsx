import { outcomes, problems } from "../data/learn";

export default function Problems() {
  return (
    <section id="problems" className="relative pb-20 md:pb-28">
      <div className="shell">
        <div className="mb-10 flex flex-col justify-between gap-5 border-t border-ink/15 pt-8 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Why a recommender</p>
            <h2 className="section-title mt-2 max-w-[19ch]">Good content is not enough</h2>
          </div>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-ink-soft md:text-right">
            The old page was clear, but static: one fixed path for every visitor. These are the six
            problems that path created.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          <ol className="divide-y divide-ink/12 border-y border-ink/15">
            {problems.map((problem, index) => (
              <li key={problem.title} className="grid grid-cols-[36px_1fr] gap-3 py-4 sm:grid-cols-[44px_1fr]">
                <span className="tabular pt-0.5 text-[12px] text-ink/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-[16.5px] font-semibold tracking-[-0.01em]">
                    {problem.title}
                  </h3>
                  <p className="mt-1 max-w-[58ch] text-[13px] leading-relaxed text-ink-soft">
                    {problem.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-ink bg-cobalt-soft/50 p-5 md:p-6">
              <p className="text-[11px] font-semibold text-cobalt-deep">What success looks like</p>
              <dl className="mt-4 space-y-4">
                {outcomes.map((item) => (
                  <div key={item.title} className="border-t border-ink/15 pt-3 first:border-t-0 first:pt-0">
                    <dt className="font-display text-[18px] font-semibold tracking-tight">{item.title}</dt>
                    <dd className="mt-0.5 text-[12.5px] leading-relaxed text-ink-soft">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <figure className="rounded-2xl border border-ink/15 bg-surface p-5">
              <blockquote className="text-[13px] leading-relaxed text-ink/80">
                “The site has useful content, but it does not know the learner. It cannot show the
                right lesson to the right person at the right time.”
              </blockquote>
              <figcaption className="mt-3 border-t border-dashed border-ink/25 pt-2.5 text-[11px] text-ink-soft">
                The problem statement, in one paragraph
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
