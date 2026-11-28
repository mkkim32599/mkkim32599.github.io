# Figures

Converted from the PowerPoint slides exported as PDF. Each source slide was
960 x 540 pt; the surrounding whitespace is cropped to the content bounding
box, so every file here is tight to the artwork.

| File | Figure | Format | Why this format |
|---|---|---|---|
| `data-curation.png` | Data curation and H&E preprocessing overview | PNG, 2191 x 1342 | 16 embedded raster images, including H&E tissue. Vector would carry the same bitmaps and gain nothing. |
| `application-pipeline.svg` | Downstream application: TCGA-BRCA and Histominer cohorts through the model to survival and response analysis | SVG, 956 x 374 | Almost entirely vector. Only small icon thumbnails are embedded. |
| `model-architecture.svg` | Lineage-informed hierarchical multitask architecture with attention gating | SVG, 926 x 474 | Almost entirely vector, two small embedded thumbnails. |
| `tumor-compartments.png` | Malignant density clustered into five tumor-referenced compartments (WS, TC, TE, PS, DS) | PNG, 1731 x 2194 | Two density-map rasters plus a colour bar. |
| `spatial-variable-types.svg` | The seven spatial variable types: average, coverage, ratio, interaction, clustering, distance, co-occurrence | SVG, 402 x 512 | Pure vector, no embedded images at all. |
| `measured-vs-predicted.png` | Xenium measured vs HNE2Space predicted malignant cell density | PNG, 2190 x 1133 | Pure raster density maps. |
| `survival-km.svg` | Kaplan-Meier curves for age alone, age + stage, and age + stage + ridge | SVG, 876 x 382 | Pure vector, no embedded images at all. |

## Notes for whoever lays these out

**Text in the SVGs is converted to paths.** There are zero `<text>` elements,
so nothing depends on a font being installed. The tradeoff is that the text is
not selectable or editable as text, and the raw files are larger than they look.
Served with normal compression they are small: 86 KB, 78 KB, 72 KB and 31 KB
over the wire.

**The PNGs are lossless and uncompressed beyond PNG itself.** They are source
quality on purpose, 1.1 to 2.1 MB each, rendered so the longest side is about
2200 px. Compress them once the display size is settled. Palette quantisation to 256 colours takes them to roughly
400 KB each at about 1 percent RMS error, which is not visible at any
reasonable display size, so there is plenty of headroom.

**`measured-vs-predicted.png` overlaps with the existing compare slider** in
`src/components/Compare.jsx`, which shows the same measured-versus-predicted
malignant density comparison interactively using `../assets/measured.png` and
`../assets/predicted.png`. Use one or the other, not both. Note the static
figure is labelled 0.852 for that specific sample, whereas the site text quotes
a mean Spearman rho of 0.806 for malignant cells across the test set. Those are
different quantities, so do not let them sit next to each other unexplained.
