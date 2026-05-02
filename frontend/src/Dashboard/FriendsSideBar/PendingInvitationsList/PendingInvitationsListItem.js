import React, { useState } from "react";
import Avatar from "../../../shared/components/Avatar";
import InvitationDecisionButtons from "./InvitationDecisionButtons";
import { connect } from "react-redux";
import { getActions } from "../../../store/actions/friendsActions";

const PendingInvitationsListItem = ({
  id, username, mail,
  acceptFriendInvitation = () => {},
  rejectFriendInvitation = () => {},
}) => {
  const [buttonsDisabled, setButtonsDisabled] = useState(false);

  return (
    <div
      title={mail}
      style={{
        display: "flex", alignItems: "center", gap: 8,
        padding: "6px 8px", borderRadius: 6,
        borderTop: "1px solid var(--divider)",
      }}
    >
      <Avatar username={username} size={32} />
      <div style={{ flex: 1, overflow: "hidden" }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: "#dcddde", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {username}
        </div>
        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Incoming Request</div>
      </div>
      <InvitationDecisionButtons
        disabled={buttonsDisabled}
        acceptInvitationHandler={() => { acceptFriendInvitation({ id }); setButtonsDisabled(true); }}
        rejectInvitationHandler={() => { rejectFriendInvitation({ id }); setButtonsDisabled(true); }}
      />
    </div>
  );
};

const mapActionsToProps = dispatch => ({ ...getActions(dispatch) });
export default connect(null, mapActionsToProps)(PendingInvitationsListItem);
