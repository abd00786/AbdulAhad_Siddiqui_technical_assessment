import { BaseNode } from "./baseNode";

export const LoggerNode = () => {

  return (
    <BaseNode
      title="Logger Node"
      inputs={["input"]}
    >
      <div>Log Output</div>
    </BaseNode>
  );

};