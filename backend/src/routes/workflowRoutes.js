import express from "express";
import {
    createWorkflow,
    getWorkflows,
    getWorkflow,
    updateWorkflow,
    deleteWorkflow,
    createStep,
    updateStep,
    deleteStep,
    runStep,
    runWorkflow,
  } from "../controllers/workflowController.js";

const router = express.Router();

router.post("/workflows", createWorkflow);
router.get("/workflows", getWorkflows);
router.patch("/workflows/:id", updateWorkflow);
router.delete("/workflows/:id", deleteWorkflow);
router.post("/workflows/:id/steps", createStep);
router.get("/workflows/:id", getWorkflow);
router.delete("/steps/:id", deleteStep);
router.patch("/steps/:id", updateStep);
router.post("/steps/:id/run", runStep);
router.post("/workflows/:id/run", runWorkflow);

export default router;