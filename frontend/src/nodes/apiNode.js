import { BaseNode } from "./baseNode";

export const ApiNode = () => {
  return (
    <BaseNode
      title="API"
      inputs={["input"]}
      outputs={["response"]}
    >
      <input
        placeholder="API URL"
        className="nodrag"
        style={{ marginTop: "8px", width: "100%", padding: "6px" }}
      />
    </BaseNode>
  );
};