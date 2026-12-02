
import Hero from "@/components/hero/Hero";
import FeaturedProjects from "@/components/projects/FeaturedProjects";
import Skills from "@/components/skills/Skills";
import Contact from "@/components/contact/Contact";

import BotanicalJourney from "@/components/botanical/BotanicalJourney";

export default function Home() {
  return (
    <main>
      <Hero />
      <BotanicalJourney>
        <FeaturedProjects />
        <Skills />
      </BotanicalJourney>
      <Contact />
    </main>
  );
}
