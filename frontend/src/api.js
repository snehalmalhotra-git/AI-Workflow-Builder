const API_URL = "https://ai-workflow-builder-backend-466a.onrender.com";

export async function getWorkflows() {
    const response = await fetch(`${API_URL}/workflows`);
    return response.json();
  }

  export async function createWorkflow(name) {
    const response = await fetch(`${API_URL}/workflows`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });
  
    return response.json();
  }

  export async function deleteWorkflow(id) {
    await fetch(`${API_URL}/workflows/${id}`, {
      method: "DELETE",
    });
  }

  export async function updateWorkflow(id, name) {
    await fetch(`${API_URL}/workflows/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });
  }

  export async function createStep(workflowId, prompt) {
    const response = await fetch(
      `${API_URL}/workflows/${workflowId}/steps`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      }
    );
  
    return response.json();
  }

  export async function deleteStep(id) {
    await fetch(`${API_URL}/steps/${id}`, {
      method: "DELETE",
    });
  }

  export async function runStep(id, apiKey) {
    const response = await fetch(`${API_URL}/steps/${id}/run`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        apiKey,
      }),
    });
  
    const data = await response.json();
  
    if (!response.ok) {
      throw data.error;
    }
  
    return data;
  }

  export async function runWorkflow(id, apiKey, input) {
    const response = await fetch(`${API_URL}/workflows/${id}/run`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        apiKey,
        input,
      }),
    });
  
    const data = await response.json();
  
    if (!response.ok) {
      throw data.error;
    }
  
    return data;
  }

