import React from "react";
import { connect } from "react-redux";
import WelcomeMessage from "./WelcomeMessage";
import MessengerContent from "./MessengerContent";

const Messenger = ({ chosenChatDetails }) => (
  <div style={{
    flexGrow: 1,
    backgroundColor: "var(--bg-fg)",
    marginTop: 48,
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  }}>
    {!chosenChatDetails ? (
      <WelcomeMessage />
    ) : (
      <MessengerContent chosenChatDetails={chosenChatDetails} />
    )}
  </div>
);

const mapStoreStateToProps = ({ chat }) => ({ ...chat });
export default connect(mapStoreStateToProps)(Messenger);
