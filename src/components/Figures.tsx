import modelArchitecture from "../assets/figures/model-architecture.svg";
import applicationPipeline from "../assets/figures/webp/application-pipeline.webp";
import figure1 from "../assets/figures/webp/figure1.webp";
import { Heading, Kicker } from "./ui";

// Titles are the descriptions in src/assets/figures/README.md.
// data-curation and registration-pipeline sit on the research cards;
// measured-vs-predicted, tumor compartments, spatial variable types and
// survival curves have their own section (Pipeline.tsx).
const figures = [
  {
    src: applicationPipeline,
    project: "HNE2Space",
    title:
      "Downstream application: TCGA-BRCA and Histominer cohorts through the model to survival and response analysis",
  },
  {
    src: figure1,
    project: "HNE2Cell",
    title:
      "The HNE2Cell pipeline: data and supervision, the hybrid molecular annotation pipeline, hierarchical labels, and model transfer and outputs",
  },
  {
    src: modelArchitecture,
    project: "HNE2Space",
    title:
      "Lineage-informed hierarchical multitask architecture with attention gating",
  },
];

// A row of cards that scrolls sideways inside the vertical page.
export default function Figures() {
  return (
    <section className="flex flex-col gap-14 py-30 lg:py-40">
      <div className="gutter flex items-end justify-between gap-6">
        <div className="flex flex-col gap-4">
          <Kicker>HNE2Space and HNE2Cell</Kicker>
          <Heading>Figures</Heading>
        </div>
      </div>

      <ul className="gutter flex snap-x snap-mandatory scroll-px-[max(var(--gutter-min),calc((100%-70rem)/2))] gap-6 overflow-x-auto pb-2 scrollbar-thin">
        {figures.map((figure, index) => (
          <li
            key={figure.src}
            className={`flex w-[min(520px,85vw)] shrink-0 snap-start flex-col overflow-hidden rounded-[36px] ${
              index % 2 ? "bg-[#eef0ec]" : "bg-[#e4efe8]"
            }`}
          >
            <div className="flex h-85 items-center justify-center p-8">
              <img
                src={figure.src}
                alt={figure.title}
                loading="lazy"
                className="max-h-full max-w-full rounded-xl bg-white object-contain"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2.5 px-9 pb-10 pt-1">
              <p className="text-[15px] font-medium text-brand">
                {figure.project}
              </p>
              <p className="text-[22px]/[30px] font-semibold tracking-[-0.01em]">
                {figure.title}
              </p>
              <a
                href={figure.src}
                target="_blank"
                rel="noreferrer"
                className="mt-auto pt-3 text-base font-semibold text-brand hover:underline"
              >
                Open full size&nbsp; ↗
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
