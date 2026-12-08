import { useState } from "react";
import { lessons, topics } from "../data/learn";
import LessonDialog from "./LessonDialog";
import { ArrowUpRightIcon, ClockIcon } from "./Icons";

const levelTone = {
  Beginner: "border-cobalt/25 bg-cobalt-soft/60 text-cobalt-deep",
  Intermediate: "border-coral/35 bg-coral-soft text-[#a8341a]",
};

export default function Lessons() {
  const [active, setActive] = useState("all");
  const [openLesson, setOpenLesson] = useState(null);
  const visible = active === "all" ? lessons : lessons.filter((l) => l.topics.includes(active));
  const current = lessons.find((lesson) => lesson.id === openLesson);

  function closeLesson() {
    const id = openLesson;
    setOpenLesson(null);
    requestAnimationFrame(() => {
      document.getElementById(`lesson-trigger-${id}`)?.focus();
    });
  }

  return (
    <section id="lessons" className="relative pb-20 md:pb-28">
      <div className="shell">
        <div className="mb-9 flex flex-col justify-between gap-5 border-t border-ink/15 pt-8 md:mb-10 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">The library</p>
            <h2 className="section-title mt-2">Ten lessons, one clear path</h2>
          </div>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-ink-soft md:text-right">
            Each lesson teaches one idea, uses one example, and ends with one suggested next step.
            Filter by topic, or read them in order.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter lessons by topic">
          {topics.map((topic) => {
            const isActive = active === topic.id;
            const count =
              topic.id === "all"
                ? lessons.length
                : lessons.filter((l) => l.topics.includes(topic.id)).length;

            return (
              <button
                key={topic.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(topic.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  isActive
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 bg-surface text-ink/70 hover:border-ink/35 hover:text-ink"
                }`}
              >
                {topic.label}
                <span className={`tabular text-[11px] ${isActive ? "text-paper/50" : "text-ink/55"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {visible.map((item, index) => {
            const featured = active === "all" && index === 0;

            return (
              <article
                key={item.id}
                className={`group relative flex flex-col rounded-2xl border p-5 transition-[border-color,box-shadow,transform] duration-200 md:p-6 ${
                  featured
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 bg-surface hover:-translate-y-0.5 hover:border-ink/35 hover:shadow-[3px_3px_0_0_rgba(15,26,43,0.16)]"
                }`}
              >
                <button
                  type="button"
                  id={`lesson-trigger-${item.id}`}
                  onClick={() => setOpenLesson(item.id)}
                  aria-label={`Open lesson: ${item.title}`}
                  className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                />

                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`text-[11px] font-semibold ${
                      featured ? "text-coral" : "text-cobalt"
                    }`}
                  >
                    {topics.find((t) => t.id === item.topic)?.label}
                  </span>
                  <span
                    className={`tabular flex items-center gap-1 text-[11.5px] ${
                      featured ? "text-paper/55" : "text-ink/60"
                    }`}
                  >
                    <ClockIcon className="h-3.5 w-3.5" />
                    {item.minutes} min
                  </span>
                </div>

                <h3
                  className={`mt-3 font-display font-semibold leading-tight tracking-[-0.02em] ${
                    featured ? "text-[27px] md:text-[29px]" : "text-[19px]"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-2.5 flex-1 text-[13.5px] leading-relaxed ${
                    featured ? "text-paper/65" : "text-ink-soft"
                  }`}
                >
                  {item.summary}
                </p>

                {featured && (
                  <p className="mt-4 rounded-lg border border-paper/15 bg-paper/[0.06] px-3 py-2 text-[11.5px] text-paper/70">
                    Start here — no background needed
                  </p>
                )}

                <div
                  className={`mt-5 flex items-center justify-between gap-3 border-t pt-3.5 ${
                    featured ? "border-paper/15" : "border-ink/10"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${
                        featured ? "border-paper/25 text-paper/75" : levelTone[item.level]
                      }`}
                    >
                      {item.level}
                    </span>
                    <span className={`text-[11.5px] ${featured ? "text-paper/60" : "text-ink/60"}`}>
                      {item.format}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`grid h-8 w-8 place-items-center rounded-full border transition-colors ${
                      featured
                        ? "border-paper/25 text-paper group-hover:bg-coral group-hover:text-ink"
                        : "border-ink/15 text-ink/50 group-hover:border-ink group-hover:bg-paper group-hover:text-ink"
                    }`}
                  >
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-dashed border-ink/25 px-4 py-3.5 text-[12.5px] text-ink-soft sm:flex-row sm:items-center">
          <p>
            Every lesson stores its topic, level, format, reading time and next step — the metadata a
            recommender needs.
          </p>
          <a
            href="#recommender"
            className="shrink-0 font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt"
          >
            See how it is used
          </a>
        </div>
      </div>

      {current && (
        <LessonDialog
          lesson={current}
          onClose={closeLesson}
          onNavigate={(id) => setOpenLesson(id)}
        />
      )}
    </section>
  );
}
