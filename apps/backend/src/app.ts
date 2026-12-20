import express, { type Express } from "express";

import projectRoutes from "./modules/project/routes"
import { errorMiddleware } from "./middlewares/error"

const app: Express = express();

app.use(express.json());

app.use("/api/projects", projectRoutes);

app.use(errorMiddleware);

export default app;