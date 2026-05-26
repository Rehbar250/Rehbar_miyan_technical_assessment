# main.py
# FastAPI backend with CORS support and DAG validation.

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import defaultdict, deque


app = FastAPI(title="VectorShift Pipeline API")

# ── CORS middleware (allow frontend at localhost:3000) ──
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Request/Response models ──

class PipelineRequest(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]


class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool


# ── Endpoints ──

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineRequest) -> PipelineResponse:
    """
    Validates a pipeline by counting nodes/edges and checking if the
    graph forms a valid DAG (Directed Acyclic Graph).

    Uses Kahn's algorithm (BFS-based topological sort) for cycle detection.
    """
    nodes = pipeline.nodes
    edges = pipeline.edges

    num_nodes = len(nodes)
    num_edges = len(edges)

    # Build adjacency list and in-degree map
    node_ids = {node.get('id') for node in nodes}
    adjacency = defaultdict(list)
    in_degree = defaultdict(int)

    # Initialize in-degree for all nodes
    for node_id in node_ids:
        in_degree[node_id] = 0

    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        if source in node_ids and target in node_ids:
            adjacency[source].append(target)
            in_degree[target] += 1

    # ── Kahn's Algorithm ──
    # Start with all nodes that have zero in-degree
    queue = deque([nid for nid in node_ids if in_degree[nid] == 0])
    visited_count = 0

    while queue:
        current = queue.popleft()
        visited_count += 1

        for neighbor in adjacency[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # If all nodes were visited, the graph is a DAG (no cycles)
    is_dag = visited_count == num_nodes

    return PipelineResponse(
        num_nodes=num_nodes,
        num_edges=num_edges,
        is_dag=is_dag,
    )
