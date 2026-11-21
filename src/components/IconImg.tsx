"use client";

import { useEffect } from "react";
import { allIconSrcs, iconFor, iconSrc } from "@/lib/icons";

/** Warms the browser cache with every icon of this size (~10 KB each) so draws appear instantly. */
export function usePreloadIcons(size: number | null | undefined) {
  useEffect(() => {
    if (!size) return;
    for (const src of allIconSrcs(size)) {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    }
  }, [size]);
}

/** Renders the picture for game number `n` (falls back to "?" for numbers from an old round). */
export function IconImg({ n, size, className }: { n: number; size: number; className?: string }) {
  const icon = iconFor(n, size);
  if (!icon) return <span className={`grid place-items-center font-extrabold ${className ?? ""}`}>?</span>;
  return (
    // Plain <img>: these are tiny static files, no optimisation pipeline needed.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={iconSrc(icon)}
      alt={icon.th}
      title={icon.th}
      draggable={false}
      decoding="async"
      className={`object-contain select-none pointer-events-none ${className ?? ""}`}
    />
  );
}
