import { z } from "zod";

const projectStatuses = [
  "in_progress",
  "planned",
  "paused",
  "completed",
] as const;

const dateSchema = z.string().refine((value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}, "Некорректная дата");

const projectFields = {
  title: z.string().trim().min(1).max(150),

  description: z.string().nullable().optional(),

  status: z.enum(projectStatuses),

  startDate: dateSchema,

  endDate: dateSchema.nullable().optional(),

  userIds: z.array(z.number().int().positive()).optional(),
};

export const createProjectSchema = z
  .object({
    ...projectFields,
    status: z.enum(projectStatuses).default("planned"),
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
  .object({
    ...projectFields,
  })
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

export const projectIdSchema = z.coerce
  .number()
  .int()
  .positive();

export type CreateProjectDto = z.infer<typeof createProjectSchema>;
export type UpdateProjectDto = z.infer<typeof updateProjectSchema>;