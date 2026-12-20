import type { ErrorRequestHandler } from "express";

interface AppError extends Error {
  statusCode?: number;
}

export const errorMiddleware: ErrorRequestHandler = (
  error: AppError,
  _req,
  res,
  _next,
) => {
  const statusCode = error.statusCode ?? 500;

  console.error(`ERROR [${statusCode}]: ${error}`)

  res.status(statusCode).json({
    message: 
      statusCode === 500
        ? "Внутренняя ошибка сервера"
        : error.message,
  });
};