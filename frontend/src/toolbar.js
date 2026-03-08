import { useStore } from "./store";
import { submitPipeline } from "./submit";
import { useToast } from "./components/Toast";
import { useState, useEffect } from "react";

let id = 0;

export const Toolbar = () => {

  const setNodes = useStore((s) => s.setNodes);
  const nodes = useStore((s) => s.nodes);
  const { addToast } = useToast();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const addNode = (type) => {

    const newNode = {
      id: `node_${id++}`,
      type,
      position: { x: 200, y: 200 },
      data: {}
    };

    setNodes([...nodes, newNode]);
    addToast(`Added ${type.replace('Node', '')} node`, "success", 2000);
  };

  const handleSubmit = () => {
    submitPipeline(addToast);
  };

  return (

    <div style={{ padding: "12px" }}>

      <div style={{ 
        display: "flex",
        flexWrap: "wrap",
        gap: "8px", 
        marginBottom: "12px",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <button onClick={() => addNode("inputNode")} style={{ flex: isMobile ? "1 1 calc(50% - 4px)" : "1 1 calc(33.33% - 6px)", fontSize: isMobile ? "0.7em" : "0.75em", minWidth: "60px" }}>Input</button>
        <button onClick={() => addNode("outputNode")} style={{ flex: isMobile ? "1 1 calc(50% - 4px)" : "1 1 calc(33.33% - 6px)", fontSize: isMobile ? "0.7em" : "0.75em", minWidth: "60px" }}>Output</button>
        <button onClick={() => addNode("textNode")} style={{ flex: isMobile ? "1 1 calc(50% - 4px)" : "1 1 calc(33.33% - 6px)", fontSize: isMobile ? "0.7em" : "0.75em", minWidth: "60px" }}>Text</button>
        <button onClick={() => addNode("llmNode")} style={{ flex: isMobile ? "1 1 calc(50% - 4px)" : "1 1 calc(33.33% - 6px)", fontSize: isMobile ? "0.7em" : "0.75em", minWidth: "60px" }}>LLM</button>
        <button onClick={() => addNode("mathNode")} style={{ flex: isMobile ? "1 1 calc(50% - 4px)" : "1 1 calc(33.33% - 6px)", fontSize: isMobile ? "0.7em" : "0.75em", minWidth: "60px" }}>Math</button>
        <button onClick={() => addNode("filterNode")} style={{ flex: isMobile ? "1 1 calc(50% - 4px)" : "1 1 calc(33.33% - 6px)", fontSize: isMobile ? "0.7em" : "0.75em", minWidth: "60px" }}>Filter</button>
        <button onClick={() => addNode("apiNode")} style={{ flex: isMobile ? "1 1 calc(50% - 4px)" : "1 1 calc(33.33% - 6px)", fontSize: isMobile ? "0.7em" : "0.75em", minWidth: "60px" }}>API</button>
        <button onClick={() => addNode("loggerNode")} style={{ flex: isMobile ? "1 1 calc(50% - 4px)" : "1 1 calc(33.33% - 6px)", fontSize: isMobile ? "0.7em" : "0.75em", minWidth: "60px" }}>Logger</button>
        <button onClick={() => addNode("timerNode")} style={{ flex: isMobile ? "1 1 calc(50% - 4px)" : "1 1 calc(33.33% - 6px)", fontSize: isMobile ? "0.7em" : "0.75em", minWidth: "60px" }}>Timer</button>
      </div>

      <button
        onClick={handleSubmit}
        style={{
          marginTop: "12px",
          padding: isMobile ? "8px 12px" : "10px 16px",
          width: "100%",
          background: "linear-gradient(135deg, #2563eb, #1e40af)",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "0.85em",
          transition: "all 150ms ease-in-out",
          boxShadow: "0 10px 15px -3px rgba(37, 99, 235, 0.2)"
        }}
        onMouseEnter={(e) => {
          e.target.style.boxShadow = "0 20px 25px -5px rgba(37, 99, 235, 0.3)";
          e.target.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          e.target.style.boxShadow = "0 10px 15px -3px rgba(37, 99, 235, 0.2)";
          e.target.style.transform = "translateY(0)";
        }}
      >
        ✓ Submit Pipeline
      </button>
    </div>
  );
};