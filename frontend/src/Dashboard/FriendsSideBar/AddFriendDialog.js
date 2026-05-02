import React, { useState, useEffect } from "react";
import { validateMail } from "../../shared/utils/validators";
import { connect } from "react-redux";
import { getActions } from "../../store/actions/friendsActions";

const AddFriendDialog = ({ isDialogOpen, closeDialogHandler, sendFriendInvitation = () => {} }) => {
  const [mail, setMail] = useState("");
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => { setIsFormValid(validateMail(mail)); }, [mail]);

  const handleSend = () => {
    sendFriendInvitation({ targetMailAddress: mail }, () => {
      closeDialogHandler();
      setMail("");
    });
  };

  const handleClose = () => { closeDialogHandler(); setMail(""); };

  if (!isDialogOpen) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,0.7)",
    }}
    onClick={handleClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: 440, background: "var(--bg-fg)",
          borderRadius: 8, padding: 24,
          boxShadow: "0 16px 48px rgba(0,0,0,0.6)",
        }}
      >
        <h2 style={{ color: "white", marginBottom: 8, fontSize: 20, fontWeight: 700 }}>Add Friend</h2>
        <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 20 }}>
          Enter the email address of the friend you'd like to invite.
        </p>

        <label style={{ color: "#b5bac1", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em", display: "block", marginBottom: 6 }}>
          Email
        </label>
        <input
          value={mail}
          onChange={e => setMail(e.target.value)}
          type="email"
          placeholder="Enter email address"
          style={{
            width: "100%", height: 40,
            background: "var(--bg)", color: "#dcddde",
            border: "1px solid rgba(0,0,0,0.3)", borderRadius: 4,
            padding: "0 12px", fontSize: 16, marginBottom: 20,
          }}
          onKeyDown={e => e.key === "Enter" && isFormValid && handleSend()}
        />

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <button
            onClick={handleClose}
            style={{
              padding: "8px 16px", borderRadius: 4, background: "transparent",
              color: "var(--text-muted)", fontSize: 14, cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSend}
            disabled={!isFormValid}
            style={{
              padding: "8px 16px", borderRadius: 4,
              background: isFormValid ? "var(--primary)" : "#4e5058",
              color: isFormValid ? "white" : "#949ba4",
              fontSize: 14, fontWeight: 500,
              cursor: isFormValid ? "pointer" : "not-allowed",
              border: "none",
            }}
          >
            Send Invitation
          </button>
        </div>
      </div>
    </div>
  );
};

const mapActionsToProps = dispatch => ({ ...getActions(dispatch) });
export default connect(null, mapActionsToProps)(AddFriendDialog);
