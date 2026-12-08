import { approaches, differences, sharedTraits, similarity } from "../data/learn";

const isHybrid = (id) => id === "hybrid";

export default function Approaches() {
  return (
    <section id="compare" className="relative pb-20 pt-20 md:pb-28 md:pt-24">
      <div className="shell">
        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Recommendation approaches</p>
            <h2 className="section-title mt-2">
              <span className="block">Four ways to pick</span>
              <span className="block">the next lesson</span>
            </h2>
          </div>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-ink-soft md:text-right">
            Popular asks the crowd. Content-based asks what is similar. Collaborative asks what
            people like you did. Hybrid asks all three at once.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
          {approaches.map((method, index) => {
            const hybrid = isHybrid(method.id);
            return (
              <article
                key={method.id}
                className={`flex flex-col rounded-2xl border p-5 md:p-6 ${
                  hybrid
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 bg-surface"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className={`tabular text-[11px] ${hybrid ? "text-coral" : "text-ink/55"}`}>
                      0{index + 1}
                    </span>
                    <h3 className="mt-1 font-display text-[24px] font-semibold leading-none tracking-[-0.025em]">
                      {method.name}
                    </h3>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[10.5px] font-medium ${
                      hybrid
                        ? "border-paper/25 text-paper/70"
                        : "border-ink/15 bg-paper text-ink-soft"
                    }`}
                  >
                    {hybrid ? "Production choice" : "Baseline"}
                  </span>
                </div>

                <p
                  className={`mt-3 text-[14px] font-medium ${
                    hybrid ? "text-paper/90" : "text-ink"
                  }`}
                >
                  “{method.question}”
                </p>
                <p
                  className={`mt-1.5 text-[13.5px] leading-relaxed ${
                    hybrid ? "text-paper/60" : "text-ink-soft"
                  }`}
                >
                  {method.body}
                </p>

                <dl className="mt-5 grid grid-cols-1 gap-2.5 border-t border-dashed pt-4 sm:grid-cols-2" style={{ borderColor: hybrid ? "rgba(242,238,226,0.22)" : "rgba(15,26,43,0.2)" }}>
                  <div>
                    <dt className={`text-[10.5px] ${hybrid ? "text-paper/60" : "text-ink/55"}`}>
                      Signals
                    </dt>
                    <dd className={`mt-0.5 text-[12px] ${hybrid ? "text-paper/75" : "text-ink/75"}`}>
                      {method.signals}
                    </dd>
                  </div>
                  <div>
                    <dt className={`text-[10.5px] ${hybrid ? "text-paper/60" : "text-ink/55"}`}>
                      Main limit
                    </dt>
                    <dd className={`mt-0.5 text-[12px] ${hybrid ? "text-paper/75" : "text-ink/75"}`}>
                      {method.limit}
                    </dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div className="rounded-2xl border border-ink/15 bg-surface p-5 md:p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[20px] font-semibold tracking-tight">
                How similarity is measured
              </h3>
              <span className="text-[11.5px] text-ink-soft">The engine underneath</span>
            </div>
            <dl className="mt-4 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
              {similarity.map((measure) => (
                <div key={measure.name} className="border-t border-ink/10 pt-2.5">
                  <dt className="text-[13.5px] font-semibold">{measure.name}</dt>
                  <dd className="mt-0.5 text-[12px] leading-relaxed text-ink-soft">{measure.body}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 border-t border-ink/10 pt-3 text-[12px] leading-relaxed text-ink-soft">
              Similarity answers “how close is this?”. The method answers “close in what — words,
              behaviour, or crowd choice?”.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-ink/15 bg-paper p-5">
              <h3 className="font-display text-[16px] font-semibold tracking-tight">Where they agree</h3>
              <ul className="mt-3 space-y-2">
                {sharedTraits.map((item) => (
                  <li key={item} className="flex gap-2 text-[12.5px] leading-snug text-ink-soft">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-cobalt" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-ink/10 pt-3 text-[11px] leading-snug text-ink-soft">
                Shared yardstick: precision, recall and catalogue coverage.
              </p>
            </div>
            <div className="rounded-2xl border border-ink/15 bg-paper p-5">
              <h3 className="font-display text-[16px] font-semibold tracking-tight">Where they split</h3>
              <ul className="mt-3 space-y-2">
                {differences.map((item) => (
                  <li key={item.name} className="text-[12.5px] leading-snug text-ink-soft">
                    <span className="font-semibold text-ink">{item.name}</span> — {item.body}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-ink/10 pt-3 text-[11px] leading-snug text-ink-soft">
                No method is wrong. Each one has a blind spot.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-ink/15">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/15 bg-surface px-5 py-3.5">
            <h3 className="font-display text-[17px] font-semibold tracking-tight">
              Side by side
            </h3>
            <p className="text-[11.5px] text-ink-soft">Same data, different questions</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="bg-paper-deep/50 text-[11px] text-ink-soft">
                  <th scope="col" className="px-5 py-2.5 font-medium">Approach</th>
                  <th scope="col" className="px-5 py-2.5 font-medium">What it compares</th>
                  <th scope="col" className="px-5 py-2.5 font-medium">Cold start</th>
                  <th scope="col" className="px-5 py-2.5 font-medium">Explainability</th>
                  <th scope="col" className="px-5 py-2.5 font-medium">Main weakness</th>
                </tr>
              </thead>
              <tbody>
                {approaches.map((method) => (
                  <tr
                    key={method.id}
                    className={`border-t border-ink/10 text-[12.5px] ${
                      isHybrid(method.id) ? "bg-cobalt-soft/30" : "bg-surface/40"
                    }`}
                  >
                    <th scope="row" className="whitespace-nowrap px-5 py-3 font-semibold">
                      {method.name}
                    </th>
                    <td className="px-5 py-3 text-ink-soft">{method.question}</td>
                    <td className="px-5 py-3">{method.coldStart}</td>
                    <td className="px-5 py-3">{method.explain}</td>
                    <td className="px-5 py-3 text-ink-soft">{method.weakness}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="border-t border-ink/10 bg-surface px-5 py-2.5 text-[11px] text-ink-soft md:hidden">
            Swipe sideways to compare all five columns
          </p>
        </div>

        <blockquote className="mt-8 max-w-[62ch] text-[15px] leading-relaxed text-ink-soft">
          <span className="font-display text-[19px] font-semibold text-ink">
            Similarity is not strategy.
          </span>{" "}
          Two lessons can be close in wording and still be the wrong next step. A useful
          recommender combines what an item means, what people did, and what the crowd chose.
        </blockquote>
      </div>
    </section>
  );
}
