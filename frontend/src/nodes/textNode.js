import { useState, useRef } from "react";
import { Handle, Position } from "reactflow";

export const TextNode = () => {

  const [text, setText] = useState("");
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  const handleChange = (e) => {

    const value = e.target.value;
    setText(value);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }

    const matches = [...value.matchAll(/\{\{(.*?)\}\}/g)];
    const vars = matches.map((m) => m[1]);

    setVariables(vars);
  };

  return (
    <div
      className="nopan"
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "12px",
        background: "linear-gradient(135deg, #ffffff, #f9fafb)",
        minWidth: "200px",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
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
        Text
      </div>

      {/* Input handles for variables */}
      <div style={{ position: "relative", minHeight: variables.length > 0 ? 20 + variables.length * 25 : 0 }}>
        {variables.map((v, i) => (
          <div key={`${v}-${i}`} style={{ position: "relative", height: "25px" }}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${v}-${i}`}
              style={{ top: 6 }}
            />
            <div
              style={{
                position: "absolute",
                left: "20px",
                top: "4px",
                fontSize: "11px",
                fontWeight: "600",
                color: "#2563eb",
                backgroundColor: "#dbeafe",
                padding: "2px 6px",
                borderRadius: "4px",
                whiteSpace: "nowrap"
              }}
            >
              {v}
            </div>
          </div>
        ))}
      </div>

      {/* Output handle */}
      <Handle type="source" position={Position.Right} id="textOut" style={{ top: "50%" }} />

      <textarea
        ref={textareaRef}
        value={text}
        onChange={handleChange}
        className="nodrag"
        placeholder="Type text with {{variables}}"
        style={{
          width: "100%",
          marginTop: "8px",
          resize: "none",
          padding: "8px",
          fontSize: "0.85em",
          border: "1px solid #d1d5db",
          borderRadius: "6px",
          fontFamily: "inherit"
        }}
      />
    </div>
  );
};