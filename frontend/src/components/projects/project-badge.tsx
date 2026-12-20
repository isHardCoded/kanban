import type { ProjectStatus } from "@/types/project";
import { Badge } from "../ui/badge";

const statusConfig: Record<ProjectStatus, { label: string; className: string}> = {
  planning: {
    label: 'Планируется',
    className: 'bg-slate-100 text-slate-700',
  },
  'in-progress': {
    label: 'В работе',
    className: 'bg-blue-100 text-blue-700',
  },
  completed: {
    label: 'Завершён',
    className: 'bg-green-100 text-green-700',
  },
  'on-hold': {
    label: 'Приостановлен',
    className: 'bg-amber-100 text-amber-700',
  },
}

interface ProjectBadge {
  status: ProjectStatus
}

export function ProjectBadge({ status }: ProjectBadge) {
  return <Badge className={statusConfig[status].className} variant="secondary">{statusConfig[status].label}</Badge>
}