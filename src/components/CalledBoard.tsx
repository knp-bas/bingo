import { columnHeader, columnRange } from "@/lib/bingo";
import { nameFor } from "@/lib/icons";
import { IconImg } from "./IconImg";
import { BALL_COLORS } from "./NumberRoller";

/** Every icon in play, one row per card column, with drawn ones lit up. */
export function CalledBoard({ size, calls, lastBatch = 1 }: { size: number; calls: number[]; lastBatch?: number }) {
  const called = new Set(calls);
  const latest = new Set(calls.slice(-Math.max(1, lastBatch)));
  const [, perEnd] = columnRange(0, size);

  return (
    <div className="grid gap-1 w-full" style={{ gridTemplateColumns: `minmax(2.6em, auto) repeat(${perEnd}, minmax(0, 1fr))` }}>
      {Array.from({ length: size }, (_, col) => {
        const [a] = columnRange(col, size);
        const color = BALL_COLORS[col % BALL_COLORS.length];
        return [
          <div
            key={`h${col}`}
            className="grid place-items-center rounded-md font-extrabold text-white px-1 [text-shadow:0_1px_2px_rgb(0_0_0/0.4)]"
            style={{ background: color, fontSize: size === 5 ? "1.1em" : "0.62em" }}
          >
            {columnHeader(col, size)}
          </div>,
          ...Array.from({ length: perEnd }, (_, i) => {
            const n = a + i;
            const on = called.has(n);
            return (
              <div
                key={n}
                className={`aspect-square flex flex-col items-center justify-center rounded-md transition-all duration-500 @container ${
                  on ? "scale-100" : "bg-white/5 scale-90 opacity-30 grayscale"
                } ${latest.has(n) ? "ring-4 ring-gold animate-pop" : ""}`}
                style={on ? { background: `color-mix(in oklab, ${color} 45%, white)` } : undefined}
              >
                <IconImg n={n} size={size} className="w-[82%] h-[82%] @min-[44px]:w-[58%] @min-[44px]:h-[58%]" />
                <span className="hidden @min-[44px]:line-clamp-2 w-full px-[3%] text-center font-semibold leading-[1.05] line-clamp-2 text-[17cqw]">
                  {nameFor(n, size)}
                </span>
              </div>
            );
          }),
        ];
      })}
    </div>
  );
}
