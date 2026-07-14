import type { Metadata } from "next";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: `Projekte – ${siteConfig.name}`,
};

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
        Projekte
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
