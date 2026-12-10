import { Router } from "express";

// GET /health returns 200 with the body "ok".
export const healthRouter = Router();

healthRouter.get("/health", (_req, res) => {
  res.status(200).send("ok");
});
