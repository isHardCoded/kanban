import type { RequestHandler } from "express";
import z from "zod";

import {
  createProjectSchema,
  updateProjectSchema,
  projectIdSchema,
} from "@app/shared";

import { projectService } from "./service";

class ProjectController {
  getAll: RequestHandler = async (_req, res, next) => {
    try {
      const projects = await projectService.getAll();

      res.status(200).json({
        data: projects,
      });
    } catch (error) {
      next(error);
    }
  };

  getById: RequestHandler = async (req, res, next) => {
    try {
      const id = projectIdSchema.safeParse(req.params.id);

      if (!id.success) {
        res.status(400).json({
          message: "Некорректный ID проекта",
        });
        return;
      }

      const project = await projectService.getById(
        id.data,
      );

      res.status(200).json({
        data: project,
      });
    } catch (error) {
      next(error);
    }
  };

  create: RequestHandler = async (req, res, next) => {
    try {
      const result = createProjectSchema.safeParse(req.body);

      if (!result.success) {
        res.status(400).json({
          message: "Ошибка валидации",
          errors: z.treeifyError(result.error),
        });
        return;
      }

      const project = await projectService.create(result.data);

      res.status(201).json({
        message: "Проект успешно создан",
        data: project,
      });
    } catch (error) {
      next(error);
    }
  };

  update: RequestHandler = async (req, res, next) => {
    try {
      const id = projectIdSchema.safeParse(req.params.id);

      if (!id.success) {
        res.status(400).json({
          message: "Некорректный ID проекта",
        });
        return;
      }

      const result = updateProjectSchema.safeParse(req.body);

      if (!result.success) {
        res.status(400).json({
          message: "Ошибка валидации",
          errors: z.treeifyError(result.error),
        });
        return;
      }

      const project = await projectService.update(
        id.data,
        result.data,
      );

      res.status(200).json({
        message: "Проект успешно обновлён",
        data: project,
      });
    } catch (error) {
      next(error);
    }
  };

  delete: RequestHandler = async (req, res, next) => {
    try {
      const id = projectIdSchema.safeParse(req.params.id);

      if (!id.success) {
        res.status(400).json({
          message: "Некорректный ID проекта",
        });
        return;
      }

      const result = await projectService.delete(
        id.data,
      );

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}

export const projectController = new ProjectController();