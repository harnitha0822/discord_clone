import React from "react";
import PendingInvitationsListItem from "./PendingInvitationsListItem";
import { connect } from "react-redux";

const PendingInvitationsList = ({ pendingFriendsInvitations }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {pendingFriendsInvitations.map(inv => (
        <PendingInvitationsListItem
          key={inv._id}
          id={inv._id}
          username={inv.senderId.username}
          mail={inv.senderId.mail}
        />
      ))}
    </div>
  );
};

const mapStoreStateToProps = ({ friends }) => ({ ...friends });
export default connect(mapStoreStateToProps)(PendingInvitationsList);
