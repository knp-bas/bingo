"use client";

import { FREE, columnCategory, columnHeader } from "@/lib/bingo";
import { nameFor } from "@/lib/icons";
import { IconImg } from "./IconImg";
import { BALL_COLORS } from "./NumberRoller";
import { JesusIcon } from "./JesusIcon";

interface Props {
  card: number[][];
  marks: Set<string>;
  line: [number, number][] | null;
  shake: { cell: string; n: number } | null;
  onTap: (r: number, c: number) => void;
}


export function BingoCard({ card, marks, line, shake, onTap }: Props) {
  const size = card.length;
  const inLine = new Set(line?.map(([r, c]) => `${r}-${c}`));

  return (
    <div className="w-full rounded-3xl bg-pine-2/80 border-2 border-gold/40 p-2.5 shadow-2xl backdrop-blur">
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
        {Array.from({ length: size }, (_, c) => (
          <div
            key={`h${c}`}
            className="rounded-lg text-center font-extrabold text-white py-1 leading-tight [text-shadow:0_1px_2px_rgb(0_0_0/0.4)]"
            style={{ background: BALL_COLORS[c % BALL_COLORS.length] }}
          >
            {size === 5 ? (
              <>
                <div className="text-[1.4rem]">{columnHeader(c, size)}</div>
                <div className="text-[0.55rem] font-semibold opacity-90 leading-[1.15] px-0.5">{columnCategory(c, size)}</div>
              </>
            ) : (
              <div className="text-[0.7rem] py-1 leading-[1.15] px-0.5">{columnHeader(c, size)}</div>
            )}
          </div>
        ))}
        {card.flatMap((row, r) =>
          row.map((value, c) => {
            const key = `${r}-${c}`;
            const free = value === FREE;
            const marked = free || marks.has(key);
            const color = BALL_COLORS[c % BALL_COLORS.length];
            return (
              <button
                key={`${key}-${shake?.cell === key ? shake.n : 0}`}
                onClick={() => onTap(r, c)}
                className={`relative aspect-square rounded-xl flex flex-col items-center justify-center select-none [container-type:inline-size] transition-all duration-200 active:scale-90 ${
                  marked ? "" : "bg-snow"
                } ${inLine.has(key) ? "animate-glow ring-4 ring-gold" : ""} ${shake?.cell === key ? "animate-shake" : ""}`}
                style={marked ? { background: free ? "#fff4cf" : `color-mix(in oklab, ${color} 55%, white)` } : undefined}
                aria-pressed={marked}
                aria-label={free ? "ช่องฟรี: พระเยซู" : `${nameFor(value, size)}${marked ? " มาร์กแล้ว" : ""}`}
              >
                {free ? (
                  <JesusIcon className="w-[86%] h-[86%]" />
                ) : (
                  <>
                    <span className="relative w-[66%] aspect-square">
                      <IconImg n={value} size={size} className="w-full h-full" />
                      {marked && <Stamp />}
                    </span>
                    <span className="w-full px-[3%] text-center font-semibold leading-[1.05] line-clamp-2 text-pine text-[max(8px,13cqw)]">
                      {nameFor(value, size)}
                    </span>
                  </>
                )}
              </button>
            );
          }),
        )}
      </div>
    </div>
  );
}

/** Red stamp ring + tick over a daubed icon. */
function Stamp() {
  return (
    <span aria-hidden className="absolute inset-[8%] rounded-full border-[3px] border-berry/80 animate-pop">
      <span className="absolute -right-1 -bottom-1 grid place-items-center size-5 rounded-full bg-berry text-white text-xs font-extrabold">
        ✓
      </span>
    </span>
  );
}
