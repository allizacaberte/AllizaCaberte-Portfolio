
"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import SkillCard from "./SkillCard";
import { skillCategories } from "@/data/skills";
import "./Skills.css";
import SkillsVine from "./SkillsVine";

const AUTOPLAY_DELAY = 4000;
const TOTAL = skillCategories.length;

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeCategory = skillCategories[activeIndex];

  /* ==============================
     REDUCED MOTION
  ============================== */

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMotion = () => {
      setReducedMotion(media.matches);
    };

    updateMotion();

    media.addEventListener("change", updateMotion);

    return () => {
      media.removeEventListener("change", updateMotion);
    };
  }, []);

  /* ==============================
     VIEWPORT DETECTION
  ============================== */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.25
        );
      },
      { threshold: 0.25 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  /* ==============================
     CATEGORY NAVIGATION
  ============================== */

  const previousCategory = useCallback(() => {
    setDirection(-1);

    setActiveIndex(
      (previous) => (previous - 1 + TOTAL) % TOTAL
    );
  }, []);

  const nextCategory = useCallback(() => {
    setDirection(1);

    setActiveIndex(
      (previous) => (previous + 1) % TOTAL
    );
  }, []);

  const goToCategory = (index: number) => {
    if (index === activeIndex) return;

    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  /* ==============================
     AUTOMATIC SWITCHING
  ============================== */

  useEffect(() => {
    if (
      !isVisible ||
      isHovered ||
      isFocused ||
      isPaused ||
      reducedMotion
    ) {
      return;
    }

    const timeout = window.setTimeout(() => {
      nextCategory();
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timeout);
  }, [
    activeIndex,
    isVisible,
    isHovered,
    isFocused,
    isPaused,
    reducedMotion,
    nextCategory,
  ]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="skills-section"
      aria-labelledby="skills-heading"
    >
      <SkillsVine />
      <div className="skills-container">

        {/* Section Heading */}
        <div className="skills-heading">
          <span className="skills-eyebrow">
            My Toolkit
          </span>

          <h2 id="skills-heading">
            Technical Skills
          </h2>

          <p>Always learning. Always growing.</p>
        </div>

        {/* Interactive Skills Collection */}
        <div
          className="skills-interaction"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget as Node
              )
            ) {
              setIsFocused(false);
            }
          }}
        >

          {/* Active Category */}
          <div className="skills-category-heading">
            <h3
              key={activeCategory.id}
              className="skills-category-title"
            >
              {activeCategory.label}
            </h3>
          </div>

          {/* Skills Carousel */}
          <div className="skills-carousel">

            {/* Previous Category */}
            <button
              type="button"
              className="skills-arrow"
              onClick={previousCategory}
              aria-label="Previous skill category"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            {/* Technology Cards */}
            <div className="skills-viewport">
              <div
                key={activeCategory.id}
                className={`skills-grid ${
                  direction === 1
                    ? "skills-slide-next"
                    : "skills-slide-prev"
                }`}
              >
                {activeCategory.skills.map((skill) => (
                  <SkillCard
                    key={skill.icon}
                    skill={skill}
                  />
                ))}
              </div>
            </div>

            {/* Next Category */}
            <button
              type="button"
              className="skills-arrow"
              onClick={nextCategory}
              aria-label="Next skill category"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Category Navigation */}
          <div
            className="skills-tabs"
            role="group"
            aria-label="Skill categories"
          >
            {skillCategories.map((category, index) => (
              <button
                key={category.id}
                type="button"
                className={`skills-tab ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => goToCategory(index)}
                aria-pressed={activeIndex === index}
              >
                {category.name}
              </button>
            ))}

            {/* Autoplay Control */}
            {!reducedMotion && (
              <button
                type="button"
                className="skills-playback"
                onClick={() =>
                  setIsPaused((previous) => !previous)
                }
                aria-label={
                  isPaused
                    ? "Play automatic switching"
                    : "Pause automatic switching"
                }
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {isPaused ? (
                    <path d="m8 5 12 7-12 7V5Z" />
                  ) : (
                    <>
                      <path d="M9 5v14" />
                      <path d="M15 5v14" />
                    </>
                  )}
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
