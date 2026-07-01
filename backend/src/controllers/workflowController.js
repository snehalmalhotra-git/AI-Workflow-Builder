import prisma from "../db/prisma.js";

export async function createWorkflow(req, res) {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  const workflow = await prisma.workflow.create({
    data: {
      name,
    },
  });

  res.status(201).json(workflow);
}

export async function getWorkflows(req, res) {
  const workflows = await prisma.workflow.findMany();

  res.json(workflows);
}



