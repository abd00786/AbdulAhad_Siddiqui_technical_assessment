import { useStore } from "./store";

export const submitPipeline = async (addToast) => {

  const nodes = useStore.getState().nodes;
  const edges = useStore.getState().edges;

  if (nodes.length === 0) {
    addToast("Please add at least one node to the pipeline", "warning", 3000);
    return;
  }

  try {
    const response = await fetch(
      "http://localhost:8000/pipelines/parse",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nodes,
          edges
        })
      }
    );

    if (!response.ok) {
      throw new Error("Failed to parse pipeline");
    }

    const data = await response.json();

    // Show success toast with pipeline info
    const dagStatus = data.is_dag ? "✓ Valid DAG" : "✗ Contains Cycle";
    addToast(
      `Pipeline: ${data.num_nodes} nodes, ${data.num_edges} edges | ${dagStatus}`,
      data.is_dag ? "success" : "warning",
      4000
    );

  } catch (error) {
    console.error("Error:", error);
    addToast(
      `Error: ${error.message || "Unable to connect to backend"}`,
      "error",
      5000
    );
  }
};
