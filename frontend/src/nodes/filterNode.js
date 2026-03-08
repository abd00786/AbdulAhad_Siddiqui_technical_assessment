import { BaseNode } from "./baseNode";

export const FilterNode = () => {
  return (
    <BaseNode
      title="Filter"
      inputs={["input"]}
      outputs={["output"]}
    >
      <input
        placeholder="Filter condition"
        className="nodrag"
        style={{ marginTop: "8px", width: "100%", padding: "6px" }}
      />
    </BaseNode>
  );
};