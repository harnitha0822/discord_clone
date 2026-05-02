import React, { useState } from "react";
import * as roomHandler from "../../realtimeCommunication/roomHandler";

const CreateRoomButton = ({ isUserInRoom }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      disabled={isUserInRoom}
      onClick={() => roomHandler.createNewRoom()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title="Create Voice Room"
      style={{
        width: 48, height: 48,
        borderRadius: hovered ? "16px" : "50%",
        backgroundColor: hovered ? "var(--green)" : "var(--bg-fg)",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: hovered ? "white" : "var(--green)",
        fontSize: 24, fontWeight: 300,
        transition: "border-radius 0.15s, background-color 0.15s",
        cursor: isUserInRoom ? "not-allowed" : "pointer",
        opacity: isUserInRoom ? 0.5 : 1,
        flexShrink: 0,
      }}
    >
      +
    </button>
  );
};

export default CreateRoomButton;
