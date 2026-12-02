"use client";

import { useEffect, useRef, useState } from "react";
import Leaf from "./Leaf";
import Tendril from "./Tendril";
import Flower from "./Flower";
import TwiningVine from "./TwiningVine";
import "./Vine.css";

type LeafData = {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  delay: number;
};

type TendrilData = {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  delay: number;
  side: number;
};

type FlowerData = {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  delay: number;
  variant: "bloom" | "blossom" | "bud";
};

const GROWTH_DURATION = 4;
// Coordinates match the portrait's 3:4 aspect ratio and arched border.
const PORTRAIT_PATH = `
  M 175 466.667
  C 140 450, 115 483, 80 466.667
  S -10 481, 0 440
  C 18 410, -18 380, 0 350
  S 18 290, 0 260
  S -18 200, 0 175
  C -8 125, 25 105, 38 70
  S 90 8, 120 12
  S 155 -15, 175 0
  S 225 -3, 250 22
  S 310 35, 312 70
  S 358 125, 350 175
  S 332 230, 350 260
  S 368 320, 350 350
  S 332 410, 350 440
  C 360 481, 305 450, 270 466.667
  S 210 450, 175 466.667
`;

/* ==============================
   FLOWER PLACEMENT
============================== */

const FLOWER_PLACEMENTS: {
  progress: number;
  scale: number;
  variant: FlowerData["variant"];
}[] = [
  { progress: 0.05, scale: 0.55, variant: "bud" },
  { progress: 0.12, scale: 0.65, variant: "blossom" },
  { progress: 0.21, scale: 0.9, variant: "bloom" },
  { progress: 0.28, scale: 0.55, variant: "bud" },
  { progress: 0.35, scale: 0.85, variant: "bloom" },
  { progress: 0.41, scale: 0.65, variant: "blossom" },
  { progress: 0.47, scale: 1.05, variant: "bloom" },
  { progress: 0.54, scale: 0.5, variant: "bud" },
  { progress: 0.61, scale: 0.85, variant: "bloom" },
  { progress: 0.67, scale: 0.6, variant: "blossom" },
  { progress: 0.73, scale: 0.8, variant: "bloom" },
  { progress: 0.79, scale: 0.55, variant: "bud" },
  { progress: 0.85, scale: 0.65, variant: "blossom" },
  { progress: 0.92, scale: 0.75, variant: "bloom" },
  { progress: 0.97, scale: 0.5, variant: "bud" },
];

export default function Vine() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [vinePath, setVinePath] = useState("");
  const [extended, setExtended] = useState(false);
  const leafCount = extended ? 46 : 26;
  const tendrilCount = extended ? 12 : 7;

  useEffect(() => {
    const svg = svgRef.current;
    const garden = svg?.closest(".portrait-garden");
    const hero = svg?.closest(".hero");
    if (!garden || !hero) return;
    const media = window.matchMedia("(min-width: 769px) and (min-aspect-ratio: 1/1)");
    let frame = 0;
    const update = () => {
      const g = garden.getBoundingClientRect();
      const h = hero.getBoundingClientRect();
      if (!g.width) return;
      const scale = 350 / g.width;
      setExtended(media.matches);
      if (!media.matches) {
        setVinePath(PORTRAIT_PATH);
        return;
      }
      const left = (h.left - g.left) * scale - 35;
      const right = (h.right - g.left) * scale + 35;
      const bottom = (h.bottom - g.top) * scale - 24;
      // Larger oval on desktop, anchored to the same portrait coordinates.
      const top = Math.max(-95, (h.top - g.top) * scale + 45);
      const joinY = Math.min(555, bottom - 25);
      setVinePath(`M ${right} ${bottom}
        C ${right - 120} ${bottom}, 275 ${joinY + 45}, 175 ${joinY}
        C 75 ${joinY - 45}, -75 470, -75 275
        C -75 85, 5 ${top}, 175 ${top}
        C 345 ${top}, 425 85, 425 275
        C 425 470, 275 ${joinY - 45}, 175 ${joinY}
        C 75 ${joinY + 45}, ${left + 120} ${bottom - 15}, ${left} ${bottom}`);
    };
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(garden);
    observer.observe(hero);
    media.addEventListener("change", scheduleUpdate);
    update();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  const [leaves, setLeaves] = useState<LeafData[]>([]);
  const [tendrils, setTendrils] = useState<TendrilData[]>([]);
  const [flowers, setFlowers] = useState<FlowerData[]>([]);

  // Secondary intertwined vine
  const [twiningPath, setTwiningPath] = useState("");

  useEffect(() => {
    const path = pathRef.current;

    if (!path || !vinePath) return;

    const totalLength = path.getTotalLength();

    const generatedLeaves: LeafData[] = [];
    const generatedTendrils: TendrilData[] = [];
    const generatedFlowers: FlowerData[] = [];

    /* ==============================
       GENERATE INTERTWINED VINE
    ============================== */

    const points: string[] = [];

    const segments = Math.min(600, Math.max(160, Math.ceil(totalLength / 8)));
    const samples = Array.from({ length: segments + 1 }, (_, i) =>
      path.getPointAtLength(totalLength * i / segments)
    );
    const amplitude = 7;
    const wavelength = 100;

    for (let i = 0; i <= segments; i++) {
      const progress = i / segments;
      const distance = totalLength * progress;

      const point = samples[i];
      const before = samples[Math.max(0, i - 1)];
      const after = samples[Math.min(segments, i + 1)];

      const angle = Math.atan2(
        after.y - before.y,
        after.x - before.x
      );

      // Direction perpendicular to the main vine
      const normalX = -Math.sin(angle);
      const normalY = Math.cos(angle);

      // Winding motion
      const offset =
        Math.sin(
          (distance / wavelength) * Math.PI * 2
        ) * amplitude;

      const x = point.x + normalX * offset;
      const y = point.y + normalY * offset;

      points.push(
        `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`
      );
    }

    setTwiningPath(points.join(" "));

    /* ==============================
       GENERATE LEAVES
    ============================== */

    for (let i = 0; i < leafCount; i++) {
      const variation = Math.sin(i * 2.4) * 0.25;

      const progress =
        (i + 1 + variation) / (leafCount + 1);

      const distance = totalLength * progress;

      const point = path.getPointAtLength(distance);

      const nextPoint = path.getPointAtLength(
        Math.min(distance + 1, totalLength)
      );

      const angle =
        Math.atan2(
          nextPoint.y - point.y,
          nextPoint.x - point.x
        ) *
        (180 / Math.PI);

      const side = i % 2 === 0 ? 1 : -1;

      const rotation =
        angle + 90 + side * (65 + Math.sin(i * 1.8) * 20);

      const scale =
        0.65 + ((Math.sin(i * 2.7) + 1) / 2) * 0.5;

      generatedLeaves.push({
        x: point.x,
        y: point.y,
        rotation,
        scale: scale * 0.75,
        delay: progress * GROWTH_DURATION,
      });
    }

    /* ==============================
       GENERATE TENDRILS
    ============================== */

    for (let i = 0; i < tendrilCount; i++) {
      const progress = (i + 1) / (tendrilCount + 1);

      const distance = totalLength * progress;

      const point = path.getPointAtLength(distance);

      const nextPoint = path.getPointAtLength(
        Math.min(distance + 1, totalLength)
      );

      const angle =
        Math.atan2(
          nextPoint.y - point.y,
          nextPoint.x - point.x
        ) *
        (180 / Math.PI);

      generatedTendrils.push({
        x: point.x,
        y: point.y,
        rotation: angle + 90,
        scale:
          (0.55 + ((Math.sin(i * 2.3) + 1) / 2) * 0.4) * 0.75,
        delay: progress * GROWTH_DURATION + 0.2,
        side: i % 2 === 0 ? 1 : -1,
      });
    }

    /* ==============================
       GENERATE FLOWERS
    ============================== */

    FLOWER_PLACEMENTS.filter((_, index) => extended || index % 2 === 0).forEach((flower, index) => {
      const distance = totalLength * flower.progress;

      const point = path.getPointAtLength(distance);

      const nextPoint = path.getPointAtLength(
        Math.min(distance + 1, totalLength)
      );

      const angle =
        Math.atan2(
          nextPoint.y - point.y,
          nextPoint.x - point.x
        ) *
        (180 / Math.PI);

      generatedFlowers.push({
        x: point.x,
        y: point.y,
        rotation:
          flower.variant === "bud"
            ? angle + 90 + (index % 2 === 0 ? 55 : -55)
            : Math.sin(index * 2.3) * 40,
        scale: flower.scale * 0.75,
        delay: flower.progress * GROWTH_DURATION + 0.65,
        variant: flower.variant,
      });
    });

    setLeaves(generatedLeaves);
    setTendrils(generatedTendrils);
    setFlowers(generatedFlowers);
  }, [extended, leafCount, tendrilCount, vinePath]);

  return (
    <svg
      ref={svgRef}
      className="hero-vine hero-vine--portrait"
      viewBox="0 0 350 466.6667"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        {/* Emerald leaf gradient */}
        <linearGradient
          id="leaf-gradient"
          x1="0%"
          y1="100%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            stopColor="var(--leaf-dark)"
          />

          <stop
            offset="100%"
            stopColor="var(--leaf-light)"
          />
        </linearGradient>

        {/* Purple flower gradient */}
        <linearGradient
          id="flower-gradient"
          x1="0%"
          y1="100%"
          x2="0%"
          y2="0%"
        >
          <stop
            offset="0%"
            stopColor="var(--flower-dark)"
          />

          <stop
            offset="65%"
            stopColor="var(--flower-light)"
          />

          <stop
            offset="100%"
            stopColor="var(--accent)"
          />
        </linearGradient>
      </defs>

      <path ref={pathRef} d={vinePath} fill="none" stroke="none" />
      {twiningPath && <>
      {/* Main vine shadow */}
      <path
        className="vine-stem"
        pathLength="100"
        d={vinePath}
        fill="none"
        stroke="var(--leaf-dark)"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Main vine */}
      <path
        className="vine-stem"
        pathLength="100"
        d={vinePath}
        fill="none"
        stroke="var(--vine)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Main vine highlight */}
      <path
        className="vine-stem"
        pathLength="100"
        d={vinePath}
        fill="none"
        stroke="var(--leaf-vein)"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.4"
      />

      {/* Intertwined secondary vine */}
      {twiningPath && (
        <TwiningVine d={twiningPath} />
      )}

      {/* Growing tendrils */}
      {tendrils.map((tendril, index) => (
        <Tendril key={index} {...tendril} />
      ))}

      {/* Growing leaves */}
      {leaves.map((leaf, index) => (
        <Leaf key={index} {...leaf} />
      ))}

      {/* Blooming flowers */}
      {flowers.map((flower, index) => (
        <Flower key={index} {...flower} />
      ))}
      </>}
    </svg>
  );
}