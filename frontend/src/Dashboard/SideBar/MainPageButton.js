import React, { useState } from "react";

const MainPageButton = () => {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
      {/* Pill indicator */}
      <div style={{
        position: "absolute", left: -12, width: 4, height: hovered ? 20 : 8,
        backgroundColor: "white", borderRadius: "0 4px 4px 0",
        transition: "height 0.15s",
      }} />
      <button
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        title="Direct Messages"
        style={{
          width: 48, height: 48,
          borderRadius: hovered ? "16px" : "50%",
          backgroundColor: hovered ? "var(--primary)" : "var(--bg-fg)",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "border-radius 0.15s, background-color 0.15s",
          color: hovered ? "white" : "var(--primary)",
          flexShrink: 0,
        }}
      >
        {/* Discord-style icon */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 10a1 1 0 0 1 1-1h.5a1 1 0 0 1 1 1v.5a1 1 0 0 1-1 1H14a1 1 0 0 1-1-1V10Z"/>
          <path fillRule="evenodd" d="M8.39 5.67C9.44 5.24 10.53 5 12 5c1.47 0 2.56.24 3.61.67C20.3 7.56 21 11.1 21 13c0 2.38-.34 4.24-1.81 5.18C18.17 19 16.88 19 15.5 19c-.88 0-1.74-.14-2.6-.41a.8.8 0 0 0-.8.21l-.87.87a.8.8 0 0 1-1.13 0l-.87-.87a.8.8 0 0 0-.8-.21c-.86.27-1.72.41-2.6.41-1.38 0-2.67 0-3.69-.82C1.34 17.24 1 15.38 1 13c0-1.9.7-5.44 5.39-7.33Zm7.94 1.85c-.87-.36-1.78-.52-2.83-.52-1.05 0-1.96.16-2.83.52C7.3 8.9 5.07 11.6 5 13.96A11.6 11.6 0 0 0 7.01 17c.57 0 1.13-.09 1.68-.26.54-.17 1.13-.06 1.54.36l.77.77.77-.77c.41-.42 1-.53 1.54-.36.55.17 1.1.26 1.68.26A11.6 11.6 0 0 0 17 13.96c-.07-2.36-2.3-5.06-5.61-6.44h.94Z" clipRule="evenodd"/>
          <path d="M9.5 9A1 1 0 0 0 8.5 10v.5a1 1 0 0 0 1 1H10a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1h-.5Z"/>
        </svg>
      </button>
    </div>
  );
};

export default MainPageButton;
