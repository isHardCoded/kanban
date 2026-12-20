
import {
  Model,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from "sequelize";

import { sequelize } from "../config/db";

export type ProjectStatus =
  | "in_progress"
  | "planned"
  | "paused"
  | "completed";

export class Project extends Model<
  InferAttributes<Project>,
  InferCreationAttributes<Project>
> {
  declare id: CreationOptional<number>;
  declare title: string;
  declare description: string | null;
  declare status: CreationOptional<ProjectStatus>;
  declare startDate: string;
  declare endDate: string | null;
}

Project.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM(
        "in_progress",
        "planned",
        "paused",
        "completed"
      ),
      allowNull: false,
      defaultValue: "planned",
    },

    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "projects",
    timestamps: false
  }
);
