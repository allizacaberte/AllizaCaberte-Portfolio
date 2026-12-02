
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import Particles from "@/components/hero/Particles";
import FallingBotanicals from "./FallingBotanicals";
import "./BotanicalJourney.css";

type BotanicalJourneyProps = {
  children: ReactNode;
  variant?: "journey" | "archive";
};

export default function BotanicalJourney({
  children,
  variant = "journey",
}: BotanicalJourneyProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) return;

    let visible = false;

    const update = () => {
      setActive(visible && !document.hidden);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      }
    );

    observer.observe(node);

    document.addEventListener(
      "visibilitychange",
      update
    );

    return () => {
      observer.disconnect();

      document.removeEventListener(
        "visibilitychange",
        update
      );
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`botanical-journey botanical-journey--${variant}`}
    >
      <Particles
        variant="garden"
        active={active}
      />

      <FallingBotanicals
        active={active}
        variant={variant}
      />

      <div className="botanical-journey-content">
        {children}
      </div>
    </div>
  );
}
