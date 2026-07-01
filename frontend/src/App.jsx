import { useEffect, useState } from "react";
import { getWorkflows, createWorkflow } from "./api";

function App() {
  const [name, setName] = useState("");
  const [workflows, setWorkflows] = useState([]);
  useEffect(() => {
    async function loadWorkflows() {
      const data = await getWorkflows();
      setWorkflows(data);
    }
    loadWorkflows();
  }, []);
  async function handleCreate() {
    await createWorkflow(name);
  
    const data = await getWorkflows();
    setWorkflows(data);
  
    setName("");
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
  
      {workflows.map((workflow) => (
        <p key={workflow.id}>{workflow.name}</p>
      ))}
    </div>
  );
}

export default App
