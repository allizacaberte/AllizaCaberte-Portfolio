type TwiningVineProps = {
  d: string;
};

export default function TwiningVine({
  d,
}: TwiningVineProps) {
  return (
    <g>
      {/* Dark secondary stem */}
      <path
        d={d}
        pathLength="100"
        className="twining-vine"
        fill="none"
        stroke="var(--leaf-dark)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Emerald highlight */}
      <path
        d={d}
        pathLength="100"
        className="twining-vine"
        fill="none"
        stroke="var(--leaf-light)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}