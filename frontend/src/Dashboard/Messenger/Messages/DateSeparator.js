import React from "react";

const DateSeparator = ({ date }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 12,
    padding: "16px 0 4px",
  }}>
    <div style={{ flex: 1, height: 1, background: "var(--divider)" }} />
    <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
      {date}
    </span>
    <div style={{ flex: 1, height: 1, background: "var(--divider)" }} />
  </div>
);

export default DateSeparator;
