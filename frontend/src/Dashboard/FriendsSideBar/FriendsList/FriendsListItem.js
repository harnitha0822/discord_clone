import React, { useState } from "react";
import Avatar from "../../../shared/components/Avatar";
import { chatTypes, getActions } from "../../../store/actions/chatActions";
import { connect } from "react-redux";

const FriendsListItem = ({ id, username, isOnline, setChosenChatDetails }) => {
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    setChosenChatDetails({ id, name: username }, chatTypes.DIRECT);
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "100%", height: 42, padding: "0 8px",
        display: "flex", alignItems: "center", gap: 10,
        background: hovered ? "var(--channel-hover)" : "transparent",
        borderRadius: 6,
        textAlign: "left", border: "none", cursor: "pointer",
        position: "relative",
        transition: "background 0.1s",
      }}
    >
      <div style={{ position: "relative", flexShrink: 0 }}>
        <Avatar username={username} size={32} />
        {/* Online indicator */}
        <div style={{
          position: "absolute", bottom: -1, right: -1,
          width: 12, height: 12,
          backgroundColor: isOnline ? "var(--green)" : "#747f8d",
          borderRadius: "50%",
          border: "2px solid var(--bg-mid)",
        }} />
      </div>
      <span style={{
        fontSize: 14, fontWeight: 500,
        color: hovered ? "white" : "#dcddde",
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        flex: 1,
      }}>
        {username}
      </span>
    </button>
  );
};

const mapActionsToProps = dispatch => ({ ...getActions(dispatch) });
export default connect(null, mapActionsToProps)(FriendsListItem);
