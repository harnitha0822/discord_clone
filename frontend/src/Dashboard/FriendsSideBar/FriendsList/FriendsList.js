import React from "react";
import FriendsListItem from "./FriendsListItem";
import { connect } from "react-redux";

const checkOnlineUsers = (friends = [], onlineUsers = []) => {
  return friends.map(f => ({
    ...f,
    isOnline: !!onlineUsers.find(u => u.userId === f.id),
  }));
};

const FriendsList = ({ friends, onlineUsers }) => {
  const checked = checkOnlineUsers(friends, onlineUsers);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {checked.map(f => (
        <FriendsListItem username={f.username} id={f.id} key={f.id} isOnline={f.isOnline} />
      ))}
    </div>
  );
};

const mapStoreStateToProps = ({ friends }) => ({ ...friends });
export default connect(mapStoreStateToProps)(FriendsList);
