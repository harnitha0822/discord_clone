import React from "react";
import Avatar from "../../../shared/components/Avatar";

const MessagesHeader = ({ name = "" }) => (
  <div style={{ padding: "24px 16px 12px", borderBottom: "1px solid var(--divider)", marginBottom: 8 }}>
    <Avatar username={name} large />
    <h2 style={{ fontSize: 22, fontWeight: 700, color: "white", marginTop: 12, marginBottom: 4 }}>
      {name}
    </h2>
    <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
      This is the beginning of your direct message history with <strong style={{ color: "#dcddde" }}>@{name}</strong>.
    </p>
  </div>
);

export default MessagesHeader;
