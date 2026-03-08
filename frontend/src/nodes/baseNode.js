import { Handle, Position } from "reactflow";

export const BaseNode = ({
  title,
  inputs = [],
  outputs = [],
  children
}) => {
  return (
    <div
      className="nopan"
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "12px",
        background: "linear-gradient(135deg, #ffffff, #f9fafb)",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
        minWidth: "180px",
        transition: "all 150ms ease-in-out"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 20px 25px -5px rgba(0, 0, 0, 0.1)";
        e.currentTarget.style.borderColor = "#2563eb";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
        e.currentTarget.style.borderColor = "#e5e7eb";
      }}
    >
      <div style={{ fontWeight: "700", marginBottom: "8px", color: "#111827", fontSize: "0.95em" }}>
        {title}
      </div>

      {/* input handles */}
      {inputs.map((id, i) => (
        <Handle
          key={id}
          type="target"
          position={Position.Left}
          id={id}
          style={{ top: 40 + i * 20 }}
        />
      ))}

      {/* content */}
      <div className="nodrag">
        {children}
      </div>

      {/* output handles */}
      {outputs.map((id, i) => (
        <Handle
          key={id}
          type="source"
          position={Position.Right}
          id={id}
          style={{ top: 40 + i * 20 }}
        />
      ))}
    </div>
  );
};