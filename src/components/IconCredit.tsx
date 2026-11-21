/** Flaticon's free licence requires visible attribution wherever the icons are shown. */
export function IconCredit({ className }: { className?: string }) {
  return (
    <p className={`text-[11px] text-white/40 ${className ?? ""}`}>
      ไอคอนจาก{" "}
      <a href="https://www.flaticon.com/free-icons/christmas" target="_blank" rel="noopener noreferrer" className="underline">
        Flaticon
      </a>
    </p>
  );
}
