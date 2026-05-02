import React from "react";
import MainPageButton from "./MainPageButton";
import CreateRoomButton from "./CreateRoomButton";
import { connect } from "react-redux";
import ActiveRoomButton from "./ActiveRoomButton";

const SideBar = ({ activeRooms, isUserInRoom }) => {
  return (
    <nav style={{
      width: 72, height: "100%", flexShrink: 0,
      display: "flex", flexDirection: "column", alignItems: "center",
      backgroundColor: "var(--bg)", paddingTop: 12, gap: 8,
      overflowY: "auto", overflowX: "hidden",
    }}
    className="hover-scrollbar"
    >
      <MainPageButton />
      {/* Separator */}
      <div style={{ width: 32, height: 2, backgroundColor: "var(--bg-mid)", borderRadius: 1, margin: "4px 0" }} />
      <CreateRoomButton isUserInRoom={isUserInRoom} />
      {activeRooms.map((room) => (
        <ActiveRoomButton
          roomId={room.roomId}
          creatorUsername={room.creatorUsername}
          amountOfParticipants={room.participants.length}
          key={room.roomId}
          isUserInRoom={isUserInRoom}
        />
      ))}
    </nav>
  );
};

const mapStoreStateToProps = ({ room }) => ({ ...room });
export default connect(mapStoreStateToProps)(SideBar);
