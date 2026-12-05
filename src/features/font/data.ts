export const FONT = {
  name: "Dai Viet",
  version: "1.000",
  /** Built by .ncdai/fonts/release-font.py and uploaded to R2 by hand. */
  downloadUrl: "https://assets.chanhdai.com/fonts/DaiViet.zip",
  license: {
    name: "SIL Open Font License 1.1",
    url: "https://openfontlicense.org",
  },
  madeWith: {
    name: "Ductus",
    url: "https://ductus.sorenblank.com",
  },
}

// Same set as the font's cmap minus the two spaces, in specimen order:
// uppercase, lowercase, figures, then the rest by code point.
export const FONT_CHARACTERS = Array.from(
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~‐‑–—‘’“”…−"
)

export const FONT_UNITS_PER_EM = 1000

/** Font units from OS/2, top to bottom. Ascender to descender is the line box. */
export const FONT_METRICS = [
  { name: "Ascender", value: 920 },
  { name: "Cap height", value: 705 },
  { name: "x-height", value: 524 },
  { name: "Baseline", value: 0 },
  { name: "Descender", value: -280 },
]
