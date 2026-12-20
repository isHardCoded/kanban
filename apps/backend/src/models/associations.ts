import { User } from "./user";
import { Project } from "./project";
import { ProjectUser } from "./project-user";

User.belongsToMany(Project, {
  through: ProjectUser,
  foreignKey: "userId",
  otherKey: "projectId",
  as: "projects",
});

Project.belongsToMany(User, {
  through: ProjectUser,
  foreignKey: "projectId",
  otherKey: "userId",
  as: "users",
});