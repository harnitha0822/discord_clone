import React from "react";

const WelcomeMessage = () => (
  <div style={{
    flexGrow: 1, height: "100%",
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center",
    gap: 16,
    color: "var(--text-muted)",
  }}>
    {/* Discord Wumpus-style icon */}
    <div style={{
      width: 80, height: 80, borderRadius: "50%",
      background: "var(--bg-mid)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 36,
    }}>
      💬
    </div>
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 20, fontWeight: 700, color: "white", marginBottom: 6 }}>
        No conversation selected
      </div>
      <div style={{ fontSize: 14, color: "var(--text-muted)" }}>
        Pick a friend from the left to start chatting
      </div>
    </div>
  </div>
);

export default WelcomeMessage;
