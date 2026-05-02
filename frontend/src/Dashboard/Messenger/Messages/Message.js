import React, { useState } from "react";
import Avatar from "../../../shared/components/Avatar";

const Message = ({ content, sameAuthor, username, date, sameDay }) => {
  const [hovered, setHovered] = useState(false);

  if (sameAuthor && sameDay) {
    return (
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          padding: "1px 16px 1px 72px",
          background: hovered ? "rgba(255,255,255,0.03)" : "transparent",
          position: "relative",
        }}
      >
        {hovered && (
          <span style={{
            position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)",
            fontSize: 10, color: "var(--text-muted)", userSelect: "none",
          }}>
            {date}
          </span>
        )}
        <span style={{ color: "#dcddde", fontSize: 15, lineHeight: 1.4 }}>{content}</span>
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", gap: 16, padding: "8px 16px",
        background: hovered ? "rgba(255,255,255,0.03)" : "transparent",
        alignItems: "flex-start",
      }}
    >
      <div style={{ flexShrink: 0, marginTop: 2 }}>
        <Avatar username={username} size={40} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 2 }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: "white" }}>{username}</span>
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{date}</span>
        </div>
        <div style={{ fontSize: 15, color: "#dcddde", lineHeight: 1.4, wordBreak: "break-word" }}>
          {content}
        </div>
      </div>
    </div>
  );
};

export default Message;
