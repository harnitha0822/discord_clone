import React, { useState } from "react";
import { connect } from "react-redux";
import { sendDirectMessage } from "../../realtimeCommunication/socketConnection";

const NewMessageInput = ({ chosenChatDetails }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim().length > 0) {
      sendDirectMessage({ receiverUserId: chosenChatDetails.id, content: message });
      setMessage("");
    }
  };

  return (
    <div style={{ padding: "0 16px 24px", flexShrink: 0 }}>
      <div style={{
        display: "flex", alignItems: "center",
        background: "var(--bg-mid)",
        borderRadius: 8, padding: "0 12px",
        gap: 8,
      }}>
        {/* Attach / emoji placeholder */}
        <button style={{ color: "var(--text-muted)", fontSize: 20, flexShrink: 0, padding: "4px 0", cursor: "pointer" }}>
          +
        </button>
        <input
          value={message}
          onChange={e => setMessage(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
          placeholder={`Message @${chosenChatDetails?.name ?? ""}`}
          style={{
            flex: 1, height: 44,
            background: "transparent",
            border: "none", outline: "none",
            color: "#dcddde",
            fontSize: 15,
          }}
        />
        {/* Emoji button */}
        <button
          onClick={handleSend}
          disabled={message.trim().length === 0}
          style={{
            color: message.trim().length > 0 ? "var(--primary)" : "var(--text-muted)",
            fontSize: 18, flexShrink: 0, padding: "4px 0",
            cursor: message.trim().length > 0 ? "pointer" : "default",
            transition: "color 0.1s",
          }}
        >
          ➤
        </button>
      </div>
    </div>
  );
};

const mapStoreStateToProps = ({ chat }) => ({ ...chat });
export default connect(mapStoreStateToProps)(NewMessageInput);
