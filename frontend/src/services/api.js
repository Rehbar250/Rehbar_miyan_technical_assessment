// services/api.js
// API client for communicating with the FastAPI backend.

const API_BASE = 'http://localhost:8000';

/**
 * Submit pipeline data (nodes + edges) for DAG validation.
 *
 * @param {Array} nodes — React Flow nodes array
 * @param {Array} edges — React Flow edges array
 * @returns {Promise<{num_nodes: number, num_edges: number, is_dag: boolean}>}
 */
export async function submitPipeline(nodes, edges) {
  const response = await fetch(`${API_BASE}/pipelines/parse`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ nodes, edges }),
  });

  if (!response.ok) {
    throw new Error(`Server error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}
