import DecisionCanvas from "./DecisionCanvas";
import { ArrowRightIcon, PlayIcon } from "./Icons";

export default function Demo() {
  return (
    <section id="demo" className="relative pb-20 md:pb-28">
      <div className="shell">
        <div className="grid items-center gap-8 border-t border-ink/15 pt-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
          <div>
            <p className="eyebrow">Try it yourself</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              Learning is just a boundary that moves
            </h2>
            <p className="mt-4 max-w-[42ch] text-[14.5px] leading-relaxed text-ink-soft">
              A nearest-neighbour model looks at the points closest to a question and takes a vote.
              Add a few points and watch the shaded boundary redraw itself. That is learning — much
              simpler than a neural network, but the same idea.
            </p>

            <ul className="mt-5 space-y-2 text-[13px] text-ink/75">
              {[
                "Pick a class, then click anywhere on the plot.",
                "The model updates every time you add an example.",
                "Move a point into the other colour and watch it flip.",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <PlayIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#lessons"
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt"
            >
              Read how a model learns
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          <DecisionCanvas />
        </div>
      </div>
    </section>
  );
}
