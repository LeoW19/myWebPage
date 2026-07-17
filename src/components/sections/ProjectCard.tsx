import { ExternalLink } from "lucide-react";
import type { Project } from "@/content/projects";
import { Card } from "@/components/ui/Card";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card>
      <p className="font-heading text-lg font-bold">{project.title}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
          >
            {tag}
          </span>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{project.description}</p>
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
    </Card>
  );
}
