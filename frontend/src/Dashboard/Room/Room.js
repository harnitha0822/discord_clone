import React, { useState } from "react";
import ResizeRoomButton from "./ResizeRoomButton";
import VideosContainer from "./VideosContainer";
import RoomButtons from "./RoomButtons/RoomButtons";

const Room = () => {
  const [isMinimized, setIsMinimized] = useState(true);

  return (
    <div style={{
      position: "absolute",
      borderRadius: 8,
      display: "flex",
      flexDirection: "column",
      background: "#1e2124",
      border: "2px solid rgba(88,101,242,0.4)",
      boxShadow: "0 16px 48px rgba(0,0,0,0.7)",
      overflow: "hidden",
      zIndex: 50,
      ...(isMinimized
        ? { bottom: 16, right: 16, width: "28%", height: "38vh", minWidth: 280, minHeight: 220 }
        : { inset: 0, width: "100%", height: "100vh", borderRadius: 0 }),
      transition: "all 0.25s ease",
    }}>
      <VideosContainer />
      <RoomButtons />
      <ResizeRoomButton isRoomMinimized={isMinimized} handleRoomResize={() => setIsMinimized(!isMinimized)} />
    </div>
  );
};

export default Room;
