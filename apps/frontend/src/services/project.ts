import { api } from "@/api";

import type {
  Project,
  CreateProjectDto,
  UpdateProjectDto,
  ApiResponse,
  ApiMessageResponse,
} from "@app/shared";

export const projectService = {
  async getAll(): Promise<Project[]> {
    const response = await api.get<ApiResponse<Project[]>>(
      "/projects"
    );

    return response.data;
  },

  async getById(id: number): Promise<Project> {
    const response = await api.get<ApiResponse<Project>>(
      `/projects/${id}`
    );

    return response.data;
  },

  async create(data: CreateProjectDto): Promise<Project> {
    const response = await api.post<ApiResponse<Project>>(
      "/projects",
      data
    );

    return response.data;
  },

  async update(
    id: number,
    data: UpdateProjectDto
  ): Promise<Project> {
    const response = await api.put<ApiResponse<Project>>(
      `/projects/${id}`,
      data
    );

    return response.data;
  },

  async delete(id: number): Promise<ApiMessageResponse> {
    return api.delete<ApiMessageResponse>(
      `/projects/${id}`
    );
  },
};