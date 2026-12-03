/**
 * Text widths for the diagram kit, so the layout can fit node text to its box
 * without measuring in the browser (the first server render and the settled one
 * stay the same, and the layout checks see what the drawing draws).
 *
 * - Mono (JetBrains Mono): 0.6 em per character, as the kit has always assumed.
 * - Sans (IBM Plex Sans, weights 400 and 600): the advance of each printable
 *   ASCII character (32 to 126) in em, measured in the page (kit-fixes,
 *   2026-11-21). It runs about 1.5% wider than the browser, so it errs on the
 *   safe side. Any other character counts 0.6 em.
 */

/** IBM Plex Sans advances in em, indexed by character code minus 32. */
const PLEX_SANS_ADVANCE: Record<400 | 600, readonly number[]> = {
  400: [
    0.24, 0.28, 0.42, 0.71, 0.6, 0.93, 0.69, 0.24, 0.34, 0.34, 0.45, 0.6, 0.27, 0.4, 0.27, 0.38,
    0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.29, 0.29, 0.6, 0.6, 0.6, 0.48,
    0.89, 0.64, 0.65, 0.62, 0.67, 0.58, 0.56, 0.7, 0.71, 0.4, 0.51, 0.63, 0.5, 0.81, 0.71, 0.71,
    0.61, 0.71, 0.64, 0.58, 0.57, 0.68, 0.61, 0.89, 0.61, 0.59, 0.58, 0.32, 0.38, 0.32, 0.6, 0.57,
    0.6, 0.53, 0.58, 0.5, 0.58, 0.55, 0.32, 0.53, 0.57, 0.25, 0.25, 0.53, 0.27, 0.87, 0.57, 0.56,
    0.58, 0.58, 0.37, 0.49, 0.35, 0.57, 0.49, 0.77, 0.51, 0.5, 0.46, 0.34, 0.31, 0.34, 0.6,
  ],
  600: [
    0.24, 0.31, 0.47, 0.66, 0.6, 0.96, 0.71, 0.26, 0.34, 0.34, 0.56, 0.6, 0.3, 0.4, 0.3, 0.44,
    0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.32, 0.32, 0.6, 0.6, 0.6, 0.49,
    0.9, 0.67, 0.66, 0.64, 0.69, 0.6, 0.58, 0.71, 0.72, 0.42, 0.55, 0.68, 0.52, 0.82, 0.72, 0.71,
    0.64, 0.71, 0.66, 0.61, 0.58, 0.69, 0.64, 0.95, 0.66, 0.63, 0.6, 0.33, 0.44, 0.33, 0.6, 0.56,
    0.6, 0.56, 0.6, 0.51, 0.6, 0.56, 0.35, 0.55, 0.59, 0.28, 0.28, 0.56, 0.29, 0.89, 0.59, 0.56,
    0.6, 0.6, 0.39, 0.5, 0.37, 0.59, 0.52, 0.82, 0.54, 0.52, 0.5, 0.36, 0.38, 0.36, 0.6,
  ],
};

/** Advance (em) of a character outside the tables. */
export const FALLBACK_ADVANCE = 0.6;
/**
 * Non-ASCII characters the lessons use as separators, at the advance of the
 * ASCII mark they look like (the middle dot as the period), so a "a · b"
 * sublabel is not counted as wide as its letters.
 */
const SANS_EXTRA: Record<string, "." | "-"> = { "\u00b7": ".", "\u2013": "-" };
/** Advance (em) of every JetBrains Mono character. */
export const MONO_ADVANCE = 0.6;

export interface KitFont {
  family: "mono" | "sans";
  /** Size in viewBox units. */
  size: number;
  /** Sans only (default 400). */
  weight?: 400 | 600;
}

/** Estimated advance width of `text` in `font`, in viewBox units. */
export function textWidth(text: string, font: KitFont): number {
  if (font.family === "mono") return [...text].length * MONO_ADVANCE * font.size;
  const table = PLEX_SANS_ADVANCE[font.weight ?? 400];
  let em = 0;
  for (const raw of text) {
    const ch = SANS_EXTRA[raw] ?? raw;
    const code = ch.codePointAt(0) ?? 0;
    em += code >= 32 && code < 127 ? table[code - 32] : FALLBACK_ADVANCE;
  }
  return em * font.size;
}
