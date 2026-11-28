import glow1 from "../assets/glow/hero-1.svg";
import glow2 from "../assets/glow/hero-2.svg";
import glow3 from "../assets/glow/hero-3.svg";
import glow4 from "../assets/glow/hero-4.svg";
import statusDot from "../assets/glow/status-dot.svg";
import { featuredManuscripts, hero, site } from "../content";
import { useParallax } from "../hooks";
import { Authors, Glow } from "./ui";

// Centres measured on the 1440px design frame.
const glows = [
  { src: glow1, x: "11.1%", y: 440 },
  { src: glow2, x: "90.3%", y: 640 },
  { src: glow3, x: "50.7%", y: 10 },
  { src: glow4, x: "87.5%", y: 100 },
];

export default function Hero() {
  const lights = useParallax<HTMLDivElement>(-0.25);

  return (
    <section
      id="top"
      className="gutter relative overflow-hidden bg-mist pb-24 pt-36 md:pt-44 lg:pb-30 lg:pt-50"
    >
      <div ref={lights} className="absolute inset-0" aria-hidden="true">
        {glows.map((glow) => (
          <Glow key={glow.src} {...glow} />
        ))}
      </div>

      <div className="relative flex flex-col items-center gap-8 text-center">
        <p className="glass flex items-center gap-2.5 rounded-full px-4.5 py-2.5 text-[15px] font-medium">
          <img src={statusDot} alt="" width={8} height={8} />
          {hero.kicker}
        </p>

        <h1 className="text-5xl/none font-semibold tracking-[-0.04em] sm:text-7xl/none lg:text-[96px]/[100px]">
          {hero.headline}
        </h1>

        <p className="max-w-180 text-lg/relaxed text-muted md:text-[22px]/[34px]">
          {hero.byline}
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#research"
            className="rounded-full bg-brand px-7.5 py-4.5 text-[17px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            See the research
          </a>
          <a
            href={site.huggingface}
            target="_blank"
            rel="noreferrer"
            className="glass rounded-full px-7.5 py-4.5 text-[17px] font-semibold transition-colors hover:bg-white/80"
          >
            HNE2Space on Hugging Face
          </a>
        </div>

        <ul className="grid w-full gap-5 pt-14 text-left md:grid-cols-2">
          {featuredManuscripts.map((paper, index) => (
            <li
              key={paper.title}
              className="glass flex animate-rise flex-col gap-4 rounded-[32px] p-7 motion-reduce:animate-none md:p-8"
              style={{ animationDelay: `${300 + index * 150}ms` }}
            >
              <p className="flex items-start gap-2 text-sm/5 font-semibold text-brand">
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand"
                />
                {paper.status}
              </p>
              <h2 className="text-xl/[29px] font-semibold tracking-[-0.015em] md:text-[22px]/[31px]">
                {paper.title}
              </h2>
              <div className="mt-auto flex flex-col gap-1">
                <Authors
                  value={paper.authors}
                  className="text-[15px]/6 text-muted"
                />
                {paper.note && (
                  <p className="text-sm text-faint">{paper.note}</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <p className="text-[15px] font-medium text-muted" aria-hidden="true">
          Scroll &nbsp;↓
        </p>
      </div>
    </section>
  );
}
