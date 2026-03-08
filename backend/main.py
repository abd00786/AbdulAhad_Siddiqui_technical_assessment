from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Pipeline(BaseModel):
    nodes: List[Dict]
    edges: List[Dict]


def is_dag(nodes, edges):
    graph = {node.get("id"): [] for node in nodes}

    for edge in edges:
        source = edge.get("source")
        target = edge.get("target")

        if source in graph:
            graph[source].append(target)

    visited = set()
    stack = set()

    def dfs(node):
        if node in stack:
            return False

        if node in visited:
            return True

        visited.add(node)
        stack.add(node)

        for neighbor in graph.get(node, []):
            if not dfs(neighbor):
                return False

        stack.remove(node)
        return True

    for node in graph:
        if not dfs(node):
            return False

    return True


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):

    nodes = pipeline.nodes
    edges = pipeline.edges

    num_nodes = len(nodes)
    num_edges = len(edges)

    dag = is_dag(nodes, edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": dag
    }