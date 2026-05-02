import React, { useState, useRef, useEffect } from "react";
import { logout } from "../../shared/utils/auth";
import { getActions } from "../../store/actions/roomActions";
import { connect } from "react-redux";

const DropdownMenu = ({ audioOnly, setAudioOnly }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        title="Settings"
        style={{
          width: 32, height: 32, borderRadius: 4,
          background: open ? "var(--channel-active)" : "transparent",
          color: open ? "white" : "var(--text-muted)",
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", border: "none", fontSize: 20,
          transition: "background 0.1s, color 0.1s",
        }}
      >
        ⋮
      </button>

      {open && (
        <div style={{
          position: "absolute", right: 0, top: "calc(100% + 6px)",
          width: 200,
          background: "#111214",
          borderRadius: 6,
          boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
          padding: "6px",
          zIndex: 100,
        }}>
          <button
            onClick={() => { setAudioOnly(!audioOnly); setOpen(false); }}
            style={{
              display: "block", width: "100%", textAlign: "left",
              padding: "8px 12px", borderRadius: 4, border: "none",
              background: "transparent", color: "#dcddde",
              fontSize: 14, cursor: "pointer",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "var(--primary)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            {audioOnly ? "✓ Audio Only" : "Audio Only"}
          </button>
          <div style={{ height: 1, background: "var(--divider)", margin: "4px 0" }} />
          <button
            onClick={() => { logout(); setOpen(false); }}
            style={{
              display: "block", width: "100%", textAlign: "left",
              padding: "8px 12px", borderRadius: 4, border: "none",
              background: "transparent", color: "#ed4245",
              fontSize: 14, cursor: "pointer",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(237,66,69,0.15)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            Log Out
          </button>
        </div>
      )}
    </div>
  );
};

const mapStoreStateToProps = ({ room }) => ({ ...room });
const mapActionsToProps = dispatch => ({ ...getActions(dispatch) });
export default connect(mapStoreStateToProps, mapActionsToProps)(DropdownMenu);
