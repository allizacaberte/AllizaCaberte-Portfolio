
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import "./ProjectDetail.css";

type ProjectDetailProps = {
  project: Project;
  previousProject?: Project;
  nextProject?: Project;
};

/* ==============================
   REUSABLE PROJECT IMAGE
============================== */

function ProjectImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [imageError, setImageError] =
    useState(false);

  return (
    <div className="detail-image">
      {!imageError ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 90vw, 1200px"
          className="detail-preview"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="detail-image-placeholder">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="2"
            />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>

          <span>Project Preview</span>
        </div>
      )}
    </div>
  );
}

/* ==============================
   EXTERNAL LINK ICON
============================== */

function ExternalArrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

/* ==============================
   PROJECT DETAIL PAGE
============================== */

export default function ProjectDetail({
  project,
  previousProject,
  nextProject,
}: ProjectDetailProps) {
  return (
    <main className="project-detail">
      <div
        className="detail-glow"
        aria-hidden="true"
      />

      <div className="detail-container">
        {/* Back Navigation */}
        <nav
          className="detail-navigation"
          aria-label="Page navigation"
        >
          <Link
            href="/projects"
            className="detail-back"
          >
            <span aria-hidden="true">←</span>
            Back to Projects
          </Link>
        </nav>

        {/* Project Heading */}
        <header className="detail-heading">
          <span className="detail-eyebrow">
            {project.category}
          </span>

          <h1>
            {project.title}
            <span>.</span>
          </h1>

          <p>{project.description}</p>

          {/* External Links */}
          {(project.github || project.demo) && (
            <div className="detail-actions">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-button detail-button-primary"
                >
                  <i
                    className="devicon-github-original"
                    aria-hidden="true"
                  />
                  GitHub
                  <ExternalArrow />
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-button detail-button-secondary"
                >
                  Live Demo
                  <ExternalArrow />
                </a>
              )}
            </div>
          )}
        </header>

        {/* Main Project Screenshot */}
        <div className="detail-cover">
          <ProjectImage
            key={project.image}
            src={project.image}
            alt={`${project.title} project screenshot`}
          />
        </div>

        {/* Project Information Layout */}
        <div className="detail-layout">
          <div className="detail-content">
            {/* Project Overview */}
            <section className="detail-section">
              <h2>About the Project</h2>

              <p>
                {project.overview ||
                  project.description}
              </p>
            </section>

            {/* Key Features */}
            {!!project.features?.length && (
              <section className="detail-section">
                <h2>Key Features</h2>

                <ul className="detail-list">
                  {project.features.map(
                    (feature, index) => (
                      <li key={index}>
                        {feature}
                      </li>
                    )
                  )}
                </ul>
              </section>
            )}

            {/* Individual Contributions */}
            {!!project.contributions?.length && (
              <section className="detail-section">
                <h2>My Contributions</h2>

                <ul className="detail-list">
                  {project.contributions.map(
                    (contribution, index) => (
                      <li key={index}>
                        {contribution}
                      </li>
                    )
                  )}
                </ul>
              </section>
            )}

            {/* Challenges */}
            {!!project.challenges?.length && (
              <section className="detail-section">
                <h2>Challenges & Solutions</h2>

                <ul className="detail-list">
                  {project.challenges.map(
                    (challenge, index) => (
                      <li key={index}>
                        {challenge}
                      </li>
                    )
                  )}
                </ul>
              </section>
            )}
          </div>

          {/* Project Information Sidebar */}
          <aside className="detail-sidebar">
            <div className="detail-info-card">
              <h2>Project Information</h2>

              <div className="detail-info-item">
                <span>Category</span>
                <p>{project.category}</p>
              </div>

              {project.projectType && (
                <div className="detail-info-item">
                  <span>Project Type</span>
                  <p>{project.projectType}</p>
                </div>
              )}

              {project.role && (
                <div className="detail-info-item">
                  <span>My Role</span>
                  <p>{project.role}</p>
                </div>
              )}

              {project.year && (
                <div className="detail-info-item">
                  <span>Year</span>
                  <p>{project.year}</p>
                </div>
              )}

              <div className="detail-info-item">
                <span>Technology Stack</span>

                <div className="detail-technologies">
                  {project.technologies.map(
                    (technology) => (
                      <span
                        key={technology}
                        className="detail-technology"
                      >
                        {technology}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Additional Screenshots */}
        {!!project.screenshots?.length && (
          <section className="detail-gallery">
            <h2>Project Gallery</h2>

            <div className="detail-gallery-grid">
              {project.screenshots.map(
                (screenshot, index) => (
                  <ProjectImage
                    key={`${screenshot}-${index}`}
                    src={screenshot}
                    alt={`${project.title} screenshot ${index + 1}`}
                  />
                )
              )}
            </div>
          </section>
        )}

        {/* Previous and Next Projects */}
        <nav
          className="detail-project-navigation"
          aria-label="Project navigation"
        >
          <div>
            {previousProject && (
              <Link
                href={`/projects/${previousProject.id}`}
                className="detail-project-nav-link"
              >
                <span>← Previous Project</span>
                <strong>
                  {previousProject.title}
                </strong>
              </Link>
            )}
          </div>

          <Link
            href="/projects"
            className="detail-all-projects"
          >
            All Projects
          </Link>

          <div>
            {nextProject && (
              <Link
                href={`/projects/${nextProject.id}`}
                className="detail-project-nav-link detail-next-project"
              >
                <span>Next Project →</span>
                <strong>
                  {nextProject.title}
                </strong>
              </Link>
            )}
          </div>
        </nav>

        {/* Footer */}
        <footer className="detail-footer">
          <p>
            © {new Date().getFullYear()} Alliza Anne Caberte
          </p>
        </footer>
      </div>
    </main>
  );
}
