import { Op, Transaction } from "sequelize";

import { Project } from "../../models/project";
import { User } from "../../models/user";
import { ProjectUser } from "../../models/project-user";

import type {
  CreateProjectData,
  UpdateProjectData,
} from "@app/shared";

class ProjectRepository {
  async findAll() {
    return Project.findAll({
      include: [{
        model: User,
        as: "users",
        attributes: ["id", "name", "avatarUrl"],
        through: {
          attributes: [],
        },
      }],
    });
  }

  async findById(id: number, transaction?: Transaction) {
    return Project.findByPk(id, {
      include: [{
        model: User,
        as: "users",
        attributes: ["id", "name", "avatarUrl"],
        through: {
          attributes: [],
        },
      }],
      transaction,
    });
  }

  async findUsersByIds(
    userIds: number[],
    transaction: Transaction,
  ) {
    return User.findAll({
      where: {
        id: {
          [Op.in]: userIds,
        },
      },
      attributes: ["id"],
      transaction,
    });
  }

  async create(
    data: CreateProjectData,
    transaction: Transaction,
  ) {
    const { userIds, ...projectData } = data;

    return Project.create(projectData, {
      transaction,
    });
  }

  async update(
    project: Project,
    data: UpdateProjectData,
    transaction: Transaction,
  ) {
    const { userIds, ...projectData } = data;

    await project.update(projectData, {
      transaction,
    });

    return project;
  }

  async addUsers(
    projectId: number,
    userIds: number[],
    transaction: Transaction,
  ) {
    if (userIds.length === 0) {
      return;
    }

    await ProjectUser.bulkCreate(
      userIds.map((userId) => ({
        projectId,
        userId,
      })),
      {
        transaction,
      },
    );
  }

  async removeUsers(
    projectId: number,
    transaction: Transaction,
  ) {
    await ProjectUser.destroy({
      where: {
        projectId,
      },
      transaction,
    });
  }

  async delete(project: Project, transaction: Transaction) {
    await project.destroy({
      transaction,
    });
  }
}

export const projectRepository = new ProjectRepository();