type LeafProps = {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  delay: number;
};

export default function Leaf({
  x,
  y,
  rotation,
  scale,
  delay,
}: LeafProps) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}
    >
      <g
        className="vine-leaf"
        style={{ animationDelay: `${delay}s` }}
      >
        <g
          className="leaf-breeze"
          style={{
            animationDelay: `${6 + (delay % 2)}s`,
            animationDuration: `${5 + (delay % 3)}s`,
          }}
        >
          {/* Main leaf shape */}
          <path
            d="
              M 0 0
              C -17 -8, -23 -29, -3 -47
              C 1 -35, 24 -19, 0 0
              Z
            "
            fill="url(#leaf-gradient)"
            stroke="var(--leaf-vein)"
            strokeWidth="0.7"
          />

          {/* Central vein */}
          <path
            d="M 0 0 Q -5 -22, -3 -43"
            fill="none"
            stroke="var(--leaf-vein)"
            strokeWidth="0.8"
            opacity="0.8"
          />

          {/* Smaller veins */}
          <path
            d="
              M -2 -10 Q -9 -15, -13 -23
              M -3 -19 Q 5 -24, 9 -29
              M -4 -29 L -11 -35
            "
            fill="none"
            stroke="var(--leaf-vein)"
            strokeWidth="0.6"
            opacity="0.55"
          />
        </g>
      </g>
    </g>
  );
}