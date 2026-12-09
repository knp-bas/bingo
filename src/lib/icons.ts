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
  th: string; // short Thai name, shown under the icon for calling out
}

const ICONS = {
  bauble1: { file: "bauble-1.webp", th: "บอลลายดอก" },
  bauble2: { file: "bauble-2.webp", th: "บอลแดง" },
  bauble3: { file: "bauble-3.webp", th: "บอลโบแดง" },
  baublePair: { file: "bauble.webp", th: "บอลคู่" },
  bellGold: { file: "bell-1.webp", th: "กระดิ่งทอง" },
  bellLine: { file: "bell-2.webp", th: "กระดิ่งขาว" },
  bellPairLine: { file: "bell.webp", th: "กระดิ่งคู่ขาว" },
  bellHolly: { file: "christmas-bell.webp", th: "กระดิ่งคู่ทอง" },
  bowRed: { file: "bow.webp", th: "โบแดง" },
  bowBlack: { file: "christmas-ribbon.webp", th: "โบดำ" },
  candyCane: { file: "candy-cane.webp", th: "ลูกกวาดไม้เท้า" },
  wreathBow: { file: "christmas-1.webp", th: "พวงสนโบใหญ่" },
  wreathBerry: { file: "christmas-wreath.webp", th: "พวงสนประดับ" },
  wreathLine: { file: "christmas.webp", th: "พวงสนดำ" },
  calendar: { file: "christmas-day.webp", th: "ปฏิทิน 25" },
  holly: { file: "christmas-holly.webp", th: "ฮอลลี่" },
  stockingCandy: { file: "christmas-sock-1.webp", th: "ถุงเท้าลูกกวาด" },
  stocking: { file: "christmas-sock.webp", th: "ถุงเท้าคริสต์มาส" },
  treeGifts: { file: "christmas-tree-1.webp", th: "ต้นสนของขวัญ" },
  treeLights: { file: "christmas-tree-2.webp", th: "ต้นสนพาสเทล" },
  treeSnow: { file: "christmas-tree-3.webp", th: "ต้นสนหิมะ" },
  treeLine: { file: "christmas-tree-drawing.webp", th: "ต้นสนลายเส้น" },
  treeStar: { file: "christmas-tree.webp", th: "ต้นสนไฟประดับ" },
  garland: { file: "garlands.webp", th: "โมบายคริสต์มาส" },
  garlandLine: { file: "ornaments.webp", th: "โมบายลายเส้น" },
  elf: { file: "gift-1.webp", th: "เอลฟ์" },
  giftRed: { file: "gift-box.webp", th: "ของขวัญฝาเขียว" },
  giftGreen: { file: "gift.webp", th: "ของขวัญโบเขียว" },
  gingerLine: { file: "gingerbread-man-1.webp", th: "คุกกี้ขาว" },
  gingerBowtie: { file: "gingerbread-man-2.webp", th: "คุกกี้โบแดง" },
  ginger: { file: "gingerbread-man.webp", th: "คุกกี้น้ำตาล" },
  beanie: { file: "hat-1.webp", th: "หมวกไหมพรม" },
  santaHat: { file: "hat.webp", th: "หมวกซานต้า" },
  santaHatBig: { file: "santa-hat.webp", th: "หมวกคริสต์มาส" },
  cocoa: { file: "hot-chocolate.webp", th: "โกโก้ร้อน" },
  house: { file: "house.webp", th: "บ้านขนม" },
  letter: { file: "letter.webp", th: "การ์ดคริสต์มาส" },
  market: { file: "market.webp", th: "ซุ้มคริสต์มาส" },
  penguin: { file: "penguin.webp", th: "เพนกวิน" },
  reindeer: { file: "reindeer.webp", th: "กวางเรนเดียร์" },
  snowGlobe: { file: "snow-globe.webp", th: "ลูกแก้วหิมะ" },
  snowflakeBlack: { file: "snowflake-1.webp", th: "เกล็ดหิมะดำ" },
  snowflakeBlue: { file: "snowflake.webp", th: "เกล็ดหิมะฟ้า" },
  snowmanHat: { file: "snowman-1.webp", th: "สโนว์แมนหมวกดำ" },
  snowman: { file: "snowman.webp", th: "สโนว์แมนหมวกแดง" },
  shootingStar: { file: "star-1.webp", th: "ดาวตก" },
  starBlue: { file: "star.webp", th: "ดาวฟ้า" },
  snowflakeGold: { file: "tree-toys.webp", th: "ดาวทอง" },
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
    cat("ของประดับ & กระดิ่ง", [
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
    cat("กระดิ่ง & ของขวัญ", ["bellGold", "bellLine", "bellPairLine", "bellHolly", "giftRed", "giftGreen", "letter", "calendar", "candyCane"]),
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
