import { projects } from "@/data/projects";
import { ProjectCard } from "./project-card";

export function ProjectList() {
  return (
    <ul className="flex flex-wrap gap-4">
      {projects.map((project) => (
        <li key={project.id} className="w-sm max-w-full shrink-0">
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  )
}
