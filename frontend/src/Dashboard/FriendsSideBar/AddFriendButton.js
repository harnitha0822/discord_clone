import React, { useState } from "react";
import AddFriendDialog from "./AddFriendDialog";

const AddFriendButton = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsDialogOpen(true)}
        style={{
          width: "100%", height: 28,
          background: "var(--bg)",
          color: "var(--text-muted)",
          border: "none", borderRadius: 4,
          fontSize: 14, textAlign: "left",
          padding: "0 8px",
          cursor: "pointer",
          display: "flex", alignItems: "center", gap: 8,
        }}
      >
        <span style={{ fontSize: 12 }}>🔍</span>
        <span style={{ fontSize: 14 }}>Find or start a conversation</span>
      </button>
      <AddFriendDialog isDialogOpen={isDialogOpen} closeDialogHandler={() => setIsDialogOpen(false)} />
    </>
  );
};

export default AddFriendButton;
