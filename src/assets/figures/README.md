# Figures

Converted from the PowerPoint slides exported as PDF. Each source slide was
960 x 540 pt; the surrounding whitespace is cropped to the content bounding
box, so every file here is tight to the artwork.

All seven are SVG. See "Why everything is SVG" below if you are wondering
about the ones that are mostly photographs.

| File | Figure | Size | Embedded bitmaps |
|---|---|---|---|
| `data-curation.svg` | Data curation and H&E preprocessing overview | 862 x 528 | 20 |
| `model-architecture.svg` | Lineage-informed hierarchical multitask architecture with attention gating | 926 x 474 | 2 |
| `measured-vs-predicted.svg` | Xenium measured vs HNE2Space predicted malignant cell density | 866 x 448 | 3 |
| `tumor-compartments.svg` | Malignant density clustered into five tumor-referenced compartments (WS, TC, TE, PS, DS) | 418 x 530 | 4 |
| `spatial-variable-types.svg` | The seven spatial variable types: average, coverage, ratio, interaction, clustering, distance, co-occurrence | 402 x 512 | 0 |
| `application-pipeline.svg` | Downstream application: TCGA-BRCA and Histominer cohorts through the model to survival and response analysis | 956 x 374 | 28 |
| `survival-km.svg` | Kaplan-Meier curves for age alone, age + stage, and age + stage + ridge | 876 x 382 | 0 |
| `registration-pipeline.svg` | Xenium to H&E registration: slide-level VALIS alignment, Reinhard colour normalisation, patch-level registration and QC, alignment with Xenium nuclei | 960 x 466 | 58 |

Transfer sizes with normal gzip, which is what a browser actually downloads:

| File | Raw | Over the wire |
|---|---|---|
| `spatial-variable-types.svg` | 149 KB | 31 KB |
| `survival-km.svg` | 784 KB | 72 KB |
| `model-architecture.svg` | 259 KB | 78 KB |
| `application-pipeline.svg` | 373 KB | 86 KB |
| `tumor-compartments.svg` | 267 KB | 155 KB |
| `data-curation.svg` | 599 KB | 303 KB |
| `measured-vs-predicted.svg` | 787 KB | 572 KB |

## Why everything is SVG

Three of these figures are mostly bitmaps: tissue images and density maps.
The obvious call is PNG. That was tried first and it was wrong, because the
bitmaps inside the source PDFs are small. The largest is 905 x 1008, most are
around 500 x 500. Rendering the whole figure to a 2200 px PNG upsamples them,
storing interpolated pixels that carry no information:

| Figure | As PNG at 2200 px | As SVG, gzipped |
|---|---|---|
| `data-curation` | 1517 KB | 303 KB |
| `measured-vs-predicted` | 1096 KB | 572 KB |
| `tumor-compartments` | 2135 KB | 155 KB |

SVG also keeps the titles, legends, colour bar numbers and scale bars as real
vectors, so they stay sharp at any display size, while the photographic parts
are carried through at their original resolution and compression. Smaller and
sharper, so there was no reason to keep the PNGs.

Each file was checked by rendering it in headless Chrome and comparing against
the PDF pixel for pixel. Correlations are 0.964 to 0.988 with mean differences
of 1.4 to 7.3 out of 255, which is antialiasing.

## Notes for whoever lays these out

**Text is converted to paths.** There are zero `<text>` elements in any file,
so nothing depends on a font being installed. The tradeoff is that the text is
not selectable or editable as text.

**`measured-vs-predicted.svg` overlaps with the existing compare slider** in
`src/components/Compare.jsx`, which shows the same measured-versus-predicted
malignant density comparison interactively using `../assets/measured.png` and
`../assets/predicted.png`. Use one or the other, not both. Note the static
figure is labelled 0.852 for that specific sample, whereas the site text quotes
a mean Spearman rho of 0.806 for malignant cells across the test set. Those are
different quantities, so do not let them sit next to each other unexplained.

**`measured-vs-predicted.svg` is the one heavy file** at 572 KB over the wire,
because its two density maps are the largest bitmaps in the set and they are
noisy, which compresses badly. If it ends up on the page, load it lazily.

## WebP alternatives

`webp/` holds a WebP version of every figure, quality 92, longest side about
2200 px. They exist because raster formats are easier to drop into a layout
and because the choice between SVG and WebP depends on the display size, which
only the layout knows. Pick per figure.

Measured, gzip applied to the SVGs since that is what a browser downloads:

| Figure | SVG | WebP 2200 px | WebP 1400 px | Lighter at 1400 px |
|---|---|---|---|---|
| `spatial-variable-types` | **31 KB** | 161 KB | 94 KB | SVG, by 3.1x |
| `survival-km` | 68 KB | 106 KB | 60 KB | about equal |
| `model-architecture` | 75 KB | 143 KB | 77 KB | about equal |
| `application-pipeline` | 84 KB | 120 KB | 65 KB | about equal |
| `tumor-compartments` | 155 KB | 321 KB | 172 KB | about equal |
| `data-curation` | 302 KB | 360 KB | 169 KB | WebP, by 1.8x |
| `measured-vs-predicted` | 573 KB | 422 KB | **212 KB** | WebP, by 2.7x |

Two clear calls, and the rest is a toss-up:

- `spatial-variable-types` should stay **SVG**. It is pure vector with no
  embedded bitmaps, so SVG is three times lighter and stays sharp at any zoom.
- `measured-vs-predicted` should be **WebP**. It is almost entirely bitmap, so
  the vector advantage barely applies and SVG is carrying 573 KB.

For the other five the sizes are within about 30 percent of each other. SVG is
the safer default there because it does not go soft on a high density display
or if someone zooms, but WebP is fine if you are sizing them below 1400 px and
want simpler assets.

WebP compression error is 0.9 to 2.7 out of 255 for every figure except
`measured-vs-predicted`, which is 8.2 because its density maps are noisy. Still
not visible at normal size, but that is the one to check by eye if you use it.

### `webp/figure1.webp`

Separate from the seven above. This is page 1 of the manuscript figure set,
2200 x 1789, 287 KB, showing the HNE2Cell pipeline in four panels: data and
supervision, the hybrid molecular annotation pipeline, hierarchical labels, and
model transfer and outputs. The "Fig. 1" label from the manuscript page is
included in the crop; say the word if you want it removed.

Two things to settle before this one goes on the page. It belongs to the
Nature Communications manuscript, which is **under review and not published**,
so the usual preprint and sharing rules apply. And Minkyung is third author on
that paper, behind two co-first authors, so it is worth checking with them
before it appears on a personal site. Neither is a technical problem, but
neither is the kind of thing to decide during layout.

### `registration-pipeline`

Added later than the other seven, from its own slide. It is the pipeline
Minkyung built for the Nature Communications paper, which the site currently
describes in one sentence of prose and nothing else, so it is a strong
candidate for the co-author entry in the publications section.

**Use the WebP for this one.** The slide is built from 56 bitmaps that are
tiny: the largest is 145 x 136 and most are around 30 x 30. Past a render
width of about 1333 px every extra pixel is interpolation, so the WebP is
capped at 1400 px rather than the 2200 px used elsewhere. At that size it is
139 KB against 207 KB for the SVG, and the SVG's vector advantage is limited
to the labels.

Either way, do not display it much wider than about 1400 px. The source
bitmaps cannot support it and the tissue thumbnails will go soft.

| Format | Size | On disk |
|---|---|---|
| `webp/registration-pipeline.webp` | 1400 x 680 | 139 KB |
| `registration-pipeline.svg` | 960 x 466 | 207 KB gzipped |
