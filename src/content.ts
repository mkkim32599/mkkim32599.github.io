// Portrait options. Swap which one `hero.photoSrc` points at to change the
// hero photo. Both are pre-cropped to 4:5 with the camera rotation baked in.
import portrait1 from "./assets/portrait-1.jpg";
// eslint-disable-next-line no-unused-vars
import portrait2 from "./assets/portrait-2.jpg";

// Single place to edit every piece of text on the site.
// Facts here are copied from grad-app/profile/master-cv-20261113.md and
// grad-app/profile/publications.md. Keep those files as the source of truth:
// if a number or a manuscript status changes there, change it here too.

export const site = {
  name: "Minkyung Kim",
  role: "Research Associate, Sanghyuk Lee Lab",
  university: "Ewha Womans University",
  affiliation: "Ewha Womans University, Seoul",
  email: "mkkim032599@gmail.com",
  huggingface: "https://huggingface.co/mkkim032599/HNE2Space",
};

export const nav = [
  { label: "Research", href: "#research" },
  { label: "Publications", href: "#publications" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  kicker: "Spatial pathology / Computational oncology",
  // The headline is the name because the intro below already states the
  // research question. An earlier tagline, "Reading the spatial organization
  // of tumors from routine histology", said the same thing twice.
  headline: site.name,
  byline: `${site.role}, ${site.university}`,
  intro: [
    "I am a computational biologist trained at Ewha Womans University (M.S. in Bio-Information Science, Dr. Sanghyuk Lee's lab), working at the intersection of computational pathology, spatial omics, and cancer immunology. My research focuses on turning routine H&E histology slides into interpretable, biologically grounded maps of the tumor microenvironment, bridging the gap between algorithmic benchmarks and clinical utility.",
    "Most recently, I developed HNE2Space (currently under revision at npj Precision Oncology) to infer spatially resolved immune and tumor neighborhoods directly from pathology images. Having come to computation through biology, I value close collaboration with pathologists to ensure models answer clinically meaningful questions, and I am committed to lowering barriers into quantitative biomedicine and supporting women in STEM leadership.",
  ],
  // Set to portrait2 to use the other graduation photo, or null for the
  // dashed placeholder.
  photoSrc: portrait1,
  photoAlt: "Minkyung Kim in Ewha Womans University graduation regalia",
};

// The two manuscripts shown in the hero, in place of the stat cards. Worded
// exactly as Minkyung supplied them; the Publications section keeps its own
// entries for the same papers.
export const featuredManuscripts = [
  {
    title:
      "HNE2Space: Virtual spatial mapping of the tumor microenvironment from H&E histology to decipher determinants of cancer prognosis and therapy response.",
    status:
      "Submitted to npj Precision Oncology, August 2026; major revision invited, in progress.",
    authors: "Kim M, Kang MJ, Park JH, Lee S.",
    note: null,
  },
  {
    title:
      "Spatial transcriptomics–supervised deep learning enables single-cell mapping of tumor immune architecture from routine histology.",
    status:
      "Submitted to Nature Communications, June 2026; major revision invited, in progress.",
    authors:
      "Kang MJ†, Park JH†, Kim M, Park HI, Yoo SY, Hyeon J, Jung S, Yu J, Moon J, Han H, Park WY, Lee S.",
    note: "† Equal contribution.",
  },
];

export const education = [
  {
    degree: "M.S. in Bio-Information Science",
    school: "Ewha Womans University, Seoul, Republic of Korea",
    years: "2024-2026",
    detail: "GPA 4.19 / 4.3. Advisor: Sanghyuk Lee, Ph.D.",
  },
  {
    degree: "B.S. in Life Science, double major in Bio-Information Science",
    school: "Ewha Womans University, Seoul, Republic of Korea",
    years: "2019-2024",
    detail: "GPA 3.83 / 4.3",
  },
  {
    degree: "Exchange Student",
    school: "Wesleyan College, USA",
    years: "2022-2023",
    detail: "Two semesters, A grades in all coursework",
  },
];

export const researchIntro = {
  kicker: "Research overview",
  heading: "From a stained slide to a map you can test",
  body: [
    "Spatial transcriptomics can show exactly where each cell type sits inside a tumor, but it is expensive and it consumes tissue. H&E histology, by contrast, already exists for almost every cancer patient. My work asks how much of that spatial organization can be recovered from the H&E slide alone, and whether what is recovered carries clinically meaningful biology.",
    "Answering that takes two steps that are usually treated separately. The first is prediction: train a model on spatial transcriptomics so it can estimate cell-type density directly from image patches. The second is interpretation: convert those predicted maps into variables a biologist can reason about, such as how much two cell populations overlap, how far immune cells sit from the tumor boundary, and how clustered they are. I built both halves and tested them against survival data and pathologist annotations.",
  ],
};

export const projects = [
  {
    title: "HNE2Space",
    period: "2024-present",
    role: "Lead researcher and first author",
    subtitle:
      "Spatial transcriptomics-supervised mapping of the tumor microenvironment from H&E",
    summary: [
      "HNE2Space infers the spatial organization of the tumor microenvironment from routine H&E histology, using spatial transcriptomic supervision to get past the limited cellular specificity of conventional immune infiltration analysis. I curated roughly 10 million single cells and 497,000 histology patches from 35 Xenium samples across eight organs, registered each Xenium sample to its paired H&E slide, and generated quantile-normalized density labels for eleven cell types, with training, validation, and test data separated at the sample level across three held-out partitions.",
      "The model is a lineage-informed hierarchical multitask architecture with attention gating, so that related cell populations share representations. Benchmarking CNN backbones against pathology foundation models favored the foundation models, and with a fixed CONCH encoder the hierarchical design beat both flat multitask and single-task heads. Against four published histology-to-cell-type methods on a fixed 12-sample test set of 221,259 patches, HNE2Space led on ten of the eleven matched cell-type comparisons and was comparable on the eleventh, reaching a mean Spearman rho of 0.452 across eleven cell types, 0.806 for malignant cells and 0.560 for macrophages, against 0.077 to 0.237 for the competing methods.",
      "Prediction alone is not the point. I engineered a library of 314 spatial variables across five tumor-referenced compartments, covering abundance, co-localization, proximity, clustering, and heterogeneity. In TCGA-BRCA, a ridge Cox model over those variables raised the concordance index for event-free survival from 0.655 using age and stage to 0.677 in 884 patients with 179 events, under nested cross-validation with out-of-fold scoring. The weights spread across the library rather than concentrating in a few variables, with the ten largest accounting for 7.5 percent of the total.",
      "I also checked that the structures the model finds are real. On TCGA-LUSC, benchmarking against published pathologist annotations across 8 slides and 469,547 patches raised patch-level F1 from 0.098 to 0.421 and recovered 319 of 367 annotated tertiary lymphoid structures. Against Xenium cell coordinates on 13 sections, detection reached precision 0.772, recall 0.816 and F1 0.794 with a median centroid offset of 26 micrometers, and produced zero calls on five slides that contained no reference aggregate.",
    ],
    stats: [
      { value: "10M", label: "single cells curated" },
      { value: "497K", label: "histology patches" },
      { value: "314", label: "spatial variables" },
      { value: "0.806", label: "Spearman rho, malignant cells" },
    ],
    link: { label: "Model and tools on Hugging Face", href: site.huggingface },
  },
  {
    title: "Spatial quantification of tumor-infiltrating lymphocytes",
    period: "2025",
    role: "Lead researcher, poster first author",
    subtitle: "Patch-level TIL density across nine organs, applied to TCGA",
    summary: [
      "This project models intratumoral lymphocyte, stromal lymphocyte, and tumor cell density at the patch level, using 202,605 patches from 24 Xenium samples across nine organs. Tumor compartments are defined by Delaunay triangulation with a 100 micrometer boundary margin, which is what makes the intratumoral and stromal distinction operational rather than visual.",
      "Benchmarked CNNs reached task-specific Spearman correlations of 0.813 for intratumoral TILs, 0.801 for stromal TILs, and 0.804 for tumor cells. Applying the models to TCGA cohorts showed favorable survival associations with immune abundance in lung adenocarcinoma, and contrasting associations for stromal versus infiltrating lymphocytes in colon adenocarcinoma. I presented this work at SITC 2025.",
    ],
    stats: [
      { value: "202,605", label: "patches" },
      { value: "9", label: "organs" },
      { value: "0.813", label: "Spearman rho, intratumoral TILs" },
    ],
    link: null,
  },
  {
    // Copied from the Nature Communications manuscript and the HNE2Cell
    // poster entries below; figures/README.md ties figure1.webp (HNE2Cell)
    // to that manuscript. No period: the CV gives none for this project.
    title: "HNE2Cell",
    period: null,
    role: "Co-author",
    subtitle:
      "A vision transformer model for cell type prediction from histology images using pathology foundation models and spatial single-cell transcriptomics",
    summary: [
      "This paper maps tumor immune architecture at single-cell resolution from routine histology, supervising deep learning models with spatial transcriptomics.",
      "Supervision of that kind only works if the two modalities line up. A Xenium section and an H&E section of the same tissue have to be aligned closely enough that a single cell measured in one can be matched to the right place in the other. I built the registration pipeline that makes that correspondence possible, combining slide-level VALIS alignment, patch-level affine refinement, and SSIM-based quality control to reject patch pairs that fail to register.",
    ],
    stats: [],
    link: null,
  },
];

export const figure = {
  kicker: "HNE2Space, Figure 3",
  heading: "Measured against predicted",
  caption:
    "Drag to compare the same tissue region. The left side is malignant cell density measured by Xenium. The right side is the density predicted by HNE2Space from the H&E image alone. Yellow indicates higher relative density, purple lower.",
  leftLabel: "Xenium, measured",
  rightLabel: "H&E, predicted",
};

export const manuscripts = [
  {
    authors: "Kim M, Kang MJ, Park JH, Lee S.",
    title:
      "HNE2Space: Virtual spatial mapping of the tumor microenvironment from H&E histology to decipher determinants of cancer prognosis and therapy response.",
    venue: "npj Precision Oncology",
    status: "Submitted August 2026. Major revision, revision in progress.",
    tag: "First author",
    note: null,
    // Shown in place of a link to the paper, which is not public yet.
    summary: [
      "Spatial transcriptomics can show exactly where each cell type sits inside a tumor, but it is expensive and it consumes tissue. H&E histology is generated for nearly every cancer patient. This paper asks how much of that spatial picture survives the translation from one to the other.",
      "HNE2Space is trained on paired Xenium and H&E data to predict the density of eleven cell types for every image patch, using a lineage-informed hierarchical multitask architecture on top of a pathology foundation model encoder. The predicted maps are then converted into 314 interpretable spatial variables describing abundance, co-localization, proximity, clustering, and heterogeneity across five tumor-referenced compartments.",
      "The paper reports three things. The predictions outperform four published histology-to-cell-type methods on ten of eleven matched cell-type comparisons on a held-out test set, and are comparable on the eleventh. The spatial variables add prognostic information beyond age and stage in TCGA-BRCA under nested cross-validation. And the tissue structures the model finds agree with published pathologist annotations and with Xenium cell coordinates, including on slides that contain no such structure, where the model correctly calls none.",
    ],
  },
  {
    authors:
      "Kang MJ†, Park JH†, Kim M, Park HI, Yoo SY, Hyeon J, Jung S, Yu J, Moon J, Han H, Park WY, Lee S.",
    title:
      "Spatial transcriptomics–supervised deep learning enables single-cell mapping of tumor immune architecture from routine histology.",
    venue: "Nature Communications",
    status:
      "Submitted June 2026. Major revision, revision in progress. † Equal contribution.",
    tag: "Co-author",
    note: "My contribution: the Xenium to H&E registration pipeline, combining slide-level VALIS alignment, patch-level affine refinement, and SSIM-based quality control for single-cell correspondence.",
    summary: [
      "This paper maps tumor immune architecture at single-cell resolution from routine histology, supervising deep learning models with spatial transcriptomics.",
      "Supervision of that kind only works if the two modalities line up. A Xenium section and an H&E section of the same tissue have to be aligned closely enough that a single cell measured in one can be matched to the right place in the other. I built the registration pipeline that makes that correspondence possible, combining slide-level VALIS alignment, patch-level affine refinement, and SSIM-based quality control to reject patch pairs that fail to register.",
    ],
  },
];

export const presentations = [
  {
    authors: "Kim M, Lee S.",
    title:
      "AI-powered spatial quantification of TILs for pan-cancer prognostic stratification.",
    venue:
      "Poster 1097, Society for Immunotherapy of Cancer Annual Meeting, National Harbor, MD, USA, November 5-9, 2025. J Immunother Cancer 2025;13(Suppl 2):A1249.",
    presenter: "Presented by Minkyung Kim.",
    publishedAs:
      "Published as \u201cAI-powered spatial quantification of intratumoral TILs for pan-cancer prognostic stratification.\u201d",
    tag: "First author",
    poster: "posters/SITC2025_TIL_Kim.pdf",
    doi: "10.1136/jitc-2025-sitc2025.1097",
  },
  {
    authors: "Park HI, Kim M, Lee S.",
    title:
      "Investigating single-nucleus correspondence between H&E and imaging-based spatial transcriptomics incorporating alignment quality control in breast cancer.",
    venue:
      "Poster 335P, ESMO AI and Digital Oncology Congress, CityCube Messe Berlin, Berlin, Germany, November 16-18, 2026. ESMO Real World Data Digit Oncol 2026;14:101143.",
    presenter: "Presented by Hae In Park.",
    tag: "Second author",
    poster: "posters/ESMOAI2026_nucleus_correspondence_335P.pdf",
    doi: "10.1016/j.esmorw.2026.101143",
  },
  {
    authors: "Kang MJ, Park JH, Kim M, Park WY, Lee S.",
    title:
      "HNE2Cell: A vision transformer model for cell type prediction from histology images using pathology foundation models and spatial single-cell transcriptomics.",
    venue:
      "Poster 1096, Society for Immunotherapy of Cancer Annual Meeting, National Harbor, MD, USA, November 5-9, 2025. J Immunother Cancer 2025;13(Suppl 2):A1248.",
    presenter: "Presented by Min Ji Kang.",
    publishedAs: "Published under the model\u2019s earlier name, Hist2Cell.",
    tag: "Co-author",
    poster: null,
    doi: "10.1136/jitc-2025-sitc2025.1096",
  },
  {
    authors: "Lee S, Kang MJ, Park JH, Kim M, Park WY.",
    title:
      "HNE2Cell: A vision transformer model for cell type prediction from histology images using pathology foundation models and spatial single-cell transcriptomics.",
    venue:
      "Poster 3056eP, ESMO Congress, Messe Berlin, Berlin, Germany, October 17-21, 2025. Ann Oncol 2025;36(Suppl 2):S1477.",
    presenter: "Presented by Sanghyuk Lee.",
    publishedAs: "Published under the model\u2019s earlier name, Hist2Cell.",
    tag: "Co-author",
    poster: "posters/ESMO2025_HNE2Cell_3056eP.pdf",
    doi: "10.1016/j.annonc.2025.08.3669",
  },
  {
    authors: null,
    title: "AI-Powered Histopathology at the Single-Cell Level.",
    venue:
      "Oral presentation, Korea Genome Organization Annual Meeting, Republic of Korea, February 5, 2026.",
    presenter: "Presented by Sanghyuk Lee. Contributing author.",
    tag: "Co-author",
    poster: null,
    doi: null,
  },
  {
    authors: null,
    title:
      "AI-Powered Histopathology: Dissecting the Tumor Microenvironment to Predict Patient Response Using Spatial Single-Cell and H&E Images.",
    venue:
      "Oral presentation, Cold Spring Harbor Laboratory Asia Conference, China, October 20, 2026.",
    presenter: "Presented by Sanghyuk Lee. Contributing author.",
    tag: "Co-author",
    poster: null,
    doi: null,
  },
];

export const skillGroups = [
  {
    name: "Programming",
    items: ["Python", "R", "C", "Bash / Linux"],
  },
  {
    name: "Machine learning",
    items: [
      "PyTorch",
      "CNNs",
      "Pathology foundation models",
      "Hierarchical multitask learning",
      "Attention-based multiple-instance learning",
    ],
  },
  {
    name: "Computational biology",
    items: [
      "Xenium spatial transcriptomics",
      "InSituType",
      "Bulk RNA-seq",
      "WGS variant analysis",
    ],
  },
  {
    name: "Image and statistical analysis",
    items: [
      "Whole-slide registration",
      "Stain normalization",
      "Spatial statistics",
      "Cox regression",
      "Survival analysis",
      "Nested cross-validation",
      "Permutation testing",
      "Batch-effect quantification",
    ],
  },
  {
    name: "Computing",
    items: ["Slurm", "Multi-GPU training", "Docker", "TensorBoard"],
  },
];

export const coursework = [
  "Data Structures",
  "Computer Algorithms",
  "Regression Analysis",
  "Linear and Matrix Algebra",
];

export const interests = {
  heading: "What I want to do",
  items: [
    "Genomics foundation model",
    "Proteomics foundation model",
    "Batch correction method",
    "Multi-omics foundation model",
    "Neuro disease",
    "Digestive disease",
    "Cancer",
    "Therapy response",
    "Quantifying uncertainty",
    "Wet-lab experimentation",
  ],
};

export const contact = {
  kicker: "Contact",
  heading: "Get in touch",
  body: "I am applying to Ph.D. programs in computational biology and biomedical data science. If my work overlaps with yours, I would be glad to hear from you.",
};
