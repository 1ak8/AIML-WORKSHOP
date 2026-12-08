import { audience, foundations, foundationsNotes, learningTypes, pipeline } from "../data/learn";

function VennDiagram() {
  return (
    <svg viewBox="0 0 340 260" className="w-full max-w-[400px] lg:max-w-[480px]" role="img" aria-label="AI contains machine learning, which contains deep learning">
      <defs>
        <pattern id="vennDots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="rgba(30,59,224,0.22)" />
        </pattern>
      </defs>

      <ellipse cx="170" cy="132" rx="158" ry="118" fill="url(#vennDots)" stroke="#0F1A2B" strokeOpacity="0.35" strokeDasharray="4 6" />
      <ellipse cx="170" cy="138" rx="112" ry="90" fill="rgba(30,59,224,0.09)" stroke="#1E3BE0" strokeWidth="1.4" />
      <ellipse cx="170" cy="146" rx="68" ry="62" fill="rgba(255,91,53,0.16)" stroke="#FF5B35" strokeWidth="1.4" />

      <text x="20" y="26" fill="#4D5866" fontSize="10" fontFamily="Instrument Sans, sans-serif" letterSpacing="0.08em">THE FIELD</text>

      <text x="170" y="58" textAnchor="middle" fill="#0F1A2B" fontSize="16" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600">AI</text>
      <text x="246" y="180" textAnchor="middle" fill="#1E3BE0" fontSize="14" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600">ML</text>
      <text x="170" y="158" textAnchor="middle" fill="#FF5B35" fontSize="13" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600">DL</text>
    </svg>
  );
}

export default function Foundations() {
  return (
    <section id="foundations" className="relative pb-20 md:pb-28">
      <div className="shell">
        <div className="mb-10 flex flex-col justify-between gap-5 border-t border-ink/15 pt-8 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Start here</p>
            <h2 className="section-title mt-2">One field, three words</h2>
          </div>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-ink-soft md:text-right">
            AI, machine learning and deep learning are nested, not interchangeable. Get this picture
            once and the rest of the library clicks into place.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6">
          <figure className="flex flex-col justify-between rounded-2xl border border-ink/15 bg-surface p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-[19px] font-semibold tracking-tight">The nested map</h3>
              <span className="rounded-full border border-ink/15 bg-paper px-2.5 py-1 text-[11px] text-ink-soft">
                Fig. 01
              </span>
            </div>
            <div className="my-4 flex justify-center">
              <VennDiagram />
            </div>
            <figcaption className="border-t border-dashed border-ink/25 pt-4 text-[12.5px] leading-relaxed text-ink-soft">
              Every deep-learning system is ML. Every ML system is AI. The reverse is not true.
            </figcaption>
          </figure>

          <div className="grid gap-3">
            {foundations.map((entry) => (
              <article
                key={entry.key}
                className="group grid grid-cols-[56px_1fr] items-start gap-4 rounded-2xl border border-ink/15 bg-surface p-5 transition-colors hover:border-ink/35 md:grid-cols-[64px_1fr] md:p-6"
              >
                <span className="grid h-14 w-14 place-items-center rounded-xl border-[1.5px] border-ink bg-paper font-display text-[19px] font-semibold tracking-tight transition-colors group-hover:bg-coral md:h-16 md:w-16">
                  {entry.key}
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <h3 className="font-display text-[19px] font-semibold leading-tight tracking-[-0.02em]">
                      {entry.name}
                    </h3>
                    <span className="text-[12px] text-cobalt">{entry.role}</span>
                  </div>
                  <p className="mt-1.5 max-w-[52ch] text-[14px] leading-relaxed text-ink-soft">
                    {entry.body}
                  </p>
                </div>
              </article>
            ))}

            <ul className="mt-1 flex flex-wrap gap-2">
              {foundationsNotes.map((note) => (
                <li
                  key={note}
                  className="rounded-full border border-ink/12 bg-paper-deep/60 px-3 py-1.5 text-[11.5px] text-ink/75"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-10 md:mt-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-3">
              <h3 className="font-display text-[20px] font-semibold tracking-tight">
                Three ways machines learn
              </h3>
              <span className="text-[12px] text-ink-soft">One example each</span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {learningTypes.map((type) => (
                <article key={type.name} className="rounded-xl border border-ink/15 bg-surface p-4">
                  <span
                    className={`block h-1.5 w-8 rounded-full ${
                      type.accent === "coral"
                        ? "bg-coral"
                        : type.accent === "cobalt"
                          ? "bg-cobalt"
                          : "bg-ink"
                    }`}
                    aria-hidden="true"
                  />
                  <h4 className="mt-3 font-display text-[16px] font-semibold tracking-tight">
                    {type.name}
                  </h4>
                  <p className="mt-1 text-[13px] leading-snug text-ink-soft">{type.example}</p>
                  <p className="mt-3 border-t border-ink/10 pt-2.5 text-[11.5px] leading-snug text-ink/60">
                    {type.use}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-3">
              <h3 className="font-display text-[20px] font-semibold tracking-tight">
                From data to a prediction
              </h3>
              <span className="text-[12px] text-ink-soft">The loop</span>
            </div>
            <ol className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
              {pipeline.map((item, index) => (
                <li
                  key={item.step}
                  className="rounded-xl border border-ink/12 bg-paper px-3.5 py-3"
                >
                  <span className="tabular text-[11px] text-cobalt">
                    0{index + 1}
                  </span>
                  <p className="mt-1 font-display text-[14.5px] font-semibold leading-tight">
                    {item.step}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-ink-soft">{item.note}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[12.5px] leading-relaxed text-ink-soft">
              Data goes in, patterns come out. Testing on unseen examples is the step beginners skip
              — and the one that tells you if the model actually learned anything.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-ink/15 bg-paper-deep/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <p className="text-[13px] font-medium">Built for people starting from zero</p>
          <ul className="flex flex-wrap gap-2">
            {audience.map((item) => (
              <li
                key={item}
                className="rounded-full border border-ink/15 bg-surface px-3 py-1.5 text-[12px] text-ink/80"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
