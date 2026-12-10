import { useEffect, useRef } from "react";
import { lessons, topicLabels } from "../data/learn";
import { lessonContent } from "../data/lessonContent";
import { ArrowRightIcon, BookIcon, CloseIcon } from "./Icons";

export default function LessonDialog({ lesson, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  const content = lessonContent[lesson.id];
  const next = lessons.find((item) => item.id === lesson.next);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [lesson.id]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event) {
      if (event.key === "Escape") onClose();

      if (event.key === "Tab") {
        const panel = panelRef.current;
        if (!panel) return;
        const focusable = panel.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-ink/60" aria-hidden="true" onClick={onClose} />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lesson-dialog-title"
        className="relative max-h-[92dvh] w-full max-w-[760px] overflow-y-auto rounded-t-2xl border-[1.5px] border-ink bg-paper sm:max-h-[calc(100dvh-2rem)] sm:rounded-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-ink/12 bg-paper/95 px-5 py-3 backdrop-blur-sm md:px-7">
          <div className="flex items-center gap-2 text-[11.5px] text-ink-soft">
            <BookIcon className="h-3.5 w-3.5 text-cobalt" />
            Lesson · {topicLabels[lesson.topic]}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink/70 transition-colors hover:border-ink/40 hover:bg-surface hover:text-ink"
          >
            <CloseIcon />
            <span className="sr-only">Close lesson</span>
          </button>
        </div>

        <div className="px-5 py-6 md:px-7 md:py-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-cobalt/25 bg-cobalt-soft/60 px-2.5 py-1 text-[11px] font-medium text-cobalt-deep">
              {lesson.level}
            </span>
            <span className="text-[11.5px] text-ink-soft">
              {lesson.minutes} min · {lesson.format}
            </span>
          </div>

          <h3
            id="lesson-dialog-title"
            className="mt-3 font-display text-[clamp(1.8rem,4vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          >
            {lesson.title}
          </h3>

          <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-ink/85">
            {content.intro}
          </p>

          <div className="mt-6 rounded-xl border border-ink/12 bg-surface p-4 md:p-5">
            <p className="text-[11px] font-semibold text-cobalt">What you&apos;ll take away</p>
            <ul className="mt-3 space-y-2.5">
              {content.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink/80">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 border-t border-ink/15">
            <div className="grid grid-cols-[68px_1fr] gap-3 border-b border-dashed border-ink/15 py-4 sm:grid-cols-[96px_1fr] sm:gap-5">
              <div>
                <span className="tabular block font-display text-[11px] font-semibold text-coral">01</span>
                <span className="mt-0.5 block text-[12.5px] font-semibold text-ink">Example</span>
              </div>
              <p className="text-[13.5px] leading-relaxed text-ink/80">{content.example}</p>
            </div>
            <div className="grid grid-cols-[68px_1fr] gap-3 py-4 sm:grid-cols-[96px_1fr] sm:gap-5">
              <div>
                <span className="tabular block font-display text-[11px] font-semibold text-cobalt">02</span>
                <span className="mt-0.5 block text-[12.5px] font-semibold text-ink">Try it</span>
              </div>
              <p className="text-[13.5px] leading-relaxed text-ink/80">{content.practice}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 border-t border-ink/12 pt-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onClose}
              className="order-2 rounded-full px-2 py-2 text-left text-[12.5px] font-medium text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink sm:order-1"
            >
              Back to the library
            </button>

            {next && (
              <button
                type="button"
                onClick={() => onNavigate(next.id)}
                className="order-1 inline-flex items-center justify-between gap-3 rounded-full border-[1.5px] border-ink bg-ink px-4 py-2.5 text-left text-paper transition-colors hover:bg-cobalt sm:order-2"
              >
                <span>
                  <span className="block text-[10px] text-paper/60">Next lesson</span>
                  <span className="block text-[12.5px] font-semibold leading-tight">{next.title}</span>
                </span>
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
