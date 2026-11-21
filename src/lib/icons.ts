// Christmas icon set (images from Flaticon, in /public/icons as 256px WebP).
//
// The game works with numbers internally (1..size × perColumn); each number
// maps to one icon here, purely for display. Every card column is one category,
// and look-alike icons (e.g. the gingerbread men) share a column so players only
// have to tell them apart within that column.
//
// 48 icons in total: 4×4 uses all 48 (12 per column), 5×5 uses 45 (9 per column).
// To add icons: drop a 256px .webp in public/icons, add it to ICONS, and put it in a layout.

export interface Icon {
  file: string; // file name in /public/icons
  th: string; // Thai name, shown to the host for calling out
}

const ICONS = {
  bauble1: { file: "bauble-1.webp", th: "ลูกบอลลายเขียว" },
  bauble2: { file: "bauble-2.webp", th: "ลูกบอลแดง" },
  bauble3: { file: "bauble-3.webp", th: "ลูกบอลลายทอง" },
  baublePair: { file: "bauble.webp", th: "ลูกบอลแขวนคู่" },
  bellGold: { file: "bell-1.webp", th: "ระฆังทอง" },
  bellLine: { file: "bell-2.webp", th: "ระฆังลายเส้น" },
  bellPairLine: { file: "bell.webp", th: "ระฆังคู่ลายเส้น" },
  bellHolly: { file: "christmas-bell.webp", th: "ระฆังคู่ใบฮอลลี่" },
  bowRed: { file: "bow.webp", th: "โบว์แดง" },
  bowBlack: { file: "christmas-ribbon.webp", th: "โบว์ดำ" },
  candyCane: { file: "candy-cane.webp", th: "ไม้เท้าลูกกวาด" },
  wreathBow: { file: "christmas-1.webp", th: "พวงหรีดโบว์แดง" },
  wreathBerry: { file: "christmas-wreath.webp", th: "พวงหรีดเบอร์รี่" },
  wreathLine: { file: "christmas.webp", th: "พวงหรีดลายเส้น" },
  calendar: { file: "christmas-day.webp", th: "ปฏิทินวันที่ 25" },
  holly: { file: "christmas-holly.webp", th: "ใบฮอลลี่" },
  stockingCandy: { file: "christmas-sock-1.webp", th: "ถุงเท้ามีลูกกวาด" },
  stocking: { file: "christmas-sock.webp", th: "ถุงเท้าแดง" },
  treeGifts: { file: "christmas-tree-1.webp", th: "ต้นคริสต์มาสกับของขวัญ" },
  treeLights: { file: "christmas-tree-2.webp", th: "ต้นคริสต์มาสประดับไฟ" },
  treeSnow: { file: "christmas-tree-3.webp", th: "ต้นสนมีหิมะ" },
  treeLine: { file: "christmas-tree-drawing.webp", th: "ต้นสนลายเส้น" },
  treeStar: { file: "christmas-tree.webp", th: "ต้นคริสต์มาสดาวทอง" },
  garland: { file: "garlands.webp", th: "สายประดับดาว" },
  garlandLine: { file: "ornaments.webp", th: "สายประดับลายเส้น" },
  elf: { file: "gift-1.webp", th: "เอลฟ์" },
  giftRed: { file: "gift-box.webp", th: "กล่องของขวัญแดง" },
  giftGreen: { file: "gift.webp", th: "กล่องของขวัญเขียว" },
  gingerLine: { file: "gingerbread-man-1.webp", th: "คุกกี้ขิงลายเส้น" },
  gingerBowtie: { file: "gingerbread-man-2.webp", th: "คุกกี้ขิงผูกโบว์" },
  ginger: { file: "gingerbread-man.webp", th: "คุกกี้ขิงกระดุมแดง" },
  beanie: { file: "hat-1.webp", th: "หมวกไหมพรม" },
  santaHat: { file: "hat.webp", th: "หมวกแดง" },
  santaHatBig: { file: "santa-hat.webp", th: "หมวกแดงขนฟู" },
  cocoa: { file: "hot-chocolate.webp", th: "โกโก้ร้อน" },
  house: { file: "house.webp", th: "บ้านขนมปังขิง" },
  letter: { file: "letter.webp", th: "จดหมาย" },
  market: { file: "market.webp", th: "ร้านตลาดคริสต์มาส" },
  penguin: { file: "penguin.webp", th: "เพนกวิน" },
  reindeer: { file: "reindeer.webp", th: "กวางเรนเดียร์" },
  snowGlobe: { file: "snow-globe.webp", th: "ลูกแก้วหิมะ" },
  snowflakeBlack: { file: "snowflake-1.webp", th: "เกล็ดหิมะดำ" },
  snowflakeBlue: { file: "snowflake.webp", th: "เกล็ดหิมะฟ้า" },
  snowmanHat: { file: "snowman-1.webp", th: "ตุ๊กตาหิมะใส่หมวก" },
  snowman: { file: "snowman.webp", th: "ตุ๊กตาหิมะ" },
  shootingStar: { file: "star-1.webp", th: "ดาวตก" },
  starBlue: { file: "star.webp", th: "ดาวสีฟ้า" },
  snowflakeGold: { file: "tree-toys.webp", th: "เกล็ดหิมะสีทอง" },
} satisfies Record<string, Icon>;

type Key = keyof typeof ICONS;

export interface IconCategory {
  label: string;
  icons: Icon[];
}

const cat = (label: string, keys: Key[]): IconCategory => ({ label, icons: keys.map((k) => ICONS[k]) });

/** Column layouts per card size. Every column in a layout has the same number of icons. */
export const LAYOUTS: Record<number, IconCategory[]> = {
  4: [
    cat("ต้นไม้ & พวงหรีด", [
      "treeGifts", "treeLights", "treeSnow", "treeLine", "treeStar", "wreathBow",
      "wreathBerry", "wreathLine", "holly", "garland", "garlandLine", "baublePair",
    ]),
    cat("ของประดับ & ระฆัง", [
      "bauble1", "bauble2", "bauble3", "snowflakeGold", "starBlue", "shootingStar",
      "bowRed", "bowBlack", "bellGold", "bellLine", "bellPairLine", "bellHolly",
    ]),
    cat("ของขวัญ & หิมะ", [
      "giftRed", "giftGreen", "letter", "calendar", "candyCane", "snowflakeBlue",
      "snowflakeBlack", "snowmanHat", "snowman", "snowGlobe", "penguin", "reindeer",
    ]),
    cat("ขนม & บ้าน", [
      "gingerLine", "gingerBowtie", "ginger", "cocoa", "house", "market",
      "elf", "beanie", "santaHat", "santaHatBig", "stockingCandy", "stocking",
    ]),
  ],
  5: [
    cat("ต้นไม้", ["treeGifts", "treeLights", "treeSnow", "treeStar", "wreathBow", "wreathBerry", "wreathLine", "holly", "garland"]),
    cat("ของประดับ", ["bauble1", "bauble2", "bauble3", "baublePair", "snowflakeGold", "starBlue", "shootingStar", "bowRed", "bowBlack"]),
    cat("ระฆัง & ของขวัญ", ["bellGold", "bellLine", "bellPairLine", "bellHolly", "giftRed", "giftGreen", "letter", "calendar", "candyCane"]),
    cat("ฤดูหนาว", ["snowflakeBlue", "snowflakeBlack", "snowmanHat", "snowman", "snowGlobe", "penguin", "reindeer", "beanie", "stocking"]),
    cat("ขนม & บ้าน", ["gingerLine", "gingerBowtie", "ginger", "cocoa", "house", "market", "elf", "santaHat", "santaHatBig"]),
  ],
};

export function perColumn(size: number) {
  return LAYOUTS[size]?.[0].icons.length ?? 12;
}

/** Icon for a drawn/card number in an N×N game, or null if out of range (e.g. an old round). */
export function iconFor(n: number, size: number): Icon | null {
  const layout = LAYOUTS[size];
  if (!layout || n < 1) return null;
  const per = perColumn(size);
  return layout[Math.floor((n - 1) / per)]?.icons[(n - 1) % per] ?? null;
}

export function nameFor(n: number, size: number) {
  return iconFor(n, size)?.th ?? `#${n}`;
}

export function iconSrc(icon: Icon) {
  return `/icons/${icon.file}`;
}

/** Every icon file, for preloading so draws pop in instantly. */
export function allIconSrcs(size: number) {
  return [...(LAYOUTS[size] ?? []).flatMap((c) => c.icons.map(iconSrc)), "/icons/free.webp"];
}
