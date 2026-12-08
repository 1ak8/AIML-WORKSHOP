import { lessons, stats } from "../data/learn";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, PlayIcon } from "./Icons";

const feed = [
  { id: "how-models-learn", why: "Because you picked ML", tone: "coral" },
  { id: "neural-networks", why: "Learners like you finished this", tone: "cobalt" },
  { id: "ethics", why: "Popular this week", tone: "ink" },
].map((entry) => ({
  ...entry,
  lesson: lessons.find((lesson) => lesson.id === entry.id),
}));

const toneDot = {
  coral: "bg-coral",
  cobalt: "bg-cobalt",
  ink: "bg-ink",
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-28 md:pb-20 md:pt-36">
      <div className="paper-grid paper-grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 2xl:grid-cols-[1.12fr_0.88fr] 2xl:gap-20">
          <div className="min-w-0">
            <p className="hero-in d-1 inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-surface px-3.5 py-1.5 text-[12.5px] font-medium text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
              10 lessons · 4 methods · Dec 2026
            </p>

            <h1 className="hero-in d-2 mt-6 text-balance font-display text-[clamp(2.7rem,5.6vw,5.3rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              <span className="block">Learn AI from zero.</span>
              <span className="relative mt-1 inline-block max-w-full">
                Always know what&apos;s next.
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-coral"
                  viewBox="0 0 320 14"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10c48-5 118-7 191-6 42 .5 83 2.5 123 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="hero-in d-3 mt-7 max-w-[50ch] text-pretty text-[17px] leading-relaxed text-ink-soft md:text-[18px]">
              A beginner-first library for artificial intelligence and machine learning. Clear
              lessons, honest tags, and a recommender that tells you why it picked something.
            </p>

            <div className="hero-in d-4 mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#lessons"
                className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-ink bg-coral px-6 py-3.5 text-[15px] font-semibold text-ink transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#0F1A2B] active:translate-y-0 active:shadow-none"
              >
                Start with the basics
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href="#recommender"
                className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-ink/25 px-5 py-3 text-[15px] font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-surface"
              >
                <PlayIcon className="h-4 w-4 text-cobalt" />
                Try the recommender
              </a>
            </div>

            <ul className="hero-in d-5 mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-ink-soft">
              {["Free to read", "No maths or coding", "5–12 minute lessons"].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <CheckIcon className="h-3.5 w-3.5 text-cobalt" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-in d-4 relative min-w-0 lg:w-full lg:max-w-[760px] lg:justify-self-end lg:pl-3 2xl:max-w-[880px]">
            <div
              className="absolute -left-1 -top-5 z-20 -rotate-2 rounded-md border border-ink/25 bg-paper px-3 py-1.5 text-[11px] font-semibold text-ink-soft shadow-[2px_2px_0_0_rgba(15,26,43,0.18)]"
              aria-hidden="true"
            >
              Explain every pick
            </div>

            <div className="relative rounded-2xl border-[1.5px] border-ink bg-surface hard-edge">
              <div className="flex items-center justify-between gap-3 border-b border-ink/12 px-5 py-4">
                <div>
                  <p className="font-display text-[17px] font-semibold tracking-tight">Picked for you</p>
                  <p className="mt-0.5 text-[12px] text-ink-soft">A first feed, before any history</p>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full border border-ink/15 bg-paper px-2.5 py-1 text-[11px] font-medium text-ink-soft">
                  Live demo
                </span>
              </div>

              <ol>
                {feed.map((item, index) => (
                  <li
                    key={item.id}
                    className="group border-b border-ink/10 px-5 py-4 last:border-b-0"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="tabular mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink/20 font-display text-[11px] font-semibold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-[15.5px] font-semibold leading-tight tracking-[-0.01em]">
                          {item.lesson.title}
                        </p>
                        <p className="mt-1 text-[12px] text-ink-soft">
                          {item.lesson.level} · {item.lesson.minutes} min · {item.lesson.format}
                        </p>
                        <p className="mt-2 flex items-center gap-1.5 text-[11.5px] text-ink/70">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${toneDot[item.tone]}`}
                            aria-hidden="true"
                          />
                          {item.why}
                        </p>
                      </div>
                      <ArrowUpRightIcon className="ml-auto h-4 w-4 shrink-0 text-ink/25 transition-colors group-hover:text-ink" />
                    </div>
                  </li>
                ))}
              </ol>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/12 bg-paper/60 px-5 py-3">
                <p className="tabular text-[11px] text-ink-soft">
                  Weights · content 45 · behaviour 35 · popular 20
                </p>
                <a
                  href="#recommender"
                  className="text-[12px] font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-4 transition-colors hover:decoration-cobalt"
                >
                  Open the lab
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative shell mt-14 md:mt-20">
        <dl className="grid grid-cols-2 gap-y-6 border-y border-ink/15 py-6 sm:grid-cols-4 sm:divide-x sm:divide-ink/15">
          {stats.map((stat) => (
            <div key={stat.label} className="sm:px-6 sm:first:pl-0">
              <dt className="text-[12px] text-ink-soft">{stat.label}</dt>
              <dd className="tabular mt-1 font-display text-[30px] font-semibold leading-none tracking-[-0.03em]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
