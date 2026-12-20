import {
  Model,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
} from "sequelize";

import { sequelize } from "../config/db";

export class ProjectUser extends Model<
  InferAttributes<ProjectUser>,
  InferCreationAttributes<ProjectUser>
> {
  declare userId: number;
  declare projectId: number;
}

ProjectUser.init(
  {
    userId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: "users",
        key: "id",
      },
      onDelete: "CASCADE",
    },

    projectId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: "projects",
        key: "id",
      },
      onDelete: "CASCADE",
    },
  },
  {
    sequelize,
    tableName: "project_users",
    timestamps: false,
  }
);