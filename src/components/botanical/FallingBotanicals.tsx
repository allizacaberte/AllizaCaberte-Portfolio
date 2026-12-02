
import type { CSSProperties } from "react";

type FallingBotanicalsProps = {
  active: boolean;
  variant?: "journey" | "archive";
};

const items = Array.from({ length: 36 }, (_, i) => ({
  leaf: i % 4 === 0,
  x:
    i % 3 === 0
      ? 3 + (i * 7.31) % 18
      : i % 3 === 1
        ? 79 + (i * 5.71) % 18
        : 23 + (i * 11.17) % 54,
  size: 6 + (i % 6),
  duration: 45 + (i * 7) % 35,
  phase: (i * 0.61803398875) % 1,
  drift: 18 + (i % 5) * 9,
}));

/* Archive-specific falling botanicals */
const archiveItems = Array.from({ length: 40 }, (_, i) => ({
  leaf: i % 4 === 0,

  // Concentrate most petals and leaves near the edges
  x:
    i % 5 === 0
      ? 18 + (i * 11.17) % 64
      : i % 2 === 0
        ? 2 + (i * 7.31) % 13
        : 85 + (i * 5.71) % 13,

  size: 7 + (i % 7),
  duration: 45 + (i * 7) % 35,
  phase: (i * 0.61803398875) % 1,
  drift: 15 + (i % 5) * 7,
}));

export default function FallingBotanicals({
  active,
  variant = "journey",
}: FallingBotanicalsProps) {
  const botanicals =
    variant === "archive" ? archiveItems : items;

  return (
    <div
      className={`falling-botanicals falling-botanicals--${variant}${
        active ? "" : " falling-paused"
      }`}
      aria-hidden="true"
    >
      {botanicals.map((p, i) => (
        <div
          key={i}
          className="falling-botanical"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size * 1.6,
            animationDuration: `${p.duration}s`,
            animationDelay: `${-p.phase * p.duration}s`,
            "--drift": `${p.drift}px`,
          } as CSSProperties}
        >
          <svg
            className="falling-botanical-shape"
            viewBox="0 0 20 32"
            style={{
              animationDelay: `${-i * 0.73}s`,
            }}
          >
            {p.leaf ? (
              <>
                <path
                  d="M10 31 C-5 18 2 6 10 1 C19 8 25 20 10 31Z"
                  fill="#287a50"
                />

                <path
                  d="M10 31 Q7 16 10 3"
                  stroke="#65b88a"
                  strokeWidth=".9"
                  fill="none"
                />
              </>
            ) : (
              <>
                <path
                  d="M10 30 C-3 19 -2 5 7 2 Q10 0 13 2 C23 5 23 19 10 30Z"
                  fill={i % 2 ? "#c49cde" : "#79519e"}
                />

                <path
                  d="M10 28 Q5 14 8 5"
                  stroke="#dcc6ef"
                  strokeWidth=".6"
                  opacity=".45"
                  fill="none"
                />
              </>
            )}
          </svg>
        </div>
      ))}
    </div>
  );
}
