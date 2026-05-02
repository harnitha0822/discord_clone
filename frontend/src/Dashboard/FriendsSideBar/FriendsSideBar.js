import React from "react";
import AddFriendButton from "./AddFriendButton";
import FriendsTitle from "./FriendsTitle";
import FriendsList from "./FriendsList/FriendsList";
import PendingInvitationsList from "./PendingInvitationsList/PendingInvitationsList";
import UserFooter from "./UserFooter";

const FriendsSideBar = () => {
  return (
    <div style={{
      width: 240, height: "100%", flexShrink: 0,
      display: "flex", flexDirection: "column",
      backgroundColor: "var(--bg-mid)",
    }}>
      {/* Search / Add Friend header */}
      <div style={{
        height: 48, padding: "0 12px",
        display: "flex", alignItems: "center",
        borderBottom: "1px solid var(--divider)",
        flexShrink: 0,
      }}>
        <AddFriendButton />
      </div>

      {/* Scrollable list */}
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 4px 8px 8px" }} className="hover-scrollbar">
        <FriendsTitle title="Direct Messages" />
        <FriendsList />
        <FriendsTitle title="Invitations" />
        <PendingInvitationsList />
      </div>

      {/* Voice footer */}
      <UserFooter />
    </div>
  );
};

export default FriendsSideBar;
