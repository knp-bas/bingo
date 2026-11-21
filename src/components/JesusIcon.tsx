/** Free-space icon: Jesus (from Flaticon, public/icons/free.webp). Not part of the draw pool. */
export function JesusIcon({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/icons/free.webp"
      alt="พระเยซู (ช่องฟรี)"
      draggable={false}
      className={`object-contain select-none pointer-events-none ${className ?? ""}`}
    />
  );
}
