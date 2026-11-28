import { coursework, interests, skillGroups } from "../content";
import { Heading, Kicker } from "./ui";

const groups = [
  ...skillGroups,
  { name: "Relevant coursework", items: coursework },
];

// One row per kind of skill: its subheading on the left, its items on the
// right. Rows grow with their content, so uneven groups never leave holes.
export default function Toolkit() {
  return (
    <section
      id="skills"
      className="gutter flex flex-col items-center gap-14 py-30 lg:py-40"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <Kicker>Skills and coursework</Kicker>
        <Heading>What I work with</Heading>
      </div>

      <div className="w-full rounded-4xl bg-mist px-6 py-2 md:rounded-[40px] md:px-12 md:py-4">
        {groups.map((group, index) => (
          <div
            key={group.name}
            className="grid gap-x-10 gap-y-5 border-t border-line/70 py-8 first:border-t-0 md:grid-cols-[13rem_1fr] md:py-10 lg:grid-cols-[16rem_1fr]"
          >
            <div className="flex items-baseline gap-4 md:pt-2">
              <span
                aria-hidden="true"
                className="text-sm font-semibold tabular-nums text-faint"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl/7 font-semibold tracking-[-0.015em] text-brand">
                {group.name}
              </h3>
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-white px-4.5 py-2.5 text-[15px]/5 font-medium shadow-[0_1px_2px_rgb(15_51_31/6%)] ring-1 ring-brand/8"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative w-full overflow-hidden rounded-4xl bg-forest px-6 py-10 md:rounded-[40px] md:px-12 md:py-12">
        <div className="flex flex-col gap-6 md:flex-row md:gap-10">
          <h3 className="shrink-0 text-xl/7 font-semibold tracking-[-0.015em] text-mint md:w-52 md:pt-2 lg:w-[16rem]">
            {interests.heading}
          </h3>
          <ul className="flex flex-wrap gap-2.5">
            {interests.items.map((item) => (
              <li
                key={item}
                className="glass-dark rounded-full px-4.5 py-2.5 text-[15px]/5 font-medium text-white"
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
