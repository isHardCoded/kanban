export type ProjectStatus =
  | 'planning'
  | 'in-progress'
  | 'completed'
  | 'on-hold'

export type Project = {
  id: number
  title: string
  description: string
  status: ProjectStatus
  tasks: Task[]
  users: User[]
  start: Date
  end: Date
}