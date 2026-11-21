"use client";

import { MAX_DRAW_COUNT } from "@/lib/bingo";

/** Segmented 1-4 picker: how many icons one press of "สุ่ม" draws. */
export function DrawCountPicker({
  value,
  onChange,
  className,
}: {
  value: number;
  onChange: (n: number) => void;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      <span className="text-white/70 whitespace-nowrap">สุ่มทีละ</span>
      <div className="flex rounded-full bg-black/25 p-1 gap-1" role="radiogroup" aria-label="จำนวนรูปที่สุ่มต่อครั้ง">
        {Array.from({ length: MAX_DRAW_COUNT }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            role="radio"
            aria-checked={value === n}
            onClick={() => onChange(n)}
            className={`min-w-[2.4em] rounded-full px-2 py-1 font-extrabold tabular-nums transition ${
              value === n ? "bg-gold text-pine" : "text-white/70 hover:bg-white/10"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <span className="text-white/70">รูป</span>
    </div>
  );
}
