import React from "react";
import * as webRTCHandler from "../../../realtimeCommunication/webRTCHandler";

const ScreenShareButton = ({ localStream, screenSharingStream, setScreenSharingStream, isScreenSharingActive }) => {
  const handleToggle = async () => {
    if (!isScreenSharingActive) {
      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({ audio: false, video: true });
        if (stream) {
          setScreenSharingStream(stream);
          webRTCHandler.switchOutgoingTracks(stream);
        }
      } catch (err) {
        console.error("Screen share error:", err);
      }
    } else {
      webRTCHandler.switchOutgoingTracks(localStream);
      screenSharingStream.getTracks().forEach(t => t.stop());
      setScreenSharingStream(null);
    }
  };

  return (
    <button
      onClick={handleToggle}
      title={isScreenSharingActive ? "Stop Sharing" : "Share Screen"}
      style={{
        width: 40, height: 40, borderRadius: "50%",
        background: isScreenSharingActive ? "var(--green)" : "rgba(255,255,255,0.15)",
        border: "none", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "white", transition: "background 0.15s",
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {isScreenSharingActive ? (
          <>
            <path d="M13 17H1v-2a4 4 0 0 1 4-4h4"/>
            <circle cx="17" cy="7" r="4"/>
            <line x1="1" y1="1" x2="23" y2="23"/>
          </>
        ) : (
          <>
            <rect x="2" y="3" width="20" height="14" rx="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </>
        )}
      </svg>
    </button>
  );
};

export default ScreenShareButton;
