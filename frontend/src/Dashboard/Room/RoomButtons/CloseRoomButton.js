import React from "react";
import * as roomHandler from "../../../realtimeCommunication/roomHandler";

const CloseRoomButton = () => (
  <button
    onClick={() => roomHandler.leaveRoom()}
    title="Leave Room"
    style={{
      width: 40, height: 40, borderRadius: "50%",
      background: "#ed4245",
      border: "none", cursor: "pointer",
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "white",
    }}
  >
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  </button>
);

export default CloseRoomButton;
