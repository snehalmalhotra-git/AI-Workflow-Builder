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

export async function updateWorkflow(req, res) {
  try {const { id } = req.params;
  const { name } = req.body;

  if (!name){
    return res.status(400).json({ error: "Name is required" })
}

  const workflow = await prisma.workflow.update({
    where: {
      id: Number(id),
    },
    data: {
      name,
    },
  });
  res.json(workflow);
  } catch (error){
    if (error.code === "P2025") {
      return res.status(404).json({
        error: "Workflow not found",
      });
    }return res.status(500).json({
    error: "Something went wrong",
  });}
}

export async function deleteWorkflow(req, res) {
  const { id } = req.params;

  await prisma.workflow.delete({
    where: {
      id: Number(id),
    },
  });

  res.json({ message: "Workflow deleted" });
}


