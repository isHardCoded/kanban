import { sequelize } from "../../config/db";
import { projectRepository } from "./repository";
import { AppError } from "../../errors/app-error";

import type {
  CreateProjectData,
  UpdateProjectData,
} from "@app/shared";

class ProjectService {
  async getAll() {
    return projectRepository.findAll();
  }

  async getById(id: number) {
    const project = await projectRepository.findById(id);

    if (!project) {
      throw new AppError("Проект не найден", 404);
    }

    return project;
  }

  async create(data: CreateProjectData) {
    return sequelize.transaction(async (transaction) => {
      const userIds = [...new Set(data.userIds)];

      if (userIds.length > 0) {
        const users = await projectRepository.findUsersByIds(
          userIds,
          transaction,
        );

        if (users.length !== userIds.length) {
          throw new AppError(
            "Один или несколько пользователей не найдены",
            400,
          );
        }
      }

      const project = await projectRepository.create(
        {
          ...data,
          userIds,
        },
        transaction,
      );

      await projectRepository.addUsers(
        project.id,
        userIds,
        transaction,
      );

      return projectRepository.findById(
        project.id,
        transaction,
      );
    });
  }

  async update(id: number, data: UpdateProjectData) {
    return sequelize.transaction(async (transaction) => {
      const project = await projectRepository.findById(
        id,
        transaction,
      );

      if (!project) {
        throw new AppError("Проект не найден", 404);
      }

      if (data.userIds !== undefined) {
        const userIds = [...new Set(data.userIds)];

        if (userIds.length > 0) {
          const users = await projectRepository.findUsersByIds(
            userIds,
            transaction,
          );

          if (users.length !== userIds.length) {
            throw new AppError(
              "Один или несколько пользователей не найдены",
              400,
            );
          }
        }

        await projectRepository.removeUsers(
          id,
          transaction,
        );

        await projectRepository.addUsers(
          id,
          userIds,
          transaction,
        );
      }

      await projectRepository.update(
        project,
        data,
        transaction,
      );

      return projectRepository.findById(
        id,
        transaction,
      );
    });
  }

  async delete(id: number) {
    return sequelize.transaction(async (transaction) => {
      const project = await projectRepository.findById(
        id,
        transaction,
      );

      if (!project) {
        throw new AppError("Проект не найден", 404);
      }

      await projectRepository.delete(
        project,
        transaction,
      );

      return {
        message: "Проект успешно удалён",
      };
    });
  }
}

export const projectService = new ProjectService();