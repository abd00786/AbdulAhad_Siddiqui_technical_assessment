import { useState } from "react";
import { BaseNode } from "./baseNode";

export const InputNode = () => {

  const [value, setValue] = useState("");

  return (
    <BaseNode title="Input Node" outputs={["output"]}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="nodrag"
        placeholder="Enter value"
        style={{
          width: "100%",
          padding: "6px",
          marginTop: "8px"
        }}
      />
    </BaseNode>
  );
};