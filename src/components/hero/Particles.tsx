import "./Particles.css";

const PARTICLE_COUNT = 42;

const particles = Array.from(
  { length: PARTICLE_COUNT },
  (_, index) => {
    const isLeftSide = index < 16;

    return {
      x: isLeftSide
        ? 3 + ((Math.sin(index * 7.13) + 1) / 2) * 45
        : 52 + ((Math.sin(index * 7.13) + 1) / 2) * 43,

      y: 8 + ((Math.cos(index * 3.71) + 1) / 2) * 85,

      size: isLeftSide
        ? 2 + (index % 2)
        : 2 + (index % 4),

      duration: 6 + (index % 6),
      delay: 4 + (index % 7) * 0.45,

      color: index % 3 === 0 ? "lavender" : "gold",
    };
  }
);

const projectParticles = Array.from({ length: 28 }, (_, index) => ({
  x: 2 + ((Math.sin(index * 7.13 + 1) + 1) / 2) * 96,
  y: 7 + ((Math.cos(index * 3.71 + 2) + 1) / 2) * 89,
  size: 2 + (index % 3),
  duration: 8 + (index % 6),
  delay: -(index % 11) * 0.8,
  color: index % 3 === 0 ? "lavender" : "gold",
}));

const gardenParticles = Array.from({ length: 44 }, (_, index) => ({
  ...projectParticles[index % projectParticles.length],
  x: 3 + ((index * 37.13) % 94),
  y: 3 + ((index * 23.71) % 94),
  delay: -(index % 17) * 0.7,
}));

type ParticlesProps = {
  variant?: "hero" | "projects" | "garden";
  active?: boolean;
};

export default function Particles({
  variant = "hero",
  active = true,
}: ParticlesProps) {
  const items = variant === "hero" ? particles : variant === "garden" ? gardenParticles : projectParticles;
  return (
    <div
      className={`botanical-particles botanical-particles--${variant}${active ? "" : " particles-paused"}`}
      aria-hidden="true"
    >
      {items.map((particle, index) => (
        <span
          key={index}
          className={`botanical-particle particle-${particle.color}`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}