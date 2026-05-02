import React, { useEffect } from "react";
import Messages from "./Messages/Messages";
import NewMessageInput from "./NewMessageInput";
import { getDirectChatHistory } from "../../realtimeCommunication/socketConnection";

const MessengerContent = ({ chosenChatDetails }) => {
  useEffect(() => {
    getDirectChatHistory({ receiverUserId: chosenChatDetails.id });
  }, [chosenChatDetails]);

  return (
    <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <Messages />
      <NewMessageInput />
    </div>
  );
};

export default MessengerContent;
