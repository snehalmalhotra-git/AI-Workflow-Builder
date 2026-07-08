import prisma from "../db/prisma.js";
import { generateText } from "../ai.js";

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
  const workflows = await prisma.workflow.findMany({
    include : {
      steps: true,
    },
  });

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

  await prisma.step.deleteMany({
    where: {
      workflowId: Number(id),
    },
  });

  await prisma.workflow.delete({
    where: {
      id: Number(id),
    },
  });

  res.json({ message: "Workflow deleted" });
}

export async function createStep(req, res) {
  try {
  const { id } = req.params;
  const { prompt } = req.body;
  const stepCount = await prisma.step.count({
    where: {
      workflowId: Number(id),
    },
  });

  if (!prompt) {
    return res.status(400).json({
      error: "Prompt is required",
    });
  }
  const step = await prisma.step.create({
    data: {
      workflowId: Number(id),
      prompt,
      order: stepCount + 1,
    },
  });
  res.status(201).json(step);
  } catch (error){ 
    return res.status(500).json({
      error: "Something went wrong",
    });
  }
}

export async function getWorkflow(req, res) {
  try {
const { id } =req.params;
const workflow = await prisma.workflow.findUnique({
  where: {
    id: Number(id),
  },
  include: {
    steps: true,
  },
});
if (!workflow) {
  return res.status(404).json({
    error: "Workflow not found",
  });
}
res.json(workflow);
  } catch (error) {
    return res.status(500).json({
      error: "Something went wrong",
    });
  }
}

export async function deleteStep(req, res) {
  try {
    const { id } = req.params;

    await prisma.step.delete({
      where: {
        id: Number(id),
      },
    });
    
    res.json({
      message: "Step deleted",
    });
  } catch (error) {
    return res.status(500).json({
      error: "Something went wrong",
    });
  }
}

export async function updateStep(req, res) {
  try {
const { id } = req.params;
const { prompt } = req.body;
if (!prompt) {
  return res.status(400).json({
    error: "Prompt is required",
  });
}
const step = await prisma.step.update({
  where: {
    id: Number(id),
  },
  data: {
    prompt,
  },
});
res.json(step);
  } catch (error) {
  if (error.code === "P2025") {
    return res.status(404).json({
      error: "Step not found",
    });
  }

  return res.status(500).json({
    error: "Something went wrong",
  });
}
}

export async function runStep(req, res) {
  try {
    const { id } = req.params;
    const { apiKey } = req.body;

    if (!apiKey) {
      return res.status(400).json({
        error: "API key is required",
      });
    }
    const step = await prisma.step.findUnique({
      where: {
        id: Number(id),
      },
    });
    if (!step) {
      return res.status(404).json({
        error: "Step not found",
      });
    }
    const result = await generateText(apiKey, step.prompt);
    const updatedStep = await prisma.step.update({
      where: {
        id: Number(id),
      },
      data: {
        result,
      },
    });
    res.json(updatedStep);
  } catch (error) {
    if (
      error.status === 400 &&
      error.message.includes("API_KEY_INVALID")
    ) {
      return res.status(401).json({
        error: {
          code: "INVALID_API_KEY",
          message: "Invalid Gemini API key.",
        },
      });
    }
  
    return res.status(500).json({
      error: {
        code: "AI_GENERATION_FAILED",
        message: "Failed to generate AI response.",
      },
    });
  }
}

export async function runWorkflow(req, res) {
  try {
    const { id } = req.params;
    const { apiKey, input } = req.body;

    if (!apiKey) {
      return res.status(400).json({
        error: {
          code: "API_KEY_REQUIRED",
          message: "Please enter your Gemini API key.",
        },
      });
    }
    if (!input) {
      return res.status(400).json({
        error: {
          code: "INPUT_REQUIRED",
          message: "Please provide workflow input.",
        },
      });
    }

    const workflow = await prisma.workflow.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        steps: {
          orderBy: {
            order: "asc",
          },
        },
      },
    });
    if (!workflow) {
      return res.status(404).json({
        error: {
          code: "WORKFLOW_NOT_FOUND",
          message: "Workflow not found.",
        },
      });
    }
    let previousResult = "";
    for (const step of workflow.steps) {
      let prompt;

      if (step.order === 1) {
        prompt = `
      User Input:
      
      ${input}
      
      Your Task:
      
      ${step.prompt}
      `;
      } else {
        prompt = `
      Previous Step Output:
      ${previousResult}
      
      Current Task:   

      ${step.prompt}
      `;
      }
      const result = await generateText(apiKey, prompt);
      await prisma.step.update({
        where: {
          id: step.id,
        },
        data: {
          result,
        },
      });
      previousResult = result;
    }
    const updatedWorkflow = await prisma.workflow.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        steps: {
          orderBy: {
            order: "asc",
          },
        },
      },
    });
    
    res.json(updatedWorkflow);
  } catch (error) {
    return res.status(500).json({
      error: {
        code: "WORKFLOW_RUN_FAILED",
        message: "Failed to run workflow.",
      },
    });
  }
}


