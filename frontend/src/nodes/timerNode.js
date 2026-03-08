import { BaseNode } from "./baseNode";

export const TimerNode = () => {
  return (
    <BaseNode
      title="Timer"
      inputs={[]}
      outputs={["tick"]}
    >
      <input
        placeholder="Interval (ms)"
        className="nodrag"
        style={{ marginTop: "8px", width: "100%", padding: "6px" }}
      />
    </BaseNode>
  );
};