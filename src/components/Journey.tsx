import { useLayoutEffect, useRef } from "react";
import glow1 from "../assets/glow/journey-1.svg";
import glow2 from "../assets/glow/journey-2.svg";
import glow3 from "../assets/glow/journey-3.svg";
import { education } from "../content";
import { usePinProgress } from "../hooks";
import { Glow, Kicker } from "./ui";

// Centres measured on the 1440px design frame.
const glows = [
  { src: glow1, x: "81.3%", y: 470 },
  { src: glow2, x: "5.6%", y: 780 },
  { src: glow3, x: "51.4%", y: 1000 },
];

// End year of each stop, e.g. "2024-2026" -> 2026.
const years = education.map((item) => Number(item.years.split("-").pop()));
const last = education.length - 1;

// The section is several screens tall and its content is pinned, so the page
// looks still while you scroll. Scrolling moves from one stop to the next:
// the big year counts toward the next stop's year and the card list slides so
// the current stop stays in view.
export default function Journey() {
  const [section, progress] = usePinProgress<HTMLElement>();
  const list = useRef<HTMLOListElement>(null);

  const position = progress * last; // 0..last, fractional between stops
  const from = Math.floor(position);
  const to = Math.min(last, from + 1);
  const year = Math.round(years[from] + (years[to] - years[from]) * (position - from));

  // Slide the list by the part that doesn't fit in its window.
  useLayoutEffect(() => {
    const el = list.current;
    const frame = el?.parentElement;
    if (!el || !frame) return;
    const overflow = Math.max(0, el.scrollHeight - frame.clientHeight);
    el.style.transform = `translate3d(0, ${-progress * overflow}px, 0)`;
  }, [progress]);

  return (
    <section
      ref={section}
      className="relative bg-night"
      style={{ height: `${100 + last * 80}vh` }}
    >
      <div className="sticky top-0 h-dvh overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0">
          {glows.map((glow) => (
            <Glow key={glow.src} {...glow} />
          ))}
        </div>

        <div className="gutter relative grid h-full grid-rows-[auto_1fr] gap-8 pb-10 pt-28 lg:grid-cols-[400px_1fr] lg:grid-rows-1 lg:items-center lg:gap-20 lg:pb-16">
          <div className="flex flex-col gap-3 lg:gap-5">
            <Kicker dark>Education</Kicker>
            <p
              aria-hidden="true"
              className="bg-linear-to-b from-white to-[#8fe3ad] bg-clip-text text-[80px]/none font-bold tabular-nums tracking-[-0.06em] text-transparent lg:text-[168px]/[160px]"
            >
              {year}
            </p>
            <div className="hidden h-1 w-40 overflow-hidden rounded-sm bg-white/15 lg:block">
              <div
                className="h-full bg-mint"
                style={{ width: `${(position / last) * 100}%` }}
              />
            </div>
          </div>

          <div className="relative min-h-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_24px,black_calc(100%-24px),transparent)] lg:max-h-full">
            <ol ref={list} className="flex flex-col gap-6 py-3 will-change-transform">
              {education.map((item, index) => {
                const distance = Math.min(1, Math.abs(index - position));
                return (
                  <li
                    key={item.degree + item.years}
                    className="flex flex-col gap-2.5 rounded-[32px] border border-white/18 px-7 py-8 backdrop-blur-[20px] md:px-10 md:py-9"
                    style={{
                      backgroundColor: `rgb(255 255 255 / ${16 - distance * 8}%)`,
                      opacity: 1 - distance * 0.4,
                      transform: `scale(${1 - distance * 0.03})`,
                    }}
                  >
                    <p className="text-[15px] font-semibold text-mint">{item.years}</p>
                    <h3 className="text-2xl/tight font-semibold tracking-[-0.015em] text-white md:text-[30px]/[37px]">
                      {item.degree}
                    </h3>
                    <p className="text-lg/[27px] font-medium text-[#d5e3da]">{item.school}</p>
                    <p className="text-[17px]/[27px] text-[#a9b9af]">{item.detail}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
