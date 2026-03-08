import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges
} from "reactflow";

let nodeID = 0;

export const useStore = create((set, get) => ({

  nodes: [],
  edges: [],

  /* set nodes */
  setNodes: (nodes) => set({ nodes }),

  /* set edges */
  setEdges: (edges) => set({ edges }),

  /* generate node id */
  getNodeID: (type) => {
    nodeID += 1;
    return `${type}-${nodeID}`;
  },

  /* add node */
  addNode: (node) => {
    const nodes = get().nodes;
    set({
      nodes: [...nodes, node]
    });
  },

  /* node change */
  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes)
    });
  },

  /* edge change */
  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges)
    });
  },

  /* connect nodes */
  onConnect: (connection) => {
    set({
      edges: addEdge(connection, get().edges)
    });
  }

}));