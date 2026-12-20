import { Project } from "@/types/project";
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "../ui/card";
import { ProjectBadge } from "./project-badge";
import { CalendarClock } from "lucide-react";
import { formatDate } from "@/lib/format-date";
import { AvatarStack } from "./avatar-stack";

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="h-56">
      <CardContent className="flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-2 min-w-0 font-bold wrap-anywhere">
            {project.title}
          </CardTitle>
          <ProjectBadge status={project.status} />
        </div>
        <CardDescription className="line-clamp-3">
          {project.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="mt-auto justify-between">
        <div className="flex items-center gap-1">
          <CalendarClock color="#6a7282" size={14} />
          <span className="text-[12px] text-gray-500">{formatDate(project.end)}</span>
        </div>
        <AvatarStack users={project.users} />
      </CardFooter>
    </Card>
  )
}
