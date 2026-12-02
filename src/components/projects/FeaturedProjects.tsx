

"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import Link from "next/link";
import ProjectCard from "./ProjectCard";
import { featuredProjects } from "@/data/projects";
import "./FeaturedProjects.css";

const AUTOPLAY_DELAY = 3000;
const TRANSITION_DURATION = 350;
const TOTAL = featuredProjects.length;

// Duplicate projects for seamless infinite looping
const carouselProjects = [
  ...featuredProjects,
  ...featuredProjects,
  ...featuredProjects,
];

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);

  const [currentIndex, setCurrentIndex] = useState(TOTAL);
  const [visibleCount, setVisibleCount] = useState(3);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeIndex =
    ((currentIndex % TOTAL) + TOTAL) % TOTAL;

  /* ==============================
     RESPONSIVE CARD COUNT
  ============================== */

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 600) {
        setVisibleCount(1);
      } else if (window.innerWidth <= 1100) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();

    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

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
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  /* ==============================
     CAROUSEL NAVIGATION
  ============================== */

  const moveCarousel = useCallback(
    (direction: number) => {
      if (isAnimating) return;

      if (reducedMotion) {
        setTransitionEnabled(false);

        setCurrentIndex(
          (previous) =>
            TOTAL +
            (((previous + direction) % TOTAL) + TOTAL) % TOTAL
        );

        return;
      }

      setTransitionEnabled(true);
      setIsAnimating(true);
      setCurrentIndex((previous) => previous + direction);
    },
    [isAnimating, reducedMotion]
  );

  const previousProject = () => {
    moveCarousel(-1);
  };

  const nextProject = useCallback(() => {
    moveCarousel(1);
  }, [moveCarousel]);

  /* ==============================
     SEAMLESS INFINITE LOOP
  ============================== */

  useEffect(() => {
    if (!isAnimating) return;

    const timeout = window.setTimeout(() => {
      if (
        currentIndex >= TOTAL * 2 ||
        currentIndex < TOTAL
      ) {
        setTransitionEnabled(false);

        setCurrentIndex(
          TOTAL +
            ((currentIndex % TOTAL) + TOTAL) % TOTAL
        );
      }

      setIsAnimating(false);
    }, TRANSITION_DURATION + 30);

    return () => window.clearTimeout(timeout);
  }, [currentIndex, isAnimating]);

  /* ==============================
     AUTOMATIC SCROLLING
  ============================== */

  useEffect(() => {
    if (
      !isVisible ||
      isHovered ||
      isFocused ||
      isPaused ||
      reducedMotion ||
      isAnimating
    ) {
      return;
    }

    const timeout = window.setTimeout(() => {
      nextProject();
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timeout);
  }, [
    currentIndex,
    isVisible,
    isHovered,
    isFocused,
    isPaused,
    reducedMotion,
    isAnimating,
    nextProject,
  ]);

  /* ==============================
     PAGINATION
  ============================== */

  const goToProject = (index: number) => {
    if (isAnimating || index === activeIndex) return;

    const difference = index - activeIndex;

    moveCarousel(difference);
  };

  /* ==============================
     MOBILE SWIPE
  ============================== */

  const handleTouchStart = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    touchStart.current = event.touches[0].clientX;
    touchEnd.current = null;
  };

  const handleTouchMove = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    touchEnd.current = event.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (
      touchStart.current === null ||
      touchEnd.current === null
    ) {
      return;
    }

    const distance =
      touchStart.current - touchEnd.current;

    if (distance > 50) {
      nextProject();
    } else if (distance < -50) {
      previousProject();
    }

    touchStart.current = null;
    touchEnd.current = null;
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="featured-projects"
      aria-labelledby="featured-heading"
    >
      <div className="featured-container">

        {/* Section Heading */}
        <div className="featured-heading">
          <span className="featured-eyebrow">
            Selected Works
          </span>

          <h2 id="featured-heading">
            Featured Projects
          </h2>

          <p>
            A collection of ideas brought to life through code.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="carousel-interaction"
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
          <div className="featured-carousel">

            {/* Previous Button */}
            <button
              type="button"
              className="carousel-arrow carousel-prev"
              onClick={previousProject}
              aria-label="Previous project"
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

            {/* Carousel Viewport */}
            <div
              className="carousel-viewport"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => {
                touchStart.current = null;
                touchEnd.current = null;
              }}
            >
              <div
                className="carousel-track"
                style={{
                  transform: `translate3d(
                    calc(
                      ${-currentIndex} *
                      (var(--card-width) + var(--carousel-gap))
                    ),
                    0,
                    0
                  )`,
                  transition:
                    transitionEnabled && !reducedMotion
                      ? `transform ${TRANSITION_DURATION}ms cubic-bezier(0.22, 1, 0.36, 1)`
                      : "none",
                }}
              >
                {carouselProjects.map((project, index) => {
                  const isActive =
                    index >= currentIndex &&
                    index < currentIndex + visibleCount;

                  return (
                    <div
                      className="carousel-slide"
                      key={`${project.id}-${index}`}
                      aria-hidden={!isActive}
                      inert={!isActive}
                    >
                      <ProjectCard project={project} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Next Button */}
            <button
              type="button"
              className="carousel-arrow carousel-next"
              onClick={nextProject}
              aria-label="Next project"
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

          {/* Pagination and Autoplay Control */}
          <div className="carousel-pagination">
            {featuredProjects.map((project, index) => (
              <button
                type="button"
                key={project.id}
                className={`carousel-dot ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => goToProject(index)}
                aria-label={`Show ${project.title} first`}
                aria-current={
                  activeIndex === index ? "true" : undefined
                }
              />
            ))}

            {!reducedMotion && (
              <button
                type="button"
                className="carousel-playback"
                onClick={() => setIsPaused((previous) => !previous)}
                aria-label={
                  isPaused
                    ? "Play automatic scrolling"
                    : "Pause automatic scrolling"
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

        {/* All Projects Button */}
        <div className="featured-actions">
          <Link
            href="/projects"
            className="all-projects-btn"
          >
            Explore All Projects

            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 12h16" />
              <path d="m14 6 6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
