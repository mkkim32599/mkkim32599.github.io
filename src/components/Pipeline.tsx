import spatialVariableTypes from "../assets/figures/spatial-variable-types.svg";
import survivalKm from "../assets/figures/survival-km.svg";
import tumorCompartments from "../assets/figures/tumor-compartments.svg";
import { Heading, Kicker } from "./ui";

// Titles are the descriptions in src/assets/figures/README.md.
const nodes = [
  {
    src: tumorCompartments,
    title:
      "Malignant density clustered into five tumor-referenced compartments (WS, TC, TE, PS, DS)",
  },
  {
    src: spatialVariableTypes,
    title:
      "The seven spatial variable types: average, coverage, ratio, interaction, clustering, distance, co-occurrence",
  },
  {
    src: survivalKm,
    title: "Kaplan-Meier curves for age alone, age + stage, and age + stage + ridge",
  },
];

// The edge between two nodes: a port at each end and an arrow in between.
// Vertical when the nodes stack, horizontal from lg up.
function Edge() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center text-brand">
      <svg width="16" height="56" viewBox="0 0 16 56" className="lg:hidden">
        <circle cx="8" cy="4" r="4" fill="currentColor" />
        <line x1="8" y1="8" x2="8" y2="44" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M3 42 8 52 13 42" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <svg width="64" height="16" viewBox="0 0 64 16" className="hidden lg:block">
        <circle cx="4" cy="8" r="4" fill="currentColor" />
        <line x1="8" y1="8" x2="52" y2="8" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M50 3 60 8 50 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

// Three HNE2Space figures drawn as connected nodes, in analysis order.
export default function Pipeline() {
  return (
    <section className="gutter flex flex-col gap-14 bg-mist py-30 lg:py-40">
      <div className="flex flex-col gap-4">
        <Kicker>HNE2Space</Kicker>
        <Heading>From compartments to survival</Heading>
      </div>

      <ol className="grid items-stretch lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {nodes.map((node, index) => [
          index > 0 && <Edge key={`edge-${index}`} />,
          <li
            key={node.src}
            className="flex flex-col overflow-hidden rounded-[32px] border-2 border-brand/15 bg-white shadow-card"
          >
            <div className="flex items-center gap-3 border-b border-divider px-6 py-4">
              <span className="flex size-8 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                {index + 1}
              </span>
              <span className="text-[15px] font-medium text-brand">HNE2Space</span>
            </div>
            <a
              href={node.src}
              target="_blank"
              rel="noreferrer"
              className="flex h-[300px] items-center justify-center p-6"
              aria-label={`${node.title}, open full size`}
            >
              <img
                src={node.src}
                alt={node.title}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </a>
            <p className="px-6 pb-7 text-[17px]/[26px] font-semibold tracking-[-0.01em]">
              {node.title}
            </p>
          </li>,
        ])}
      </ol>
    </section>
  );
}
