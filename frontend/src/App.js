import React from "react";
import { PipelineUI } from "./ui";
import { Toolbar } from "./toolbar";
import { ToastProvider } from "./components/Toast";

function App() {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <ToastProvider>
      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          height: "100vh",
          width: "100vw",
          overflow: "hidden",
          backgroundColor: "#f9fafb"
        }}
      >
        {/* Sidebar */}
        <div
          style={{
            width: isMobile ? "100%" : "220px",
            height: isMobile ? (sidebarOpen ? "auto" : "50px") : "100%",
            maxHeight: isMobile ? (sidebarOpen ? "40vh" : "50px") : "none",
            borderRight: !isMobile ? "1px solid #e5e7eb" : "none",
            borderBottom: isMobile ? "1px solid #e5e7eb" : "none",
            padding: "0px",
            background: "linear-gradient(180deg, white, #f9fafb)",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            overflowY: isMobile ? "auto" : "auto",
            zIndex: isMobile ? 100 : 1,
            transition: "all 0.3s ease"
          }}
        >
          <div style={{ 
            padding: "16px 12px", 
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <div>
              <h2 style={{ 
                margin: "0 0 4px 0", 
                fontSize: isMobile ? "14px" : "16px", 
                fontWeight: "700", 
                color: "#111827" 
              }}>
                Nodes
              </h2>
              <p style={{ margin: "0", fontSize: "12px", color: "#6b7280" }}>
                Drag to canvas
              </p>
            </div>
            {isMobile && (
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "20px",
                  cursor: "pointer",
                  padding: "8px"
                }}
              >
                {sidebarOpen ? "⬇️" : "⬆️"}
              </button>
            )}
          </div>
          {!isMobile || sidebarOpen ? <Toolbar /> : null}
        </div>

        {/* Canvas */}
        <div style={{ 
          flex: 1, 
          overflow: "hidden",
          width: isMobile ? "100%" : "auto",
          height: isMobile ? (sidebarOpen ? "60vh" : "100%") : "100%"
        }}>
          <PipelineUI />
        </div>
      </div>
    </ToastProvider>
  );
}

export default App;