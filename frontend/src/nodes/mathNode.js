import { BaseNode } from "./baseNode";

export const MathNode = () => {
  return (
    <BaseNode
      title="Math"
      inputs={["a", "b"]}
      outputs={["result"]}
    >
      <select className="nodrag" style={{ marginTop: "8px", width: "100%" }}>
        <option>Add</option>
        <option>Multiply</option>
        <option>Subtract</option>
        <option>Divide</option>
      </select>
    </BaseNode>
  );
};