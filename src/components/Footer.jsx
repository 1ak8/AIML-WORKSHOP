import { navLinks, site } from "../data/learn";
import { Wordmark } from "./Icons";

const moreLinks = [
  { label: "The nested map", href: "#foundations" },
  { label: "Recommendation lab", href: "#recommender" },
  { label: "30-day roadmap", href: "#roadmap" },
  { label: "About the authors", href: "#about" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/15">
      <div className="shell py-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:gap-16">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-[40ch] text-[13.5px] leading-relaxed text-ink-soft">
              {site.promise} Ten lessons, four recommendation methods, and a path from zero to a
              first small project.
            </p>
            <p className="mt-4 max-w-[40ch] text-[12px] leading-relaxed text-ink/65">
              Based on the AIML Website Content & Recommendation Report by Aditya Suryawanshi and
              Mona Karale, {site.date}.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-8">
            <nav aria-label="Library">
              <p className="text-[12px] text-ink-soft">Library</p>
              <ul className="mt-3 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[14px] text-ink/75 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="More">
              <p className="text-[12px] text-ink-soft">More</p>
              <ul className="mt-3 space-y-2">
                {moreLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[14px] text-ink/75 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-ink/10 pt-5 text-[12px] text-ink-soft sm:flex-row">
          <p>
            © {site.date.slice(-4)} {site.name} · {site.kicker}
          </p>
          <a href="#top" className="transition-colors hover:text-ink">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
