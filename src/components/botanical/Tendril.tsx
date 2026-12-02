type TendrilProps = {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  delay: number;
  side: number;
};

export default function Tendril({
  x,
  y,
  rotation,
  scale,
  delay,
  side,
}: TendrilProps) {
  return (
    <g
      transform={`
        translate(${x} ${y})
        rotate(${rotation})
        scale(${scale * side} ${scale})
      `}
    >
      <path
        className="vine-tendril"
        pathLength="100"
        d="
          M 0 0
          C -12 -20, -45 -30, -48 -57
          C -53 -82, -30 -98, -12 -84
          C 5 -71, -6 -49, -23 -54
          C -37 -58, -33 -74, -22 -72
          C -15 -71, -15 -64, -21 -64
        "
        fill="none"
        stroke="var(--vine)"
        strokeWidth="1.4"
        strokeLinecap="round"
        style={{ animationDelay: `${delay}s` }}
      />
    </g>
  );
}