import { useEffect, useState } from "react";
import {
  getWorkflows,
  createWorkflow,
  deleteWorkflow,
  updateWorkflow,
} from "./api";

function App() {
  const [name, setName] = useState("");
  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <div>
      <h1>AI Workflow Builder</h1>
  
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Workflow name"
      />
      <button onClick={handleCreate}>
  Create Workflow
</button>
  
{loading && <p>Loading...</p>}
{error && <p>{error}</p>}

      {workflows.map((workflow) => (
        <div key={workflow.id}>
        <span>{workflow.name}</span>
      
        <button onClick={() => handleDelete(workflow.id)}>
          Delete
        </button>

        <button onClick={() => handleEdit(workflow.id)}>
          Edit
        </button>
      </div>
      ))}
    </div>
  );
}

export default App
