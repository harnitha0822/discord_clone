import React, { useEffect } from "react";
import SideBar from "./SideBar/SideBar";
import FriendsSideBar from "./FriendsSideBar/FriendsSideBar";
import Messenger from "./Messenger/Messenger";
import AppBar from "./AppBar/AppBar";
import { logout } from "../shared/utils/auth";
import { connect } from "react-redux";
import { getActions } from "../store/actions/authActions";
import { connectWithSocketServer } from "../realtimeCommunication/socketConnection";
import Room from "./Room/Room";

const Dashboard = ({ setUserDetails, isUserInRoom }) => {
  useEffect(() => {
    const userDetails = localStorage.getItem("user");
    if (!userDetails) {
      logout();
    } else {
      setUserDetails(JSON.parse(userDetails));
      connectWithSocketServer(JSON.parse(userDetails));
    }
  }, []);

  return (
    <div style={{
      width: "100%", height: "100vh",
      display: "flex", overflow: "hidden",
      background: "var(--bg-fg)",
      position: "relative",
    }}>
      <SideBar />
      <FriendsSideBar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, position: "relative" }}>
        <AppBar />
        <Messenger />
      </div>
      {isUserInRoom && <Room />}
    </div>
  );
};

const mapStoreStateToProps = ({ room }) => ({ ...room });
const mapActionsToProps = dispatch => ({ ...getActions(dispatch) });
export default connect(mapStoreStateToProps, mapActionsToProps)(Dashboard);
