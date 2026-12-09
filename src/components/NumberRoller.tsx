"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { columnOf } from "@/lib/bingo";
import { nameFor } from "@/lib/icons";
import { IconImg, usePreloadIcons } from "./IconImg";
import { playReveal, playTick } from "@/lib/sound";
import { burst } from "@/lib/confetti";

/** One ornament colour per card column. */
export const BALL_COLORS = ["#d7263d", "#2fb15b", "#e0a922", "#3f8fd8", "#a9b8c2", "#9b3fbf"];

/** Ornament diameter per variant, indexed by how many are shown at once (1-4). */
const DIAMETERS = {
  hero: ["min(42vh, 32vw)", "min(30vh, 21vw)", "min(22vh, 14vw)", "min(21vh, 15vw)"],
  large: ["190px", "140px", "112px", "112px"],
  compact: ["60px", "50px", "42px", "40px"],
} as const;

interface Props {
  roundId: number | null;
  calls: number[];
  lastBatch: number;
  size: number;
  maxNumber: number;
  rollEndsAt: number | null;
  rollDurationMs: number;
  rollCount: number;
  variant: keyof typeof DIAMETERS;
  /** Show each icon's Thai name under its ornament (for calling out). */
  names?: boolean;
  sound?: boolean;
  fx?: boolean;
}

/**
 * The drawn ornaments. While the server is "rolling" each one flicks through
 * random remaining icons, slowing down near the end; when the real draw arrives
 * the batch (1-4 icons) pops in, with optional sound + confetti.
 */
export function NumberRoller({
  roundId,
  calls,
  lastBatch,
  size,
  maxNumber,
  rollEndsAt,
  rollDurationMs,
  rollCount,
  variant,
  names,
  sound,
  fx,
}: Props) {
  const [spinValues, setSpinValues] = useState<number[]>([]);
  usePreloadIcons(size);
  const [revealKey, setRevealKey] = useState(0);
  const seen = useRef<{ roundId: number | null; count: number } | null>(null);
  const soundRef = useRef(sound);
  soundRef.current = sound;

  const remaining = useMemo(() => {
    const used = new Set(calls);
    const out: number[] = [];
    for (let n = 1; n <= maxNumber; n++) if (!used.has(n)) out.push(n);
    return out;
  }, [calls, maxNumber]);
  const remainingRef = useRef(remaining);
  remainingRef.current = remaining;

  const rolling = rollEndsAt !== null;

  // Spin loop.
  useEffect(() => {
    if (!rollEndsAt) {
      setSpinValues([]);
      return;
    }
    const startAt = rollEndsAt - rollDurationMs;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      const pool = remainingRef.current;
      const p = Math.min(1, Math.max(0, (Date.now() - startAt) / rollDurationMs));
      setSpinValues(Array.from({ length: rollCount }, () => pool[Math.floor(Math.random() * pool.length)] ?? 0));
      if (soundRef.current) playTick(p);
      // Ease-out: fast flips at the start, slower right before the reveal.
      timer = setTimeout(step, 45 + 160 * p * p);
    };
    step();
    return () => clearTimeout(timer);
  }, [rollEndsAt, rollDurationMs, rollCount]);

  // Reveal detection: new calls arrived in the same round after first render.
  useEffect(() => {
    const prev = seen.current;
    seen.current = { roundId, count: calls.length };
    if (!prev || prev.roundId !== roundId || calls.length <= prev.count) return;
    setRevealKey((k) => k + 1);
    if (soundRef.current) playReveal();
    if (fx) void burst();
  }, [roundId, calls.length, fx]);

  const shown: (number | null)[] = rolling
    ? spinValues.length
      ? spinValues
      : Array(rollCount).fill(null)
    : calls.length
      ? calls.slice(-Math.max(1, lastBatch))
      : [null];

  const count = Math.min(4, Math.max(1, shown.length));
  const d = DIAMETERS[variant][count - 1];
  const twoByTwo = count === 4 && variant !== "compact";

  return (
    <div
      className={twoByTwo ? "grid grid-cols-2 gap-x-[6%] gap-y-2 place-items-center" : "flex items-end justify-center gap-[3%]"}
      aria-live="polite"
      aria-label={rolling ? "กำลังสุ่ม" : shown[0] ? `ออก: ${shown.map((n) => (n ? nameFor(n, size) : "")).join(", ")}` : "ยังไม่มีการสุ่ม"}
    >
      {shown.map((n, i) => {
        const color = n ? BALL_COLORS[columnOf(n, size) % BALL_COLORS.length] : "#4c6b5d";
        return (
          <div
            key={i}
            className={`flex flex-col items-center ${variant === "compact" ? "flex-1 min-w-0 basis-0" : "shrink-0"}`}
            style={{ ["--d" as string]: d }}
          >
            <div
              className="ball grid place-items-center"
              style={{ width: d, height: d, marginTop: `calc(${d} * 0.16)`, ["--ball" as string]: color }}
            >
              <div
                key={rolling ? "spin" : `r${revealKey}`}
                className={`ball-face grid place-items-center leading-none ${!rolling && revealKey ? "animate-pop" : ""}`}
                style={{
                  width: "calc(var(--d) * 0.66)",
                  height: "calc(var(--d) * 0.66)",
                  animationDelay: `${i * 110}ms`,
                }}
              >
                {n ? <IconImg n={n} size={size} className="w-[80%] h-[80%]" /> : <span className="font-extrabold" style={{ fontSize: "calc(var(--d) * 0.3)" }}>?</span>}
              </div>
            </div>
            {names && (
              <span
                className={`mt-[0.4em] font-semibold text-center ${
                  variant === "compact" ? "text-[0.7rem] leading-tight max-w-full" : "whitespace-nowrap"
                } ${rolling ? "opacity-0" : ""}`}
                style={variant === "compact" ? undefined : { fontSize: `max(0.8rem, calc(${d} * 0.11))` }}
              >
                {n ? nameFor(n, size) : " "}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
