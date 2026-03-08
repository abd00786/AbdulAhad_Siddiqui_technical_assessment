import { BaseNode } from "./baseNode";

export const OutputNode = () => {
  return (
    <BaseNode title="Output Node" inputs={["input"]}>
      <div>Output</div>
    </BaseNode>
  );
};