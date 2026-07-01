import express from "express";
import { createWorkflow, getWorkflows } from "../controllers/workflowController.js";

const router = express.Router();

router.post("/workflows", createWorkflow);
router.get("/workflows", getWorkflows);

export default router;