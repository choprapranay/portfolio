import Block from "@/components/Block";
import Hero from "@/components/Hero";
import ExperienceGrid from "@/components/ExperienceGrid";
import NanoProjects from "@/components/NanoProjects";
import { experience, profile, projects } from "@/data/content";

export default function Home() {
  return (
    <>
      <Hero about={profile.about} />

      <Block id="experience" title="Experience" wide>
        <ExperienceGrid items={experience} />
      </Block>
      <Block id="projects" title="Projects" sticky>
        <NanoProjects items={projects} />
      </Block>
    </>
  );
}
