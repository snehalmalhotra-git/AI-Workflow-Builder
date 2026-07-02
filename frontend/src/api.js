const API_URL = "http://localhost:5000";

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