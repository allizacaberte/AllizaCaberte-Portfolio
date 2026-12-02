
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  projects,
  getProjectById,
} from "@/data/projects";

import ProjectDetail from "@/components/projects/ProjectDetail";
import BotanicalJourney from "@/components/botanical/BotanicalJourney";

type ProjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Alliza Anne Caberte`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex(
    (item) => item.id === id
  );

  const previousProject =
    projects[currentIndex - 1];

  const nextProject =
    projects[currentIndex + 1];

  return (
    <BotanicalJourney variant="archive">
      <ProjectDetail
        project={project}
        previousProject={previousProject}
        nextProject={nextProject}
      />
    </BotanicalJourney>
  );
}
