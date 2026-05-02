import React from "react";

const Btn = ({ onClick, disabled, title, children, color }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    title={title}
    style={{
      width: 28, height: 28, borderRadius: "50%", border: "none",
      background: "var(--bg-fg)",
      color: disabled ? "#4e5058" : color,
      display: "flex", alignItems: "center", justifyContent: "center",
      cursor: disabled ? "not-allowed" : "pointer",
      fontSize: 16, flexShrink: 0,
    }}
  >
    {children}
  </button>
);

const InvitationDecisionButtons = ({ disabled, acceptInvitationHandler, rejectInvitationHandler }) => (
  <div style={{ display: "flex", gap: 4 }}>
    <Btn onClick={acceptInvitationHandler} disabled={disabled} title="Accept" color="var(--green)">✓</Btn>
    <Btn onClick={rejectInvitationHandler} disabled={disabled} title="Decline" color="#ed4245">✕</Btn>
  </div>
);

export default InvitationDecisionButtons;
