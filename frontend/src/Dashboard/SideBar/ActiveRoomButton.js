import React, { useState } from "react";
import Avatar from "../../shared/components/Avatar";
import * as roomHandler from "../../realtimeCommunication/roomHandler";

const ActiveRoomButton = ({ creatorUsername, roomId, amountOfParticipants, isUserInRoom }) => {
  const [hovered, setHovered] = useState(false);
  const disabled = amountOfParticipants > 3 || isUserInRoom;
  const label = `${creatorUsername}'s room · ${amountOfParticipants} connected`;

  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
      <div style={{
        position: "absolute", left: -12, width: 4, height: hovered ? 20 : 8,
        backgroundColor: "white", borderRadius: "0 4px 4px 0",
        transition: "height 0.15s", opacity: hovered ? 1 : 0,
      }} />
      <button
        disabled={disabled}
        onClick={() => !disabled && roomHandler.joinRoom(roomId)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        title={label}
        style={{
          width: 48, height: 48, padding: 0,
          borderRadius: hovered ? "16px" : "50%",
          overflow: "hidden",
          backgroundColor: hovered ? "var(--primary)" : "var(--bg-fg)",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "border-radius 0.15s, background-color 0.15s",
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.4 : 1,
          border: "none", flexShrink: 0,
        }}
      >
        <Avatar username={creatorUsername} size={48} />
      </button>
    </div>
  );
};

export default ActiveRoomButton;
