import React, { useState } from "react";

const CameraButton = ({ localStream }) => {
  const [cameraEnabled, setCameraEnabled] = useState(true);

  const handleToggle = () => {
    if (localStream) localStream.getVideoTracks()[0].enabled = !cameraEnabled;
    setCameraEnabled(!cameraEnabled);
  };

  return (
    <button
      onClick={handleToggle}
      title={cameraEnabled ? "Disable Camera" : "Enable Camera"}
      style={{
        width: 40, height: 40, borderRadius: "50%",
        background: cameraEnabled ? "rgba(255,255,255,0.15)" : "#ed4245",
        border: "none", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "white", transition: "background 0.15s",
      }}
    >
      {cameraEnabled ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M15 10l4.553-2.069A1 1 0 0 1 21 8.87v6.26a1 1 0 0 1-1.447.894L15 14v-4z"/>
          <rect x="1" y="6" width="15" height="12" rx="2" ry="2"/>
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="1" y1="1" x2="23" y2="23"/>
          <path d="M21 21H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3m3-3h6l2 3h1a2 2 0 0 1 2 2v9.34m-7.72-2.06a2 2 0 1 1-2.83-2.83"/>
        </svg>
      )}
    </button>
  );
};

export default CameraButton;
