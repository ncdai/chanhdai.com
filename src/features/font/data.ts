export const FONT = {
  name: "Dai Viet",
  version: "1.100",
  /** Built by .ncdai/fonts/release-font.py and uploaded to R2 by hand. */
  downloadUrl: "https://assets.chanhdai.com/fonts/DaiViet.zip?v=1.100",
  downloadSize: "118 KB",
  license: {
    name: "SIL Open Font License 1.1",
    url: "https://openfontlicense.org",
  },
  madeWith: {
    name: "Ductus",
    url: "https://ductus.sorenblank.com",
  },
}

// Same set as the font's cmap minus the two spaces and the combining marks
// (they only exist for decomposed text), in specimen order: uppercase,
// lowercase, figures, then the rest by code point.
export const FONT_CHARACTERS = Array.from(
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~ÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝàáâãèéêìíòóôõùúýĂăĐđĨĩıŨũƠơƯưẠạẢảẤấẦầẨẩẪẫẬậẮắẰằẲẳẴẵẶặẸẹẺẻẼẽẾếỀềỂểỄễỆệỈỉỊịỌọỎỏỐốỒồỔổỖỗỘộỚớỜờỞởỠỡỢợỤụỦủỨứỪừỬửỮữỰựỲỳỴỵỶỷỸỹ‐‑–—‘’“”…−"
)

// Copied from macOS Font Book after installing the font. Recheck it whenever
// FONT_CHARACTERS changes.
export const FONT_LANGUAGES = [
  "Asu",
  "Bemba",
  "Bena",
  "Cebuano",
  "Chiga",
  "Cornish",
  "Embu",
  "English",
  "Guadeloupean Creole",
  "Gusii",
  "Haitian Creole",
  "Ido",
  "Indonesian",
  "Interlingua",
  "Irish",
  "Iskonawa",
  "Italian",
  "Jju",
  "Kaingang",
  "Kalenjin",
  "Kamba",
  "Kikuyu",
  "Kinyarwanda",
  "Lojban",
  "Luo",
  "Luyia",
  "Machame",
  "Makhuwa-Meetto",
  "Makonde",
  "Malagasy",
  "Malay",
  "Martinican Creole",
  "Meru",
  "Morisyen",
  "Nheengatu",
  "North Ndebele",
  "Nyankole",
  "Oromo",
  "Romansh",
  "Rombo",
  "Rundi",
  "Rwa",
  "Samburu",
  "Sangu",
  "Sardinian",
  "Scottish Gaelic",
  "Shambala",
  "Shipibo-Konibo",
  "Shona",
  "Soga",
  "Somali",
  "South Ndebele",
  "Southern Sotho",
  "Sundanese",
  "Swahili",
  "Swati",
  "Taita",
  "Taroko",
  "Teso",
  "Tsonga",
  "Tswana",
  "Vietnamese",
  "Vunjo",
  "Wolastoqey",
  "Xhosa",
  "Zulu",
]

export const FONT_UNITS_PER_EM = 1000

/** Font units from OS/2, top to bottom. Ascender to descender is the line box. */
export const FONT_METRICS = [
  { name: "Ascender", value: 920 },
  { name: "Cap height", value: 705 },
  { name: "x-height", value: 524 },
  { name: "Baseline", value: 0 },
  { name: "Descender", value: -280 },
]
