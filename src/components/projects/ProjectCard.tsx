
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import "./ProjectCard.css";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="project-card">
      {/* Project Preview */}
      <div className="project-card-image">
        {!imageError ? (
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes="(max-width: 600px) 90vw, (max-width: 1024px) 45vw, 30vw"
            className="project-preview"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="project-image-placeholder">
            <svg
              width="42"
              height="42"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>

            <span>Project Preview</span>
          </div>
        )}
      </div>

      {/* Project Information */}
      <div className="project-card-content">
        <span className="project-category">
          {project.category}
        </span>

        <h3 className="project-title">
          {project.title}
        </h3>

        <p className="project-description">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="project-technologies">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="project-technology"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project Link */}
        <Link
          href={`/projects/${project.id}`}
          className="project-link"
          aria-label={`View ${project.title} project`}
        >
          View Project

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
        </Link>
      </div>
    </article>
  );
}
