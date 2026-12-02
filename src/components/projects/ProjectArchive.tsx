
"use client";

import { useState } from "react";
import Link from "next/link";
import ArchiveCard from "./ArchiveCard";
import {
  projects,
  projectCategories,
} from "@/data/projects";
import "./ProjectArchive.css";

type ArchiveCategory =
  (typeof projectCategories)[number];

export default function ProjectArchive() {
  const [activeCategory, setActiveCategory] =
    useState<ArchiveCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.filterCategory === activeCategory
        );

  return (
    <main className="project-archive">
      {/* Background Decorations */}
      <div className="archive-glow" aria-hidden="true" />

      <div className="archive-container">
        {/* Back Navigation */}
        <nav
          className="archive-navigation"
          aria-label="Page navigation"
        >
          <Link href="/#projects" className="archive-back">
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
              <path d="M20 12H4" />
              <path d="m10 6-6 6 6 6" />
            </svg>

            Back to Home
          </Link>
        </nav>

        {/* Page Heading */}
        <header className="archive-heading">
          <span className="archive-eyebrow">
            My Collection
          </span>

          <h1>Project Archive</h1>

          <p>
            A collection of ideas, experiments, and creations
            brought to life through code.
          </p>
        </header>

        {/* Category Filters */}
        <div
          className="archive-filters"
          role="group"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              className={`archive-filter ${
                activeCategory === category
                  ? "active"
                  : ""
              }`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project Gallery */}
        <div className="archive-grid">
          {filteredProjects.map((project) => (
            <ArchiveCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

        {/* Project Count */}
        <p
          className="archive-count"
          aria-live="polite"
          aria-atomic="true"
        >
          Showing {filteredProjects.length} of{" "}
          {projects.length} projects
        </p>

        {/* Footer */}
        <footer className="archive-footer">
          <p>
            © {new Date().getFullYear()} Alliza Anne Caberte
          </p>
        </footer>
      </div>
    </main>
  );
}
