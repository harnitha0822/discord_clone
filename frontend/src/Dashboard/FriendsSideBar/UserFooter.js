import React, { useState } from "react";
import { connect } from "react-redux";
import { logout } from "../../shared/utils/auth";

const IconBtn = ({ onClick, title, children }) => {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      title={title}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 32, height: 32, borderRadius: 4,
        background: hov ? "var(--channel-hover)" : "transparent",
        color: hov ? "white" : "var(--text-muted)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 18, cursor: "pointer", border: "none",
        transition: "background 0.1s, color 0.1s",
      }}
    >
      {children}
    </button>
  );
};

const UserFooter = ({ userDetails }) => {
  const username = userDetails?.username || "User";
  const mail = userDetails?.mail || "";
  const [micMuted, setMicMuted] = useState(false);
  const [deafened, setDeafened] = useState(false);

  return (
    <div style={{
      height: 52, padding: "0 8px",
      display: "flex", alignItems: "center", gap: 6,
      background: "var(--bg)",
      borderTop: "1px solid var(--divider)",
      flexShrink: 0,
    }}>
      {/* Avatar + name */}
      <div style={{
        flex: 1, display: "flex", alignItems: "center", gap: 8,
        padding: "4px 4px", borderRadius: 4,
        cursor: "pointer", minWidth: 0,
      }}>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <div style={{
            width: 32, height: 32, borderRadius: "50%",
            background: "var(--primary)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 700, color: "white",
          }}>
            {username.substring(0, 2).toUpperCase()}
          </div>
          <div style={{
            position: "absolute", bottom: -1, right: -1,
            width: 10, height: 10, borderRadius: "50%",
            background: "var(--green)", border: "2px solid var(--bg)",
          }} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "white", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {username}
          </div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {mail || "Online"}
          </div>
        </div>
      </div>

      {/* Controls */}
      <IconBtn title={micMuted ? "Unmute" : "Mute"} onClick={() => setMicMuted(!micMuted)}>
        {micMuted ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 2L22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M12 1a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3 3 3 0 0 1-3-3V4a3 3 0 0 1 3-3z"/>
            <path d="M19 10v2a7 7 0 0 1-7 7 7 7 0 0 1-7-7v-2"/>
            <line x1="12" y1="19" x2="12" y2="23"/>
            <line x1="8" y1="23" x2="16" y2="23"/>
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 1a3 3 0 0 1 3 3v8a3 3 0 0 1-6 0V4a3 3 0 0 1 3-3z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            <line x1="12" y1="19" x2="12" y2="23"/>
            <line x1="8" y1="23" x2="16" y2="23"/>
          </svg>
        )}
      </IconBtn>
      <IconBtn title={deafened ? "Undeafen" : "Deafen"} onClick={() => setDeafened(!deafened)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
        </svg>
      </IconBtn>
      <IconBtn title="Log Out" onClick={logout}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
          <polyline points="16 17 21 12 16 7"/>
          <line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
      </IconBtn>
    </div>
  );
};

const mapStoreStateToProps = ({ auth }) => ({ userDetails: auth.userDetails });
export default connect(mapStoreStateToProps)(UserFooter);
