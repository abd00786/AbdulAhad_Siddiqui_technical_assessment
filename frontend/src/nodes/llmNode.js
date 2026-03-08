import { BaseNode } from "./baseNode";

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      title="LLM"
      inputs={[`${id}-system`, `${id}-prompt`]}
      outputs={[`${id}-response`]}
    >
      <div style={{ fontSize: "0.85em", color: "#666" }}>
        LLM Node
      </div>
    </BaseNode>
  );
}
