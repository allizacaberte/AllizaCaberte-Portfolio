
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import "./ArchiveCard.css";

type ArchiveCardProps = {
  project: Project;
};

export default function ArchiveCard({
  project,
}: ArchiveCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="archive-card">
      {/* Project Preview */}
      <div className="archive-card-image">
        {!imageError ? (
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes="(max-width: 600px) 90vw, (max-width: 1024px) 45vw, 30vw"
            className="archive-preview"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="archive-image-placeholder">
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
      <div className="archive-card-content">
        <span className="archive-card-category">
          {project.category}
        </span>

        <h2 className="archive-card-title">
          {project.title}
        </h2>

        <p className="archive-card-description">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="archive-card-technologies">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="archive-technology"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project Detail Link */}
        <Link
          href={`/projects/${project.id}`}
          className="archive-card-link"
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
