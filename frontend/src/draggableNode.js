export const DraggableNode = ({ type, label }) => {

  const onDragStart = (event, nodeType) => {

    const appData = { nodeType };

    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );

    event.dataTransfer.effectAllowed = "move";
    event.target.style.cursor = "grabbing";
  };

  const onDragEnd = (event) => {
    event.target.style.cursor = "grab";
  };

  return (
    <div
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={onDragEnd}
      draggable
      style={{
        cursor: "grab",
        width: "100%",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "8px",
        backgroundColor: "#1C2536",
        color: "#fff",
        marginBottom: "10px",
        fontSize: "14px",
        fontWeight: "500",
        userSelect: "none"
      }}
    >
      {label}
    </div>
  );
};