import { Project } from "@/types/project";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { ProjectBadge } from "./project-badge";
import { CalendarClock } from "lucide-react";
import { formatDate } from "@/lib/format-date";
import Image from "next/image";
import { AvatarStack } from "./avatar-stack";

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return <Card className="relative w-full max-w-sm">
      <CardHeader>
        <CardAction>
          <ProjectBadge status={project.status} />
        </CardAction>
        <CardTitle className="font-bold line-clamp-2">{project.title}</CardTitle>
        <CardDescription className="line-clamp-3">
          {project.description}
        </CardDescription>
      </CardHeader>
      <CardFooter className="justify-between">
        <div className="flex items-center gap-1">
          <CalendarClock color="#6a7282" size={14} />
          <span className="text-[12px] text-gray-500">{formatDate(project.end)}</span>
        </div>
        <AvatarStack users={project.users} />
      </CardFooter>
    </Card>
}