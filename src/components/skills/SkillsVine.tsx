"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import Leaf from "../botanical/Leaf";
import Flower from "../botanical/Flower";
import Tendril from "../botanical/Tendril";
import TwiningVine from "../botanical/TwiningVine";
import "../botanical/Vine.css";
import "./SkillsVine.css";

const D = "M -20 35 C 35 150 100 165 190 132 S 350 100 450 137 S 620 175 720 132 S 890 100 960 132 S 1160 160 1220 35";

type Point = { x: number; y: number; angle: number; progress: number };

export default function SkillsVine() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const id = useId();
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [garden, setGarden] = useState<{ leaves: Point[]; flowers: Point[]; tendrils: Point[]; twine: string } | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const section = svg?.closest(".skills-section");
    if (!svg || !section) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setStarted(true);
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    const point = (progress: number): Point => {
      const distance = length * progress;
      const p = path.getPointAtLength(distance);
      const a = path.getPointAtLength(Math.max(0, distance - 1));
      const b = path.getPointAtLength(Math.min(length, distance + 1));
      return { x: p.x, y: p.y, angle: Math.atan2(b.y-a.y,b.x-a.x), progress };
    };
    const distribute = (count: number) => Array.from({length: count}, (_, i) => point((i+1)/(count+1)));
    const twine = Array.from({length: 241}, (_, i) => {
      const p = point(i/240);
      const offset = Math.sin(p.progress * length * Math.PI * 2 / 115) * 10;
      return `${i ? "L" : "M"} ${ (p.x-Math.sin(p.angle)*offset).toFixed(2) } ${ (p.y+Math.cos(p.angle)*offset).toFixed(2) }`;
    }).join(" ");
    setGarden({leaves: distribute(36), flowers: distribute(10), tendrils: distribute(8), twine});
  }, []);

  return (
    <svg ref={svgRef} className={`skills-vine ${visible ? "" : "skills-vine-offscreen"}`} viewBox="0 0 1200 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style={{"--skills-leaf-fill": `url(#${id}-leaf)`, "--skills-flower-fill": `url(#${id}-flower)`} as CSSProperties}>
      <defs>
        <linearGradient id={`${id}-leaf`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--leaf-dark)" />
          <stop offset="100%" stopColor="var(--leaf-light)" />
        </linearGradient>
        <linearGradient id={`${id}-flower`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="var(--flower-dark)" />
          <stop offset="65%" stopColor="var(--flower-light)" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <path ref={pathRef} d={D} fill="none" stroke="none" />
      {started && garden && <>
        <path className="vine-stem" d={D} pathLength="100" fill="none" stroke="var(--leaf-dark)" strokeWidth="6" strokeLinecap="round" />
        <path className="vine-stem" d={D} pathLength="100" fill="none" stroke="var(--vine)" strokeWidth="3.5" strokeLinecap="round" />
        <TwiningVine d={garden.twine} />
        {garden.tendrils.map((p,i) => <Tendril key={i} x={p.x} y={p.y} rotation={p.angle*180/Math.PI} scale={0.48} delay={p.progress*4+0.2} side={i%2 ? -1 : 1} />)}
        {garden.leaves.map((p,i) => <Leaf key={i} x={p.x} y={p.y} rotation={p.angle*180/Math.PI+90+(i%2 ? -65 : 65)} scale={0.55+0.15*Math.sin(i*2.7)} delay={p.progress*4} />)}
        {garden.flowers.map((p,i) => <Flower key={i} x={p.x} y={p.y} rotation={Math.sin(i*2.3)*40} scale={0.48+(i%3)*0.09} delay={p.progress*4+0.65} variant={i%3===0 ? "bud" : i%3===1 ? "bloom" : "blossom"} />)}
      </>}
    </svg>
  );
}
