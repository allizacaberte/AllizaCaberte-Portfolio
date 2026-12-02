
import type { Metadata } from "next";
import ProjectArchive from "@/components/projects/ProjectArchive";
import BotanicalJourney from "@/components/botanical/BotanicalJourney";

export const metadata: Metadata = {
  title: "Project Archive | Alliza Anne Caberte",
  description:
    "Explore my projects in web development, cybersecurity, software development, and quality engineering.",
};

export default function ProjectsPage() {
  return (
    <BotanicalJourney variant="archive">
      <ProjectArchive />
    </BotanicalJourney>
  );
}
