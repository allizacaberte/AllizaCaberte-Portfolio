type FlowerProps = {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  delay: number;
  variant: "bloom" | "blossom" | "bud";
};

export default function Flower({
  x,
  y,
  rotation,
  scale,
  delay,
  variant,
}: FlowerProps) {
  const petalCount = variant === "bloom" ? 5 : 6;

  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}
    >
      <g
        className="vine-flower"
        style={{ animationDelay: `${delay}s` }}
      >
        <g
          className="flower-breeze"
          style={{
            animationDelay: `${6 + (delay % 2)}s`,
            animationDuration: `${5 + (delay % 3)}s`,
          }}
        >
          {variant === "bud" ? (
            <>
              {/* Unopened petals */}
              <path
                d="
                  M 0 0
                  C -12 -12, -9 -23, 0 -30
                  C 10 -22, 13 -12, 0 0
                  Z
                "
                fill="url(#flower-gradient)"
                stroke="var(--accent)"
                strokeWidth="0.6"
              />

              {/* Green sepals */}
              <path
                d="
                  M 0 0
                  Q -14 -8, -9 -15
                  L 0 -6
                  L 9 -15
                  Q 14 -8, 0 0
                  Z
                "
                fill="var(--leaf-dark)"
                stroke="var(--leaf-vein)"
                strokeWidth="0.6"
              />
            </>
          ) : (
            <>
              {/* Flower petals */}
              {Array.from({ length: petalCount }).map(
                (_, index) => (
                  <g
                    key={index}
                    transform={`rotate(${
                      (360 / petalCount) * index
                    })`}
                  >
                    <g
                      className="flower-petal"
                      style={{
                        animationDelay: `${
                          delay + index * 0.07
                        }s`,
                      }}
                    >
                      <path
                        d={
                          variant === "bloom"
                            ? `
                              M 0 0
                              C -16 -6, -23 -26, -11 -35
                              Q 0 -43, 11 -35
                              C 23 -26, 16 -6, 0 0
                              Z
                            `
                            : `
                              M 0 0
                              C -10 -7, -13 -23, 0 -29
                              C 13 -23, 10 -7, 0 0
                              Z
                            `
                        }
                        fill="url(#flower-gradient)"
                        stroke="var(--accent)"
                        strokeWidth="0.6"
                      />

                      {/* Delicate petal detail */}
                      <path
                        d="M 0 -5 Q -4 -18, 0 -25"
                        fill="none"
                        stroke="var(--flower-dark)"
                        strokeWidth="0.7"
                        opacity="0.65"
                      />
                    </g>
                  </g>
                )
              )}

              {/* Flower center */}
              <g
                className="flower-center"
                style={{
                  animationDelay: `${delay + 0.4}s`,
                }}
              >
                <circle
                  r="7"
                  fill="var(--flower-dark)"
                />

                {/* Golden pollen details */}
                {Array.from({ length: 8 }).map(
                  (_, index) => (
                    <circle
                      key={index}
                      cx="0"
                      cy="-4.5"
                      r="1.5"
                      transform={`rotate(${index * 45})`}
                      fill="var(--flower-center)"
                    />
                  )
                )}

                <circle
                  r="2.5"
                  fill="var(--flower-center)"
                />
              </g>
            </>
          )}
        </g>
      </g>
    </g>
  );
}