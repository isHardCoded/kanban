"use client"

import { create } from "zustand"

import type {
  Project,
  CreateProjectDto,
  UpdateProjectDto,
} from "@app/shared"

import { projectService } from "@/services/project"

interface ProjectState {
  projects: Project[]
  isLoading: boolean
  isInitialized: boolean
  error: string | null
}

interface ProjectActions {
  fetchProjects: () => Promise<void>

  createProject: (data: CreateProjectDto) => Promise<Project>

  updateProject: (
    id: number,
    data: UpdateProjectDto
  ) => Promise<Project>

  deleteProject: (id: number) => Promise<void>
}

type ProjectStore = ProjectState & ProjectActions

export const useProjectStore = create<ProjectStore>()(
  (set, get) => ({
    projects: [],
    isLoading: false,
    isInitialized: false,
    error: null,

    fetchProjects: async () => {
      if (get().isLoading) return

      set({
        isLoading: true,
        error: null,
      })

      try {
        const projects = await projectService.getAll()

        set({
          projects,
          isInitialized: true,
        })
      } catch (error) {
        set({
          error:
            error instanceof Error
              ? error.message
              : "Не удалось загрузить проекты",
        })
      } finally {
        set({ isLoading: false })
      }
    },

    createProject: async (data) => {
      const project = await projectService.create(data)

      set((state) => ({
        projects: [...state.projects, project],
      }))

      return project
    },

    updateProject: async (id, data) => {
      const updatedProject =
        await projectService.update(id, data)

      set((state) => ({
        projects: state.projects.map((project) =>
          project.id === id ? updatedProject : project
        ),
      }))

      return updatedProject
    },

    deleteProject: async (id) => {
      await projectService.delete(id)

      set((state) => ({
        projects: state.projects.filter(
          (project) => project.id !== id
        ),
      }))
    },
  })
)