import { useMemo, useState } from "react";
import { lessons, topicLabels, weights as defaultWeights } from "../data/learn";
import { ArrowRightIcon, SlidersIcon } from "./Icons";

const interests = ["ai-basics", "ml", "algorithms", "deep-learning", "ethics", "next-steps"];
const maxViews = Math.max(...lessons.map((lesson) => lesson.views));

const series = {
  content: { label: "Content match", color: "#8fa0ff" },
  collaborative: { label: "Learner behaviour", color: "#ff6b45" },
  popular: { label: "Popularity", color: "#cfc7b2" },
};

function reasonFor(top, selected) {
  if (top === "content") {
    const names = selected.map((id) => topicLabels[id]).join(" + ");
    return `Matches your interest in ${names}`;
  }
  if (top === "collaborative") return "Learners like you finished this";
  return "Most read this week";
}

export default function Recommender() {
  const [selected, setSelected] = useState(["ml"]);
  const [weights, setWeights] = useState(defaultWeights);

  function toggleInterest(id) {
    setSelected((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    );
  }

  function setWeight(key, value) {
    setWeights((previous) => ({ ...previous, [key]: Number(value) }));
  }

  const totalWeight = weights.content + weights.collaborative + weights.popular || 1;

  const ranked = useMemo(() => {
    const scored = lessons.map((lesson) => {
      const matches = selected.length
        ? lesson.topics.filter((topic) => selected.includes(topic)).length / selected.length
        : 0;

      const parts = {
        content: (weights.content / totalWeight) * matches,
        collaborative: (weights.collaborative / totalWeight) * lesson.collab,
        popular: (weights.popular / totalWeight) * (lesson.views / maxViews),
      };

      const total = parts.content + parts.collaborative + parts.popular;
      return { lesson, parts, total };
    });

    return scored.sort((a, b) => b.total - a.total).slice(0, 5);
  }, [selected, weights, totalWeight]);

  return (
    <section id="recommender" className="relative bg-ink pb-20 pt-16 text-paper md:pb-28 md:pt-20">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative shell">
        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-semibold text-coral">Recommendation lab</p>
            <h2 className="mt-2 max-w-[17ch] font-display text-[clamp(2.1rem,4vw,3.8rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              Change the weights. Watch the feed change.
            </h2>
          </div>
          <p className="max-w-[42ch] text-[14.5px] leading-relaxed text-paper/60 md:text-right">
            Same ten lessons, three signals. A new visitor leans on popularity; a returning learner
            leans on behaviour. Nothing here is a black box — every row says why it appeared.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-6">
          <div className="rounded-2xl border border-paper/15 bg-paper/[0.045] p-5 md:p-6">
            <div className="flex items-center gap-2">
              <SlidersIcon className="h-4 w-4 text-coral" />
              <h3 className="font-display text-[17px] font-semibold tracking-tight">Your interests</h3>
            </div>
            <p className="mt-1.5 text-[12px] leading-relaxed text-paper/65">
              Pick two or three. This replaces the sign-up question a new learner answers.
            </p>

            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose interests">
              {interests.map((id) => {
                const isActive = selected.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => toggleInterest(id)}
                    className={`rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                      isActive
                        ? "border-paper bg-paper text-ink"
                        : "border-paper/20 text-paper/65 hover:border-paper/50 hover:text-paper"
                    }`}
                  >
                    {topicLabels[id]}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 border-t border-paper/12 pt-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-[17px] font-semibold tracking-tight">Signal weights</h3>
                <button
                  type="button"
                  onClick={() => {
                    setWeights(defaultWeights);
                    setSelected(["ml"]);
                  }}
                  className="text-[12px] text-paper/65 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-paper"
                >
                  Reset
                </button>
              </div>

              <div className="mt-4 space-y-4">
                {[
                  { key: "content", label: "Content match" },
                  { key: "collaborative", label: "Learner behaviour" },
                  { key: "popular", label: "Popularity" },
                ].map((item) => {
                  const value = weights[item.key];
                  const share = Math.round((value / totalWeight) * 100);
                  return (
                    <div key={item.key}>
                      <div className="flex items-center justify-between gap-3">
                        <label htmlFor={`weight-${item.key}`} className="text-[12.5px] text-paper/75">
                          {item.label}
                        </label>
                        <span className="tabular text-[12px] text-paper/65">
                          {value} · {share}%
                        </span>
                      </div>
                      <input
                        id={`weight-${item.key}`}
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        value={value}
                        onChange={(event) => setWeight(item.key, event.target.value)}
                        className="weight-range mt-1.5"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-paper/15 bg-ink/60 px-3.5 py-3">
                <p className="text-[10.5px] text-paper/60">Live formula</p>
                <p className="tabular mt-1 text-[12px] leading-relaxed text-paper/80">
                  <span className="text-[#8fa0ff]">{(weights.content / totalWeight).toFixed(2)}</span>
                  {" × content + "}
                  <span className="text-[#ff8f75]">
                    {(weights.collaborative / totalWeight).toFixed(2)}
                  </span>
                  {" × behaviour + "}
                  <span className="text-[#cfc7b2]">{(weights.popular / totalWeight).toFixed(2)}</span>
                  {" × popular"}
                </p>
              </div>

              <p className="mt-4 border-t border-paper/12 pt-3.5 text-[11.5px] leading-relaxed text-paper/60">
                Weights are a starting point, not a law. For a new visitor, raise popularity. For a
                returning learner, raise behaviour. Retune only with enough real click data.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-paper/15 bg-paper/[0.045] p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-[17px] font-semibold tracking-tight">Top 5 for you</h3>
                <p className="mt-0.5 text-[12px] text-paper/65">
                  {selected.length
                    ? `Matching ${selected.length} interest${selected.length > 1 ? "s" : ""}`
                    : "No interests picked — falling back to behaviour and popularity"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {Object.entries(series).map(([key, item]) => (
                  <span key={key} className="flex items-center gap-1.5 text-[10.5px] text-paper/70">
                    <span
                      className="h-2 w-2 rounded-sm"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            <ol className="mt-4 divide-y divide-paper/10 border-t border-paper/10">
              {ranked.map((entry, index) => {
                const top = Object.entries(entry.parts).sort((a, b) => b[1] - a[1])[0][0];
                const score = Math.max(1, Math.round(entry.total * 100));

                return (
                  <li key={entry.lesson.id} className="py-3.5 first:pt-4">
                    <div className="flex items-start gap-3">
                      <span className="tabular mt-0.5 w-5 shrink-0 text-[12px] text-paper/55">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <p className="font-display text-[15.5px] font-semibold leading-snug tracking-[-0.01em]">
                            {entry.lesson.title}
                          </p>
                          <span className="tabular shrink-0 text-[13px] font-semibold text-paper/85">
                            {score}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11.5px] text-paper/60">
                          {topicLabels[entry.lesson.topic]} · {entry.lesson.level} ·{" "}
                          {entry.lesson.minutes} min
                        </p>

                        <div
                          className="mt-2 flex h-1.5 w-full gap-px overflow-hidden rounded-full bg-paper/10"
                          aria-hidden="true"
                        >
                          {Object.entries(entry.parts).map(([key, value]) =>
                            value > 0 ? (
                              <span
                                key={key}
                                style={{
                                  width: `${(value / entry.total) * 100}%`,
                                  backgroundColor: series[key].color,
                                }}
                              />
                            ) : null,
                          )}
                        </div>

                        <p className="mt-1.5 text-[11px] text-paper/65">
                          {reasonFor(top, selected)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-4 flex flex-col gap-2 border-t border-paper/12 pt-4 text-[11.5px] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
              <p>Illustrative scores over the 10 lessons in this library.</p>
              <a
                href="#compare"
                className="inline-flex items-center gap-1 font-medium text-paper/70 transition-colors hover:text-paper"
              >
                How the four methods differ
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            ["Cold start", "Popular and onboarding carry the first visit, before any behaviour exists."],
            ["Explainability", "Every row names the signal that won. Trust grows before cleverness matters."],
            ["The trade-off", "Boost popularity too far and niche lessons stop appearing. Watch coverage."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-xl border border-paper/12 bg-paper/[0.03] px-4 py-3.5">
              <p className="text-[11px] font-semibold text-coral">{title}</p>
              <p className="mt-1 text-[12px] leading-relaxed text-paper/70">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
