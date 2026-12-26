import { z } from "zod";
import { userSchema } from "./user";

export const projectStatuses = [
  "in_progress",
  "planned",
  "paused",
  "completed",
] as const;

export const projectStatusSchema = z.enum(projectStatuses);

export type ProjectStatus = z.infer<
  typeof projectStatusSchema
>;

const dateSchema = z.iso.date();

const projectFields = {
  title: z.string().trim().min(1).max(150),

  description: z.string().nullable().optional(),

  status: projectStatusSchema,

  startDate: dateSchema,

  endDate: dateSchema.nullable().optional(),

  userIds: z.array(z.number().int().positive()).optional(),
};

export const createProjectSchema = z
  .object({
    ...projectFields,

    status: projectStatusSchema.default("planned"),

    userIds: z.array(z.number().int().positive()).default([]),
  })
  .superRefine((data, ctx) => {
    if (data.endDate && data.endDate < data.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "Дата окончания не может быть раньше даты начала",
      });
    }
  });

export const updateProjectSchema = z
  .object(projectFields)
  .partial()
  .superRefine((data, ctx) => {
    if (
      data.startDate &&
      data.endDate &&
      data.endDate < data.startDate
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "Дата окончания не может быть раньше даты начала",
      });
    }
  });

export const projectSchema = z.object({
  id: z.number().int().positive(),

  title: z.string(),

  description: z.string().nullable(),

  status: projectStatusSchema,

  startDate: dateSchema,

  endDate: dateSchema.nullable(),

  users: z.array(userSchema),
});

export const projectIdSchema = z.coerce
  .number()
  .int()
  .positive();

export type Project = z.infer<typeof projectSchema>;

export type CreateProjectDto = z.input<
  typeof createProjectSchema
>;

export type CreateProjectData = z.output<
  typeof createProjectSchema
>;

export type UpdateProjectDto = z.input<
  typeof updateProjectSchema
>;

export type UpdateProjectData = z.output<
  typeof updateProjectSchema
>;