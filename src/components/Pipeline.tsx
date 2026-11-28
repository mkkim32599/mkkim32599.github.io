import measuredVsPredicted from "../assets/figures/webp/measured-vs-predicted.webp";
import spatialVariableTypes from "../assets/figures/spatial-variable-types.svg";
import survivalKm from "../assets/figures/survival-km.svg";
import tumorCompartments from "../assets/figures/tumor-compartments.svg";
import { Heading, Kicker } from "./ui";

// Titles are the descriptions in src/assets/figures/README.md.
// measured-vs-predicted uses the WebP, as that README recommends.
const nodes = [
  {
    src: measuredVsPredicted,
    title: "Xenium measured vs HNE2Space predicted malignant cell density",
    // The figure is labelled 0.852 for this one sample; the research card
    // quotes the test-set mean. HANDOFF.md asks for the two to be told apart.
    note: "The 0.852 on this figure is for this one sample. The mean Spearman rho for malignant cells across the test set is 0.806.",
  },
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
    title:
      "Kaplan-Meier curves for age alone, age + stage, and age + stage + ridge",
  },
];

// The edge between two nodes: a port, a dashed line and an arrow pointing
// down to the next node.
function Edge() {
  return (
    <div aria-hidden="true" className="flex justify-center text-brand">
      <svg width="16" height="56" viewBox="0 0 16 56">
        <circle cx="8" cy="4" r="4" fill="currentColor" />
        <line
          x1="8"
          y1="8"
          x2="8"
          y2="44"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M3 42 8 52 13 42"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

// Four HNE2Space figures drawn as a vertical chain of nodes, in analysis
// order: figure on the left, step and title on the right.
export default function Pipeline() {
  return (
    <section className="gutter flex flex-col gap-14 bg-mist py-30 lg:py-40">
      <div className="flex flex-col gap-4">
        <Kicker>HNE2Space</Kicker>
        <Heading>From prediction to survival</Heading>
      </div>

      <ol className="mx-auto flex w-full max-w-240 flex-col">
        {nodes.map((node, index) => [
          index > 0 && <Edge key={`edge-${index}`} />,
          <li
            key={node.src}
            className="grid overflow-hidden rounded-4xl border-2 border-brand/15 bg-white shadow-card md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
          >
            <a
              href={node.src}
              target="_blank"
              rel="noreferrer"
              className="flex h-70 items-center justify-center bg-[#fbfcfb] p-6 md:h-80 md:border-r md:border-divider"
              aria-label={`${node.title}, open full size`}
            >
              <img
                src={node.src}
                alt={node.title}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </a>
            <div className="flex flex-col gap-4 p-6 md:justify-center md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white md:size-9">
                  {index + 1}
                </span>
                <span className="text-[15px] font-medium text-brand">
                  HNE2Space
                </span>
              </div>
              <p className="text-lg/[27px] font-semibold tracking-[-0.01em] md:text-xl/[30px]">
                {node.title}
              </p>
              {node.note && (
                <p className="text-[15px]/6 text-muted">{node.note}</p>
              )}
            </div>
          </li>,
        ])}
      </ol>
    </section>
  );
}
