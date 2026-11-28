import dataCuration from "./assets/figures/data-curation.svg";
import registrationPipeline from "./assets/figures/webp/registration-pipeline.webp";

// Figures shown on the research cards and in the project sheet, keyed by
// project title. Alt text is the description in assets/figures/README.md.
// registration-pipeline uses the WebP, as that README recommends.
// width/height are the files' intrinsic sizes, so the page reserves the
// space before the lazy image loads and in-page jumps land where they aim.
export const projectFigures: Record<
  string,
  { src: string; alt: string; width: number; height: number }
> = {
  HNE2Space: {
    src: dataCuration,
    alt: "Data curation and H&E preprocessing overview",
    width: 862,
    height: 528,
  },
  HNE2Cell: {
    src: registrationPipeline,
    alt: "Xenium to H&E registration: slide-level VALIS alignment, Reinhard colour normalisation, patch-level registration and QC, alignment with Xenium nuclei",
    width: 1400,
    height: 680,
  },
};
