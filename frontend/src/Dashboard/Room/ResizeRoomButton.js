import React from "react";

const ResizeRoomButton = ({ isRoomMinimized, handleRoomResize }) => (
  <button
    onClick={handleRoomResize}
    title={isRoomMinimized ? "Expand" : "Minimize"}
    style={{
      position: "absolute", top: 8, right: 8,
      width: 28, height: 28, borderRadius: 4,
      background: "rgba(255,255,255,0.15)",
      border: "none", cursor: "pointer",
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "white", fontSize: 14,
    }}
  >
    {isRoomMinimized ? "⤢" : "⤡"}
  </button>
);

export default ResizeRoomButton;
