import { site } from "../data/learn";
import { ArrowRightIcon, ArrowUpRightIcon, BookIcon } from "./Icons";

export default function AboutCta() {
  return (
    <section id="about" className="relative pb-20 md:pb-28">
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div className="rounded-2xl border border-ink/15 bg-surface p-6 md:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <p className="eyebrow">About this library</p>
              <span className="text-[11px] text-ink-soft">{site.date}</span>
            </div>

            <p className="mt-4 max-w-[48ch] font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.025em]">
              Content first. Recommendation second. A clever ranker cannot save a weak lesson.
            </p>
            <p className="mt-3 max-w-[54ch] text-[13.5px] leading-relaxed text-ink-soft">
              This site turns the AIML Website Content & Recommendation Report into something a
              beginner can actually use: ten tagged lessons, a visible recommendation layer, and a
              path from the first definition to a small project.
            </p>

            <div className="mt-6 grid gap-3 border-t border-ink/12 pt-5 sm:grid-cols-2">
              {site.authors.map((author) => (
                <div key={author.name} className="rounded-xl border border-ink/12 bg-paper px-4 py-3">
                  <p className="font-display text-[15px] font-semibold tracking-tight">{author.name}</p>
                  <p className="mt-0.5 text-[11.5px] text-ink-soft">{author.role}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-ink-soft">
              <a
                href="#recommender"
                className="inline-flex items-center gap-1 font-medium text-cobalt hover:underline"
              >
                Recommendation methods
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="#roadmap"
                className="inline-flex items-center gap-1 font-medium text-cobalt hover:underline"
              >
                Build roadmap
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border-[1.5px] border-ink bg-ink p-6 text-paper md:p-8">
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-3 py-1.5 text-[11px] text-paper/70">
                <BookIcon className="h-3.5 w-3.5 text-coral" />
                Start with lesson one
              </span>
              <p className="mt-5 font-display text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                Six minutes to your first real answer.
              </p>
              <p className="mt-3 max-w-[36ch] text-[13.5px] leading-relaxed text-paper/70">
                What AI is, why it is not a robot, and where the field is actually heading. No maths,
                no coding, no sign-up.
              </p>
            </div>

            <div className="relative mt-8">
              <a
                href="#lessons"
                className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-ink bg-coral px-5 py-3 text-[14.5px] font-semibold text-ink transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#F2EEE2] active:translate-y-0 active:shadow-none"
              >
                Open the lessons
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <p className="mt-3 text-[11.5px] text-paper/70">
                Free · Beginner-friendly · Works on a phone
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
