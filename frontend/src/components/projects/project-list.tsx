import { projects } from "@/data/projects";
import { ProjectCard } from "./project-card";

export function ProjectList() {
  return <ul className="flex w-full gap-4">
      {projects.map((project) => (
        <li key={project.id} className="w-full">
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
}