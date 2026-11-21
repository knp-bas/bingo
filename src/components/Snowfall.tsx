// Gentle background snow. Values come from the flake index (not Math.random)
// so server and client render the same markup.

const FLAKES = 36;

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function Snowfall() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {Array.from({ length: FLAKES }, (_, i) => {
        const size = 2 + seeded(i, 1) * 5;
        return (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${seeded(i, 2) * 100}%`,
              width: size,
              height: size,
              opacity: 0.25 + seeded(i, 3) * 0.45,
              filter: size > 5 ? "blur(1px)" : undefined,
              animationDuration: `${16 + seeded(i, 4) * 18}s`,
              animationDelay: `-${seeded(i, 5) * 30}s`,
              ["--drift" as string]: `${(seeded(i, 6) - 0.5) * 80}px`,
            }}
          />
        );
      })}
    </div>
  );
}
