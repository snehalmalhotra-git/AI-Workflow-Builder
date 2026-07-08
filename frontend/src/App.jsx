import { useEffect, useState } from "react";
import {
  getWorkflows,
  createWorkflow,
  deleteWorkflow,
  updateWorkflow,
  createStep,
  deleteStep,
  runStep,
  runWorkflow,
} from "./api";

function App() {
  const [name, setName] = useState("");
  const [stepPrompt, setStepPrompt] = useState("");
  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [apiKey, setApiKey] = useState("");
  const [runningStepId, setRunningStepId] = useState(null);
  const [expandedSteps, setExpandedSteps] = useState({});
  const [workflowInputs, setWorkflowInputs] = useState({});
 

  useEffect(() => {
    async function loadWorkflows() {
      try{const data = await getWorkflows();
      setWorkflows(data);
    } 
    catch {
      setError("Failed to load workflows")
    }
    finally{
      setLoading(false);
    }
    }
    loadWorkflows();
  }, []);
  async function handleCreate() {
    await createWorkflow(name);
  
    const data = await getWorkflows();
    setWorkflows(data);
  
    setName("");
  }

  async function handleCreateStep(workflowId) {
    if (!stepPrompt) return;
  
    await createStep(workflowId, stepPrompt);
  
    const data = await getWorkflows();
    setWorkflows(data);
  
    setStepPrompt("");
  }

  async function handleDelete(id) {
    await deleteWorkflow(id);
  
    const data = await getWorkflows();
    setWorkflows(data);
  }

  async function handleEdit(id) {
    const newName = prompt("Enter new workflow name:");
  
    if (!newName) return;
  
    await updateWorkflow(id, newName);
  
    const data = await getWorkflows();
    setWorkflows(data);
  }

  async function handleDeleteStep(id) {
    await deleteStep(id);
  
    const data = await getWorkflows();
    setWorkflows(data);
  }

  async function handleRunStep(id) {
    if (!apiKey.trim()) {
      setError({
        code: "API_KEY_REQUIRED",
        message: "Please enter your Gemini API key.",
      });
      return;
    }

setError(null);
setRunningStepId(id);

  try {
    await runStep(id, apiKey);

    const data = await getWorkflows();
    setWorkflows(data);
  } catch (err) {
    setError(err);
  } finally {
    setRunningStepId(null);
  }
}

function toggleStep(stepId) {
  setExpandedSteps((prev) => ({
    ...prev,
    [stepId]: !prev[stepId],
  }));
}

async function handleRunWorkflow(id) {
  if (!apiKey.trim()) {
    setError({
      code: "API_KEY_REQUIRED",
      message: "Please enter your Gemini API key.",
    });
    return;
  }
  if (!workflowInputs[id].trim()) {
    setError({
      code: "INPUT_REQUIRED",
      message: "Please enter workflow input.",
    });
    return;
  }

  setError(null);
  setRunningStepId(`workflow-${id}`);

  try {
    await runWorkflow(id, apiKey, workflowInputs[id]);

    const data = await getWorkflows();
    setWorkflows(data);
  } catch (err) {
    setError(err);
  } finally {
    setRunningStepId(null);
  }
}
function confirmDeleteWorkflow(id) {
  if (window.confirm("Delete this workflow?")) {
    handleDelete(id);
  }
}

function confirmDeleteStep(id) {
  if (window.confirm("Delete this step?")) {
    handleDeleteStep(id);
  }
}

const colors = {
  background: "#121212",
  card: "#1E1E1E",
  cardSecondary: "#2A2A2A",
  border: "#3A3A3A",

  primary: "#4F46E5",
  primaryHover: "#4338CA",

  danger: "#DC2626",

  text: "#FFFFFF",
  textSecondary: "#A1A1AA",
};

const inputStyle = {
  backgroundColor: "#1f1f1f",
  width: "100%",
  padding: "12px",
  marginBottom: "16px",
  borderRadius: "8px",
  border: "1px solid #555",
  backgroundColor: "#2a2a2a",
  color: "white",
  boxSizing: "border-box",
};

const buttonStyle = {
  padding: "10px 18px",
  borderRadius: "8px",
  border: "none",
  backgroundColor: colors.primary,
  color: colors.text,
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "14px",
};

const dangerButtonStyle = {
  ...buttonStyle,
  backgroundColor: colors.danger,
};

const cardStyle = {
  border: `1px solid ${colors.border}`,
  borderRadius: "12px",
  padding: "24px",
  marginBottom: "30px",
  backgroundColor: colors.card,
};

const secondaryButtonStyle = {
  ...buttonStyle,
  backgroundColor: "#4B5563",
};

  return (
    <div
  style={{
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "40px 20px",
  }}
>
<h1
  style={{
    textAlign: "center",
    marginBottom: "10px",
    fontSize: "48px",
  }}
>
  AI Workflow Builder
</h1>

<p
  style={{
    textAlign: "center",
    color: "#888",
    marginBottom: "40px",
  }}
>
  Build reusable AI workflows by chaining multiple prompts together.
</p>
  
<div
  style={{
    border: "1px solid #444",
    borderRadius: "12px",
    padding: "24px",
    marginBottom: "40px",
  }}
>
  <h2>🔑 Gemini API Key</h2>
  
  <p style={{ color: "#888", marginTop: "-10px" }}>
    Your API key is used only to execute your workflows.
  </p>
  
<label
style={{
  display: "block",
  marginBottom: "8px",
  fontWeight: "bold",
}}
>
Gemini API Key
</label>
<input
  style={inputStyle}
  type="password"
  value={apiKey}
  onChange={(e) => setApiKey(e.target.value)}
  placeholder="Paste your Gemini API Key"
/>

<label
style={{
  marginTop: "24px",
  display: "block",
  marginBottom: "8px",
  fontWeight: "bold",
}}
>
Workflow Name
</label>
<input
  style={inputStyle}
  type="text"
  value={name}
  onChange={(e) => setName(e.target.value)}
  placeholder="Enter workflow name"
/>

{error && (
  <p style={{ color: "red" }}>
    {error.message}
  </p>
)}

      <button 
      style={{
        ...buttonStyle,
        marginRight: "10px",
      }}
      onClick={handleCreate}>
  Create Workflow
</button>
</div>
  
{loading && <p>Loading...</p>}

      {workflows.map((workflow) => (
        <div
        key={workflow.id}
        style={cardStyle}
      >
        <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  }}
>
  <h2 style={{ margin: 0 }}>
    {workflow.name}
  </h2>

  <div>
    <button 
      style={{
        ...secondaryButtonStyle,
        marginRight: "10px",
      }}
    onClick={() => handleEdit(workflow.id)}>
      ✏ Edit
    </button>

<button
style={{
  ...dangerButtonStyle,
  marginRight: "10px",
}}
onClick={() => confirmDeleteWorkflow(workflow.id)}
>
      🗑 Delete
    </button>
  </div>
</div>
<button
style={{
  ...buttonStyle,
  marginRight: "10px",
}}
  onClick={() => handleRunWorkflow(workflow.id)}
  disabled={runningStepId === `workflow-${workflow.id}`}
>
  {runningStepId === `workflow-${workflow.id}`
    ? "Running Workflow..."
    : "Run Workflow"}
</button>

<label
  style={{
    display: "block",
    marginTop: "20px",
    marginBottom: "8px",
    fontWeight: "bold",
  }}
>
  Input
</label>

<textarea
  value={workflowInputs[workflow.id] || ""}
  onChange={(e) =>
    setWorkflowInputs({
      ...workflowInputs,
      [workflow.id]: e.target.value,
    })
  }
  placeholder="Enter your topic, code, article, resume, or any other input..."
  style={{
    width: "100%",
    minHeight: "120px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #555",
    backgroundColor: "#2a2a2a",
    color: "white",
    marginBottom: "20px",
    boxSizing: "border-box",
    resize: "vertical",
  }}
/>

      
        <div>
{workflow.steps.map((step) => (
<div
key={step.id}
style={{
  border: "1px solid #555",
  borderRadius: "10px",
  padding: "16px",
  marginBottom: "16px",
  backgroundColor: "#2a2a2a",
}}
>
<h3
style={{
  marginTop: 0,
  marginBottom: "12px",
  fontSize: "18px",
}}
>
Step {step.order}
</h3>

<p
style={{
  marginBottom: "20px",
}}
>
{step.prompt}
</p>

<button
style={{
  ...buttonStyle,
  marginRight: "10px",
}}
onClick={() => handleRunStep(step.id)}
disabled={runningStepId === step.id}
>
{runningStepId === step.id ? "Generating..." : "Run"}
</button>

{step.result && (
  <div>
    <button 
      style={{
        ...buttonStyle,
        marginRight: "10px",
      }}
      onClick={() => toggleStep(step.id)}>
      {expandedSteps[step.id] ? "Hide Result ▲" : "Show Result ▼"}
    </button>

{expandedSteps[step.id] && (
  <div
    style={{
      backgroundColor: colors.background,
      border: `1px solid ${colors.border}`,
      borderRadius: "8px",
      padding: "16px",
      marginTop: "12px",
      whiteSpace: "pre-wrap",
      lineHeight: "1.6",
      color: colors.text,
      maxHeight: "350px",
      overflowY: "auto",
    }}
  >
    {step.result}
  </div>
)}
  </div>
)}

    <button 
    style={{...dangerButtonStyle,
      marginRight: "10px",
    }}
    onClick={() => confirmDeleteStep(step.id)}>
      Delete Step
    </button>
  </div>
))}
  </div>

  <input
  style={inputStyle}
  type="text"
  value={stepPrompt}
  onChange={(e) => setStepPrompt(e.target.value)}
  placeholder="Step prompt"
/>

<button 
style={{...buttonStyle,
  marginRight: "10px",
}}
onClick={() => handleCreateStep(workflow.id)}>
  Add Step
</button>

      </div>
      ))}
    </div>
  );
}

export default App
